"""Public module API and standalone behavior, no installed skill required."""
import json
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import assemble_courseware as engine


class ModuleTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name).resolve()
        self.out = self.folder / "dist/sample.html"
        self.spec = {"output_html": "sample.html"}
        (self.folder / "slides_01.html").write_text(
            '<section class="slide-card" data-title="Test"><p>{{MODULE_JS}}</p></section>', encoding="utf-8")
        self.modules = {"css": ".sample {color:black}", "setup": "window.exampleMounted=true;",
                        "inspect_slide": "issues.add('probe only');"}

    def test_standalone_does_not_load_manifest_code(self):
        engine.assemble(self.folder, {**self.spec, "extensions": self.modules})
        html = self.out.read_text(encoding="utf-8")
        self.assertIn("{{MODULE_JS}}", html)
        self.assertNotIn("exampleMounted", html)
        self.assertNotIn("probe only", html)

    def test_hooks_are_separated_and_publisher_gets_all_outputs(self):
        captured = {}
        def receive(path, files):
            self.assertEqual(path, self.out)
            captured.update(files)
        engine.assemble(self.folder, self.spec, qa=True, extensions=self.modules, publish=receive)
        self.assertFalse(self.out.exists())
        html = captured[self.out]
        self.assertEqual(html.count(self.modules["setup"]), 1)
        self.assertIn(self.modules["css"], html)
        self.assertNotIn("probe only", html)
        preview = json.JSONDecoder().raw_decode(
            captured[self.folder / "layout_check.html"].partition("const markup=")[2])[0]
        self.assertIn("probe only", preview)
        self.assertEqual(preview.count(self.modules["setup"]), 1)
        self.assertIn("window.__cwStatic=true", preview)

    def test_rejected_module_and_publisher_do_not_write(self):
        self.out.parent.mkdir()
        self.out.write_text("old")
        for modules in ({"unrecognized": "test"}, {"setup": "</script>"}, {"css": ""}):
            with self.assertRaises(ValueError):
                engine.assemble(self.folder, self.spec, extensions=modules)
        def fail(path, files):
            raise OSError("failed before commit")
        with self.assertRaises(OSError):
            engine.assemble(self.folder, self.spec, publish=fail)
        self.assertEqual(self.out.read_text(), "old")
