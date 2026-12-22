# Response PDF Exporter: product site

Served at https://responsepdfexporter.com (GitHub Pages custom domain, `CNAME`; DNS at Cloudflare).
Static pages: home (`index.html`), privacy policy (`privacy.html`) and a note for
IT admins (`it-admins.html`). No build step, no scripts, no cookies, no analytics. Screenshots and
the icon are copied from the extension repo's `store/` and `assets/`.

Support email: support@responsepdfexporter.com (Cloudflare Email Routing forwards it to
responsepdfexporter@outlook.com; replies go out from Outlook). Privacy policy effective December 18, 2026.

Placeholders still to fill in:

| Placeholder | Where | Value |
| --- | --- | --- |
| `EDGE_STORE_URL` | index.html | Edge listing link once certified; replace the "Edge: coming soon" span with the commented Edge button (Chrome button is live) |
| (done) | it-admins.html | store ids filled in: Chrome pogpookjfllejidbmoabajppofpmgicd, Edge geoioddaakoeghmaabnajiigkinlddba (Edge store id 0RDCKCXTNBGS) |

Check: `grep -rn "_STORE_URL\|_EXTENSION_ID" *.html`
should print nothing once the store listings exist.
