#!/usr/bin/env python3
"""Root-owned, forced-command receiver for this existing ChatterMate stack.

Install outside the checkout. CI may check the enrolled stack or submit a
commit archive; it cannot run arbitrary SSH commands or replace live config.
"""
import datetime
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
import tarfile
import tempfile

APP = Path('/opt/chattermate')
STATE = Path('/var/lib/chattmate-ci')
COMPOSE = APP / 'docker-compose.growmiq.yml'
CONFIGS = [COMPOSE, APP / '.env.growmiq', APP / 'backend/.env', APP / 'frontend/.env']
SERVICES = ('backend', 'knowledge_processor', 'frontend')
DATA = ('chattermate-db-1', 'chattermate-redis-1')
DOCKERFILES = {'backend': 'Dockerfile', 'frontend': 'Dockerfile.frontend.prod'}
RELEASE_NAME = re.compile(r'([0-9a-f]{40})-[A-Za-z0-9_]+')
IMAGE_ID = re.compile(r'sha256:[0-9a-f]{64}')
RETAIN_SUCCESSFUL_RELEASES = 3
RETAIN_INCOMPLETE_RELEASES = 3


def run(*args, **kwargs):
    return subprocess.run(args, check=True, **kwargs)


def output(*args):
    return run(*args, stdout=subprocess.PIPE, text=True).stdout.strip()


def inspect(name):
    return json.loads(output('docker', 'inspect', name))[0]


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def build_input_digest(source, component):
    """Hash only this image's build inputs, including ignore rules and file modes."""
    dockerfile = DOCKERFILES[component]
    result = hashlib.sha256()
    for name in (dockerfile, '.dockerignore', dockerfile + '.dockerignore', component):
        path = source / name
        files = sorted(path.rglob('*')) if path.is_dir() else [path]
        for item in files:
            if item.is_file():
                entry = (item.relative_to(source).as_posix(), digest(item),
                         stat.S_IMODE(item.stat().st_mode))
                result.update(json.dumps(entry).encode())
    return result.hexdigest()


def image_id(tag):
    result = subprocess.run(['docker', 'image', 'inspect', '--format', '{{.Id}}', tag],
                            capture_output=True, text=True)
    if result.returncode == 0:
        value = result.stdout.strip()
        if IMAGE_ID.fullmatch(value):
            return value
        raise RuntimeError(f'Unexpected Docker image identifier for {tag}')
    if 'No such image' in result.stderr or 'No such object' in result.stderr:
        return None
    result.check_returncode()


def successful_releases(releases):
    """Treat only verified, receiver-written markers as trusted deployment history."""
    history = []
    for candidate in releases.iterdir():
        if candidate.is_symlink() or not RELEASE_NAME.fullmatch(candidate.name) or not candidate.is_dir():
            continue
        marker = candidate / 'verified-release.json'
        if not marker.is_file() or marker.is_symlink():
            continue
        data = json.loads(marker.read_text())
        images = data['images']
        if set(images) != set(DOCKERFILES):
            raise RuntimeError('Invalid release image inventory')
        for component, item in images.items():
            if not re.fullmatch(r'chattermate-ci-' + component + r':[0-9a-f]{40}', item['tag']):
                raise RuntimeError('Invalid managed image tag')
            if not IMAGE_ID.fullmatch(item['id']) or not re.fullmatch(r'[0-9a-f]{64}', item['inputs']):
                raise RuntimeError('Invalid release image fingerprint')
        if not all(IMAGE_ID.fullmatch(item) for item in data.get('previous', [])):
            raise RuntimeError('Invalid previous release image inventory')
        history.append((candidate, data))
    return sorted(history, key=lambda pair: (pair[1]['verified_at'], pair[0].name), reverse=True)


