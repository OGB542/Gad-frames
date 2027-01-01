# Gad Frames

A responsive static website for Gad Frames. Open `index.html` directly or serve this directory with any static web server.

## Deployment

The GitHub Actions workflow deploys the site on pushes to `main`. Enable GitHub Pages once in repository Settings → Pages with **GitHub Actions** as the build source. The site URL is:
https://ogb542.github.io/Gad-frames/

## Pages

- `index.html` — homepage and aircraft-deployed navigation introduction
- `about.html` — business introduction
- `products.html` — product catalogue
- `gallery.html` — selected creations
- `customer-order.html` — custom-order enquiry form
- `contact.html` — general enquiry form

The enquiry forms validate the details and open a prefilled WhatsApp message for the customer to review and send. `BUSINESS_WHATSAPP` near the top of `app.js` is the international-format number without a leading plus sign. Update it if Gad Frames' public WhatsApp contact changes.
