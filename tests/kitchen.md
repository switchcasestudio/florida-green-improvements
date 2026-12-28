# Kitchen estimate, revision 2

The feature adds an isolated Next route at `/kitchen-remodeling-estimate` plus two POST routes. No global layout, sitemap or existing form changes. Pages and APIs return 404 by default. Files in public/kitchen-r2 are static assets and contain no configuration secrets.

## Local verification

Run `node --test tests/kitchen.test.mjs` with Node 22+. For a loopback-only trial run `node tests/kitchen-preview.mjs` and open the printed URL. Test an invalid ZIP, an unsupported ZIP, and 33133. Edit the summary. Use the sample details button, then both confirmations. The preview cannot send records or ad events. Separately run the repository build and lint in the normal development environment.

## Deployment controls

* Leave FGI_KITCHEN_MODE unset until a deployment has been authorized. Never give unreviewed branches access to production secrets.
* For an isolated HTTPS review deployment only, scope FGI_KITCHEN_MODE=preview and a unique FGI_PREVIEW_PASSWORD of at least 16 characters to that deployment. Username is preview. Do not use a production domain or real contacts. Test that the host forwards Authorization to the page and both POST routes.
* Before any production release verify the canonical host and HTTPS, owner-approved /privacy-policy/ returning 200, page copy, ZIP list, ad URL, and shared rate limiting for both API routes. Check for duplicate tags, CRM workflows, assignment, routing and consent handling. Confirm phone conflicts work against an isolated Zoho sandbox before promoting. Do not use production contacts to test.
* After approval only, the production runtime requires FGI_KITCHEN_MODE=live, FGI_PRIVACY_VERIFIED=yes, FGI_EDGE_LIMIT_VERIFIED=yes, FGI_KITCHEN_ZIPS (comma-separated approved ZIPs), FGI_RECEIPT_KEY (stable random secret, at least 32 characters), ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET and ZOHO_REFRESH_TOKEN. Use server-only environment secrets. This adapter targets the US data center and needs Leads create and read. It does not request workflow triggers or overwrite an existing contact. An unrelated phone conflict offers a retry and a phone fallback. No CRM outage queue is configured.
* Measurement remains disabled unless FGI_PIXEL, FGI_CAPI_TOKEN and FGI_GRAPH_VERSION (vN.N) are all present. After separate opt-in and a new CRM receipt the page sends a delayed PageView and Lead. The server sends Lead with the same event ID. No page-view or lead tracking for visitors who do not opt in. CAPI delivery is best effort. Verify with isolated test data and Meta Test Events before live use. Do not change ad delivery or budgets as part of this deployment.
* Roll back by unsetting FGI_KITCHEN_MODE and redeploying. Verify 404 responses on all three routes.
