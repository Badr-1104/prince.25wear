"""Run with python -m unittest from the project folder."""
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase, mock
from xml.etree import ElementTree
import app


class StoreTests(TestCase):
    def test_empty_number_disables_whatsapp(self):
        self.assertEqual(app.whatsapp_url(""), "")

    def test_international_format(self):
        for number in ("+213 600 000 000", "0600000000", "213600000000"):
            self.assertEqual(app.whatsapp_url(number), "https://wa.me/213600000000")

    def test_invalid_numbers(self):
        for number in ("your-number", "2130123456789", "213", "123?text=", "12345"):
            with self.assertRaises(ValueError):
                app.whatsapp_url(number)

    def test_custom_price_and_destination(self):
        with mock.patch.object(app.settings, "PRICE_DA", 3000), mock.patch.object(
                app.settings, "WHATSAPP_NUMBER", "213600000000"):
            page = app.render(app.configuration())
        self.assertIn("3\u202f000 DA", page)
        self.assertIn("https://wa.me/213600000000", page)
        self.assertNotIn("@@", page)
        self.assertEqual(page.count("data-order="), len(app.settings.COLORS))

    def test_photo_overrides_illustration(self):
        with TemporaryDirectory() as tmp, mock.patch.object(app, "DIST", Path(tmp)):
            assets = app.DIST / "assets"
            (assets / "photos").mkdir(parents=True)
            color = app.settings.COLORS[0]
            fallback = app.product_image(color)
            ElementTree.parse(assets / fallback)
            filename = f"photos/{color['id']}.jpg"
            (assets / filename).touch()
            self.assertEqual(app.product_image(color), filename)

    def test_published_assets_exist(self):
        config = app.configuration()
        for color in config["colors"]:
            self.assertTrue((app.DIST / "assets" / color["image"]).is_file())
        for filename in ("shop.css", "shop.js", "order.js", "assets/landscape.svg"):
            self.assertTrue((app.DIST / filename).is_file())
