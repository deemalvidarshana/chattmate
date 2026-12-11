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
    def test_reuse_requires_identical_build_inputs_and_both_images(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            releases = root / 'releases'
            old_source = releases / ('a' * 40 + '-old') / 'source'
            new_source = root / 'new'
            for source in (old_source, new_source):
                for name in ('backend', 'frontend'):
                    (source / name).mkdir(parents=True)
                    (source / name / 'app.txt').write_text('same app')
                (source / 'Dockerfile').write_text('same dockerfile')
                (source / 'Dockerfile.frontend.prod').write_text('same frontend dockerfile')

            with patch.object(ci.subprocess, 'run', return_value=Mock(returncode=0)):
                self.assertEqual(ci.reusable_images(new_source, releases), (
                    'chattermate-ci-backend:' + 'a' * 40,
                    'chattermate-ci-frontend:' + 'a' * 40,
                ))
                (new_source / 'frontend' / 'app.txt').write_text('changed app')
                self.assertIsNone(ci.reusable_images(new_source, releases))

            (new_source / 'frontend' / 'app.txt').write_text('same app')
            with patch.object(ci.subprocess, 'run', return_value=Mock(returncode=1)):
                self.assertIsNone(ci.reusable_images(new_source, releases))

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
