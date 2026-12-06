# Courses

Static course directory website.

## Cloudflare Worker deployment

Migration status (6 December 2026): configuration prepared locally; hosted cutover and retirement of the Pages project are pending verification.

Worker: `courses`. Production address: <https://courses.karplabs.in/>, with `www.courses.karplabs.in` as a custom-domain alias. Custom domains and canonical redirects are managed in the Cloudflare dashboard. Wrangler deliberately omits routes and disables `workers.dev` and preview URLs so later releases preserve the dashboard-managed domains.

This remains a static website with no build step. Existing HTML URL handling, single-page fallback, and any `_headers` rules are preserved. `.assetsignore` excludes repository metadata, agent guidance, runtime configuration and local scratch from publishing.

The `Deploy courses release` GitHub Actions workflow runs only for pushed tags whose commit belongs to `main`. Set `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as repository Actions secrets. Never put their values in source or documentation. Disable Cloudflare's native production and preview build triggers so ordinary commits do not publish.

Create a new annotated tag on an approved main commit and push that tag to release. Check the public page, styles/scripts, clean HTML URLs, canonical redirects and a course/content link where applicable before retiring the old Pages project.
