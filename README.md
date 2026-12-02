# Flexwear website — how to update

Open `index.html` to view the site. No installation needed.

## Files
- `index.html`  – page layout (header, footer, contact buttons, developer section)
- `css/styles.css` – colours and design
- `js/config.js` – WhatsApp number for orders and the list of camps
- `js/products.js` – all products, category names and colour names
- `js/app.js` – shop logic (bag, order form, WhatsApp message). Usually no need to edit.
- `images/` – logos, developer photo, and `images/products/` for product photos

## Common updates
**Add a product:** open `js/products.js`, copy one product block `{ ... }`, change the name, price, sale price, sizes, colours and `desc` (the description shown on the product page), save. Put the photos in `images/products/` and list their paths in `photos`, any number of photos, for example `["images/products/shirt-1.jpg","images/products/shirt-2.jpg"]`. The first photo is the main one. The last product in the list is shown first on the site.
**Change a price:** edit the price (and sale price, 0 = no sale) in that product's row.
**Remove a product:** delete its row.
**Change the order WhatsApp number:** edit `WA` in `js/config.js` (e.g. 8801849723794) and the footer WhatsApp link in `index.html`.
**Add or rename camps:** edit the list in `js/config.js`.
**Change colour names:** edit the colour list at the bottom of `js/products.js`.

## Put it online (free)
Upload the whole folder to Cloudflare Pages, Netlify or GitHub Pages. For Cloudflare Pages: Workers & Pages > Create > Pages > Upload assets, then drop the folder.
After each update, upload the folder again.

Orders are sent to your WhatsApp. The bag is saved in the customer's own browser.
