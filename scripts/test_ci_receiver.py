import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch, Mock

spec = importlib.util.spec_from_file_location('ci_receiver', Path(__file__).with_name('ci_receiver.py'))
ci = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ci)


class DeploymentBoundaryTests(unittest.TestCase):
    def test_frontend_change_builds_only_frontend(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            images = {}
            for name, dockerfile in ci.DOCKERFILES.items():
                (root / name).mkdir()
                (root / name / 'app.txt').write_text('same app')
                (root / dockerfile).write_text('same dockerfile')
                images[name] = {
                    'tag': 'chattermate-ci-' + name + ':' + 'a' * 40,
                    'id': 'sha256:' + 'b' * 64,
                    'inputs': ci.build_input_digest(root, name),
                }
            (root / 'frontend' / 'app.txt').write_text('changed app')
            with patch.object(ci, 'image_id', return_value='sha256:' + 'b' * 64), patch.object(ci, 'run') as run:
                result = ci.build_images(root, 'c' * 40, [(root, {'images': images})])
            self.assertEqual(result['backend'], images['backend'])
            self.assertEqual(result['frontend']['tag'], 'chattermate-ci-frontend:' + 'c' * 40)
            run.assert_called_once_with('docker', 'build', '-f', str(root / 'Dockerfile.frontend.prod'),
                                        '-t', result['frontend']['tag'], str(root))
            # Shared context ignore rules affect both components.
            (root / '.dockerignore').write_text('ignored')
            for name in ci.DOCKERFILES:
                self.assertNotEqual(ci.build_input_digest(root, name), result[name]['inputs'])

    def test_reuse_refuses_retagged_image(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            images = {
                name: {'id': 'sha256:' + 'a' * 64, 'tag': 'old',
                       'inputs': ci.build_input_digest(root, name)}
                for name in ci.DOCKERFILES
            }
            with patch.object(ci, 'image_id', return_value='sha256:' + 'b' * 64), patch.object(ci, 'run') as run:
                result = ci.build_images(root, 'c' * 40, [(root, {'images': images})])
            self.assertEqual(run.call_count, 2)
            self.assertTrue(all(item['tag'] != 'old' for item in result.values()))

    def test_retention_preserves_three_successes_and_unmanaged_history(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            ids = {}
            releases = []
            for release in ('1', '2', '3', '4', '5'):
                path = root / (release * 40 + '-release')
                path.mkdir()
                releases.append(path)
                if release == '5':   # Unmarked legacy or unsuccessful release.
                    continue
                images = {}
                for n, component in enumerate(ci.DOCKERFILES):
                    tag = f'chattermate-ci-{component}:' + release * 40
                    image_id = 'sha256:' + release * 63 + str(n)
                    ids[tag] = image_id
                    images[component] = {'tag': tag, 'id': image_id, 'inputs': 'a' * 64}
                (path / 'verified-release.json').write_text(json.dumps({
                    'verified_at': release, 'images': images,
                }))
            protected_old = 'chattermate-ci-frontend:' + '1' * 40
            old_backend = 'chattermate-ci-backend:' + '1' * 40
            with patch.object(ci, 'image_id', side_effect=ids.get), patch.object(ci, 'run') as run, \
                 patch.object(ci, 'output', return_value='other-stopped-container'), \
                 patch.object(ci, 'inspect', return_value={'Image': ids[protected_old]}):
                ci.retain_releases(root, releases[3])
            run.assert_called_once_with('docker', 'image', 'rm', old_backend)
            self.assertFalse(releases[0].exists())
            self.assertTrue(all(path.is_dir() for path in releases[1:]))

    def test_retention_retries_partial_image_removal(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            ids = {}
            releases = []
            for n in range(4):
                ver = str(n + 1)
                path = root / (ver * 40 + '-release')
                path.mkdir()
                releases.append(path)
                images = {}
                for suffix, component in enumerate(ci.DOCKERFILES):
                    tag = f'chattermate-ci-{component}:{ver * 40}'
                    ids[tag] = 'sha256:' + ver * 63 + str(suffix)
                    images[component] = {'tag': tag, 'id': ids[tag], 'inputs': 'a' * 64}
                ci.write_json_atomic(path / 'verified-release.json', {'verified_at': ver, 'images': images})
            front = 'chattermate-ci-frontend:' + '1' * 40
            back = 'chattermate-ci-backend:' + '1' * 40
            removed = []

            def remove(*cmd):
                tag = cmd[-1]
                if tag == front and front not in removed:
                    removed.append(front)
                    raise ci.subprocess.CalledProcessError(1, cmd)
                ids.pop(tag)

            with patch.object(ci, 'image_id', side_effect=ids.get), patch.object(ci, 'run', side_effect=remove), \
                 patch.object(ci, 'container_image_ids', return_value=set()):
                with self.assertRaises(ci.subprocess.CalledProcessError):
                    ci.retain_releases(root, releases[3])
                self.assertTrue((releases[0] / 'retention-pending.json').is_file())
                self.assertNotIn(back, ids)
                ci.retain_releases(root, releases[3])
            self.assertNotIn(front, ids)
            self.assertFalse(releases[0].exists())

    def test_incomplete_retention_ignores_legacy_and_preserves_previous_image(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            owned = {}
            paths = {}
            for n in range(7):
                ver = str(n)
                path = root / (ver * 40 + '-release')
                path.mkdir()
                paths[n] = path
                tag = 'chattermate-ci-backend:' + ver * 40
                if n != 0:  # Unmarked legacy folder.
                    owned[tag] = 'sha256:' + ver * 64
                    ci.write_json_atomic(path / 'managed-builds.json', {'backend': {'id': owned[tag], 'tag': tag}})
                os.utime(path, (1000 + n, 1000 + n))

            previous_id = owned['chattermate-ci-backend:' + '1' * 40]
            verified = {name: {'tag': f'chattermate-ci-{name}:' + '6' * 40,
                               'id': 'sha256:' + '6' * 64, 'inputs': 'b' * 64}
                        for name in ci.DOCKERFILES}
            ci.write_json_atomic(paths[6] / 'verified-release.json',
                                 {'verified_at': '6', 'images': verified, 'previous': [previous_id]})
            with patch.object(ci, 'image_id', side_effect=owned.get), patch.object(ci, 'run') as run, \
                 patch.object(ci, 'container_image_ids', return_value=set()):
                ci.retain_incomplete_releases(root)
            run.assert_called_once_with('docker', 'image', 'rm', 'chattermate-ci-backend:' + '2' * 40)
            self.assertFalse(paths[2].exists())
            self.assertTrue(all(path.is_dir() for n, path in paths.items() if n != 2))

    def test_unrecognized_ssh_commands_cannot_execute_deployment(self):
        for command in ('bash', 'rm -rf /', 'deploy ' + 'a' * 40 + '; id', 'deploy ../main'):
            with self.subTest(command=command), patch.dict(os.environ, {'SSH_ORIGINAL_COMMAND': command}):
                with patch.object(ci, 'deploy') as deploy:
                    with self.assertRaises(RuntimeError):
                        ci.main()
                    deploy.assert_not_called()

    def test_changed_database_identity_blocks_deployment(self):
        with tempfile.TemporaryDirectory() as directory:
            state = Path(directory)
            (state / 'expected.json').write_text(json.dumps({'infrastructure': {'db': 'original'}}))
            with patch.object(ci, 'STATE', state), patch.object(ci, 'current', return_value={'infrastructure': {'db': 'replacement'}}):
                with patch.object(ci, 'counts') as counts:
                    with self.assertRaises(RuntimeError):
                        ci.verify()
                    counts.assert_not_called()

    def test_runtime_config_changes_require_review(self):
        with tempfile.TemporaryDirectory() as directory:
            state = Path(directory)
            (state / 'expected.json').write_text(json.dumps({'config': {'env': 'original'}}))
            with patch.object(ci, 'STATE', state), patch.object(ci, 'current', return_value={'config': {'env': 'changed'}}):
                with self.assertRaises(RuntimeError):
                    ci.verify()


if __name__ == '__main__':
    unittest.main()
