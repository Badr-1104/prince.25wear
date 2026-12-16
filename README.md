# prince.25wear

The storefront is ready to preview with illustrated placeholders. Python turns your settings and the HTML template into a complete shop. CSS handles the layout and animation. JavaScript handles the cart and prepares WhatsApp messages in the customer's browser.

## Start the store in VS Code

1. Extract the ZIP and open the `prince-25wear` folder in VS Code. Open the folder containing `app.py` and `settings.py`.
2. Open **Terminal → New Terminal**. With Python 3.10 or newer installed, run `python app.py`. On Windows you can also use `py app.py`. No packages need installing.
3. Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). If the port is busy, use `python app.py --port 8080` and open the address printed in the terminal.
4. To apply edits, save your changes, stop the server with **Ctrl+C**, run `python app.py` again and refresh the browser. If a replaced photo is still cached, use **Ctrl+F5** on Windows.

To preview without Python, open `dist/index.html` directly. It shows the most recent build.

## Set your WhatsApp number

Open `settings.py`. Put your business number between the quotes on the line below. For an Algerian mobile number, replace the first 0 with 213. Use digits only. The following is an example and must be replaced with your own number.

```python
WHATSAPP_NUMBER = "213600000000"
```

Leave the quotes empty for preview mode. The form then shows a copyable summary without opening WhatsApp. Once you configure the number and rebuild, submitting a valid order opens your WhatsApp chat with the order filled in. The shopper taps **Send** in WhatsApp. If the browser blocks the new tab, the summary provides an **Ouvrir WhatsApp** button.

Your WhatsApp destination is visible to visitors. The shop does not require API credentials, take payments, record orders in a database or confirm delivery of a message. Verify each order in WhatsApp. Shopper details stay in the current page until the shopper opens WhatsApp or copies them. Product selections and the language setting can persist in the browser.

## Add your own photos

Copy your files directly into `dist/assets/photos/`. Keep the lowercase names below. Restart the Python app after adding your photos.

| Color | Suggested file |
| --- | --- |
| Vert forêt | forest.png |
| Beige sable | sand.png |
| Brun cacao | brown.png |
| Noir carbone | black.png |

You can also use .webp, .jpg, .jpeg or .avif. Keep one file per color. A square transparent PNG or WebP shows off the landscape best. Each uploaded file replaces the matching illustration in the gallery, main display and order form. Colors without photos still use the built-in illustration. To restore it, move the photo out of the folder and run the build again.

## Edit pricing and products

In `settings.py`, update the sample price `PRICE_DA = 4900`, the available sizes and the French and Arabic product names. The unit price applies to all colors. Confirm the size advice and delivery terms in `dist/shop.js` before opening the store. The subtotal excludes delivery fees.

- `app.py` validates the settings, prepares the color illustrations when needed and builds the store.
- `shop.html` contains the page template and PRINCE lettering. Change this template for page structure. Every build replaces `dist/index.html`.
- `dist/shop.css` controls the layout, colors and animations.
- `dist/shop.js` controls the multilingual interface, the order form and the cart.
- `dist/order.js` validates Algerian mobile numbers and prepares the WhatsApp order text.

## Share the shop

The address 127.0.0.1 works on your computer only. To update a static host, run `python app.py --build` and publish the contents of `dist/` with `index.html` at the root. Local changes do not update a separately hosted preview. Upload only the photos and files you want customers to see. Test an order with your own details and verify the correct chat opens before sharing the shop.

## Optional tests

Run `python -m unittest -v` for the Python checks. If you have Node.js installed, `node test_order.cjs` also checks both languages, both delivery choices, totals and WhatsApp link encoding offline. Node.js is unnecessary to run the shop.

DM Sans is included with its license in `dist/assets/OFL.txt`.
