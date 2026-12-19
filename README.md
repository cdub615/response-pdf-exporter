# Response PDF Exporter: product site

Static pages for GitHub Pages: home (`index.html`), privacy policy (`privacy.html`) and a note for
IT admins (`it-admins.html`). No build step, no scripts, no cookies, no analytics. Screenshots and
the icon are copied from the extension repo's `store/` and `assets/`.

Placeholders to fill in before publishing:

| Placeholder | Where | Value |
| --- | --- | --- |
| `SUPPORT_EMAIL` | every page | support address |
| `EFFECTIVE_DATE` | privacy.html | date the policy is published |
| `CHROME_STORE_URL`, `EDGE_STORE_URL` | index.html | store listing links, after submission |
| `CHROME_EXTENSION_ID`, `EDGE_EXTENSION_ID` | it-admins.html | store ids, after submission |
| `POLAR_PORTAL_URL` | index.html | Polar customer portal (production) |

Check: `grep -rn "SUPPORT_EMAIL\|EFFECTIVE_DATE\|_STORE_URL\|_EXTENSION_ID\|POLAR_PORTAL_URL" *.html`
should print nothing before publishing.