def write_json_atomic(path, value):
    with tempfile.NamedTemporaryFile(mode='w', dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
        json.dump(value, handle)
        handle.flush()
        os.fsync(handle.fileno())
    temporary.replace(path)


def build_images(source, sha, history, journal=None):
    images = {}
    owned = {}
    for component, dockerfile in DOCKERFILES.items():
        wanted = build_input_digest(source, component)
        for _, release in history:
            item = release['images'][component]
            if item['inputs'] == wanted and image_id(item['tag']) == item['id']:
                images[component] = item
                print(f"Reusing verified {component} image {item['tag']}", flush=True)
                break
        else:
            tag = f'chattermate-ci-{component}:{sha}'
            run('docker', 'build', '-f', str(source / dockerfile), '-t', tag, str(source))
            built_id = image_id(tag)
            if built_id is None:
                raise RuntimeError(f'Build did not produce image {tag}')
            images[component] = {'tag': tag, 'id': built_id, 'inputs': wanted}
            owned[component] = images[component]
            if journal is not None:
                write_json_atomic(journal, owned)
    return images


def container_image_ids():
    ids = output('docker', 'ps', '--all', '--quiet').split()
    return {inspect(cid)['Image'] for cid in ids}


def remove_matching_images(items, protected_tags, protected_ids):
    for item in items:
        tag = item['tag']
        if tag in protected_tags or item['id'] in protected_ids:
            continue
        if image_id(tag) == item['id']:
            # No force: Docker refuses removal if another resource still uses it.
            run('docker', 'image', 'rm', tag)


def retain_releases(releases, current_release):
    """Protect verified rollback history and resume an interrupted expiration."""
    history = successful_releases(releases)
    keep = []
    rollback_pairs = set()
    expired = []
    for path, data in history:
        images = data['images'].values()
        pending = path / 'retention-pending.json'
        usable = all(image_id(item['tag']) == item['id'] for item in images)
        if not usable:
            # A pending marker proves this release was eligible before a partial
            # removal. Never infer eligibility from a missing image alone.
            if (path != current_release and pending.is_file() and not pending.is_symlink()
                    and json.loads(pending.read_text()) == {'release': path.name}):
                expired.append((path, data))
            continue
        pair = tuple(data['images'][component]['id'] for component in DOCKERFILES)
        needs_pair = len(rollback_pairs) < RETAIN_SUCCESSFUL_RELEASES and pair not in rollback_pairs
        if path == current_release or len(keep) < RETAIN_SUCCESSFUL_RELEASES or needs_pair:
            keep.append((path, data))
            rollback_pairs.add(pair)
        else:
            expired.append((path, data))
    if len(keep) < RETAIN_SUCCESSFUL_RELEASES or current_release not in {path for path, _ in keep}:
        return
    protected_tags = {item['tag'] for _, data in keep for item in data['images'].values()}
    protected_ids = {item['id'] for _, data in keep for item in data['images'].values()}
    protected_ids.update(container_image_ids())
    # Keep the exact pre-deployment image IDs in the current backup's rollback
    # manifest, including an unmarked legacy image at the receiver transition.
    protected_ids.update(next(data for path, data in keep if path == current_release).get('previous', []))
    for path, data in expired:
        write_json_atomic(path / 'retention-pending.json', {'release': path.name})
        remove_matching_images(data['images'].values(), protected_tags, protected_ids)
        shutil.rmtree(path)


def retain_incomplete_releases(releases):
    """Bound new receiver-owned abandoned attempts, never infer legacy ownership."""
    incomplete = []
    for path in releases.iterdir():
        match = RELEASE_NAME.fullmatch(path.name)
        if path.is_symlink() or not match or not path.is_dir() or (path / 'verified-release.json').exists():
            continue
        journal = path / 'managed-builds.json'
        if not journal.is_file() or journal.is_symlink():
            continue
        owned = json.loads(journal.read_text())
        for component, item in owned.items():
            if component not in DOCKERFILES or item['tag'] != f'chattermate-ci-{component}:{match[1]}':
                raise RuntimeError('Invalid incomplete release image ownership')
            if not IMAGE_ID.fullmatch(item['id']):
                raise RuntimeError('Invalid incomplete release image ID')
        incomplete.append((path, owned))
    incomplete.sort(key=lambda pair: (pair[0].stat().st_mtime_ns, pair[0].name), reverse=True)
    expired = incomplete[RETAIN_INCOMPLETE_RELEASES:]
    if not expired:
        return
    history = successful_releases(releases)
    verified = [item for _, data in history for item in data['images'].values()]
    protected_tags = {item['tag'] for item in verified}
    protected_ids = {item['id'] for item in verified} | container_image_ids()
    if history:
        protected_ids.update(history[0][1].get('previous', []))
    for path, owned in expired:
        if any(item['id'] in protected_ids or item['tag'] in protected_tags for item in owned.values()):
            # This attempt is still referenced; preserve its artifacts for review.
            continue
        remove_matching_images(owned.values(), protected_tags, protected_ids)
        shutil.rmtree(path)


def infrastructure():
    result = {}
    for name in DATA:
        item = inspect(name)
        if not item['State']['Running']:
            raise RuntimeError(f'{name} is not running')
        if item['Config']['Labels'].get('com.docker.compose.project') != 'chattermate':
            raise RuntimeError('Unexpected Compose project')
        result[name] = {'id': item['Id'], 'started': item['State']['StartedAt'],
                        'mounts': item['Mounts']}
    return result


def others():
    result = {}
    ids = output('docker', 'ps', '-q').split()
    for cid in ids:
        item = inspect(cid)
        labels = item['Config'].get('Labels') or {}
        if labels.get('com.docker.compose.project') != 'chattermate':
            result[item['Name']] = (item['Id'], item['State']['StartedAt'])
    for service in ('checkfunnel-daphne', 'nginx'):
        result[service] = output('systemctl', 'show', service, '-p', 'MainPID',
                                 '-p', 'ActiveState', '-p', 'ActiveEnterTimestamp')
    return result


def counts():
    sql = ('SELECT json_build_object(\'organizations\', (SELECT count(*) FROM organizations), '
           '\'users\', (SELECT count(*) FROM users), '
           '\'customers\', (SELECT count(*) FROM customers), '
           '\'chat_history\', (SELECT count(*) FROM chat_history))')
    return json.loads(output('docker', 'exec', DATA[0], 'psql', '-U', 'postgres',
                             '-d', 'chattermate', '-Atc', sql))


def current():
    return {'config': {str(p): digest(p) for p in CONFIGS},
            'infrastructure': infrastructure()}


def verify():
    expected = json.loads((STATE / 'expected.json').read_text())
    if current() != expected:
        raise RuntimeError('Live config, data container identity or mounts changed; re-enroll after review')
    return {'status': 'ready', 'project': 'chattermate', 'counts': counts(),
            'infrastructure_preserved': True}


def dc(override, *args):
    run('docker', 'compose', '-p', 'chattermate', '--project-directory', str(APP),
        '-f', str(COMPOSE), '-f', str(override), '--env-file', str(APP / '.env.growmiq'),
        *args)


def backup(sha):
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d-%H%M%S')
    dest = Path('/var/backups/chattermate') / f'ci-{stamp}-{sha[:12]}'
    dest.mkdir(mode=0o700)
    dump = dest / 'database.dump'
    with dump.open('wb') as handle:
        run('docker', 'exec', DATA[0], 'pg_dump', '-U', 'postgres', '-Fc', 'chattermate', stdout=handle)
    with dump.open('rb') as handle:
        run('docker', 'exec', '-i', DATA[0], 'pg_restore', '--list', stdin=handle, stdout=subprocess.DEVNULL)
    uploads = next(m for m in inspect('chattermate-backend-1')['Mounts']
                   if m['Destination'] == '/app/uploads')
    if uploads.get('Name') != 'chattermate_uploads':
        raise RuntimeError('Unexpected uploads volume')
    with tarfile.open(dest / 'uploads.tar.gz', 'w:gz') as archive:
        archive.add(uploads['Source'], arcname='uploads')
    with tarfile.open(dest / 'configuration.tar.gz', 'w:gz') as archive:
        for path in CONFIGS:
            archive.add(path, arcname=str(path.relative_to(APP)))
        if (APP / 'config').exists():
            archive.add(APP / 'config', arcname='config')
    return dest


def wait_healthy():
    import time
    for _ in range(90):
        try:
            run('curl', '-fsS', '--max-time', '5', 'http://127.0.0.1:8080/health', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            run('curl', '-fsS', '--max-time', '5', 'http://127.0.0.1:3080/', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return
        except subprocess.CalledProcessError:
            time.sleep(10)
    raise RuntimeError('Application health check failed; database is never auto-restored')


def deploy(sha):
    started = verify()
    untouched = others()
    releases = STATE / 'releases'
    releases.mkdir(exist_ok=True)
    # The deploy lock covers cleanup, build and rollback. Previous incomplete
    # attempts cannot be running here, but their images may be in use.
    try:
        retain_incomplete_releases(releases)
    except Exception as error:
        print(f'Incomplete release retention skipped or incomplete: {error}', file=sys.stderr)
    release = Path(tempfile.mkdtemp(prefix=sha + '-', dir=releases))
    journal = release / 'managed-builds.json'
    write_json_atomic(journal, {})
    bundle = release / 'source.tar.gz'
    with bundle.open('wb') as handle:
        total = 0
        while chunk := sys.stdin.buffer.read(1024 * 1024):
            total += len(chunk)
            if total > 100 * 1024 * 1024:
                raise RuntimeError('Source archive exceeds 100 MiB')
            handle.write(chunk)
    source = release / 'source'
    source.mkdir()
    with tarfile.open(bundle, 'r:gz') as archive:
        for member in archive.getmembers():
            path = Path(member.name)
            if path.is_absolute() or '..' in path.parts or member.issym() or member.islnk():
                raise RuntimeError('Unsafe archive entry')
            if path.name in ('.env', '.env.growmiq', '.env.prod', '.env.dev'):
                raise RuntimeError('Runtime environment files must stay on the VPS')
        archive.extractall(source, filter='data')
    # Only public frontend configuration is included in its image build.
    shutil.copy2(APP / 'frontend/.env', source / 'frontend/.env')
    images = build_images(source, sha, successful_releases(releases), journal)
    backend, frontend = (images[component]['tag'] for component in DOCKERFILES)
    verify()
    dest = backup(sha)
    # Image builds can take minutes. Chats may be intentionally deleted while
    # they build, so compare against a fresh baseline immediately before the
    # app containers are replaced, after the backup has completed.
    before = verify()
    (dest / 'before.json').write_text(json.dumps({
        'counts': before['counts'], 'started_counts': started['counts'],
        'others': untouched,
    }, indent=2))
    previous = {}
    for service in SERVICES:
        previous[service] = {'image': inspect(f'chattermate-{service}-1')['Image']}
    rollback = dest / 'previous-images.json'
    rollback.write_text(json.dumps({'services': previous}))
    override = release / 'images.json'
    override.write_text(json.dumps({'services': {
        'backend': {'image': backend}, 'knowledge_processor': {'image': backend},
        'frontend': {'image': frontend}}}))
    try:
        # Explicit services + --no-deps: never recreate Postgres/Redis or other apps.
        dc(override, 'up', '-d', '--no-deps', '--no-build', '--pull', 'never', *SERVICES)
        wait_healthy()
        after = verify()
        if others() != untouched:
            raise RuntimeError('An unrelated service changed during deployment')
        decreased = {
            key: {'before': value, 'after': after['counts'][key]}
            for key, value in before['counts'].items()
            if after['counts'][key] < value
        }
        if decreased:
            raise RuntimeError(f'Protected row count decreased during service replacement: {decreased}')
    except Exception:
        # Roll back application images only. Never undo migrations or restore live data automatically.
        dc(rollback, 'up', '-d', '--no-deps', '--no-build', '--pull', 'never', *SERVICES)
        raise
    shutil.copy2(override, STATE / 'current-images.json')
    (STATE / 'last-deploy.json').write_text(json.dumps({'sha': sha, 'backup': str(dest), 'counts': after['counts']}))
    # This marker is written only after the health checks and data guards pass.
    write_json_atomic(release / 'verified-release.json', {
        'verified_at': datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'images': images,
        'previous': sorted({item['image'] for item in previous.values()}),
    })
    try:
        retain_releases(releases, release)
    except Exception as error:
        # Retention is optional housekeeping; a healthy validated deploy stays live.
        print(f'Release retention skipped or incomplete: {error}', file=sys.stderr)
    print(json.dumps({'status': 'deployed', 'sha': sha, 'backup': str(dest), 'counts': after['counts']}))


def main():
    os.umask(0o077)
    if sys.argv[1:] == ['--enroll']:
        STATE.mkdir(mode=0o700, exist_ok=True)
        path = STATE / 'expected.json'
        if path.exists():
            raise RuntimeError('Already enrolled; will not overwrite the baseline')
        path.write_text(json.dumps(current(), indent=2))
        print(json.dumps(verify()))
        return
    command = os.environ.get('SSH_ORIGINAL_COMMAND', '')
    if command == 'check':
        print(json.dumps(verify()))
    elif re.fullmatch(r'deploy [0-9a-f]{40}', command):
        with (STATE / 'deploy.lock').open('w') as lock:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            deploy(command.split()[1])
    else:
        raise RuntimeError('Only check or deploy <40-character commit SHA> is allowed')


if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        print(f'Deploy refused/failed: {error}', file=sys.stderr)
        sys.exit(1)
