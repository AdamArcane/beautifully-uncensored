# Beautifully Uncensored

11ty site for Amber Lee's show. Prelaunch is the current release. No accounts or live signup are required to build locally.

## Run

Requires Node 18 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Eleventy. `npm run build` writes a static site to `_site/`.

## Edit content

- `src/_data/site.json` contains the approved homepage copy, launch label and settings.
- `.pages.yml` configures Pages CMS for a GitHub repository. After pushing this project, Amber can sign into [Pages CMS](https://app.pagescms.org/) with a GitHub account granted access to the repository and edit site copy and episodes. Install its GitHub App with access only to this repository. Configure your Git host to rebuild on commits. This connection has not been made yet.
- `src/episodes/example.md.sample` shows the episode fields. Drafts are excluded from the generated pages. Publish dates in the future are excluded from the episode collection and generated pages. Published episodes must have a title, excerpt and date, and real watch/listen URLs.
- About and legal templates can be edited in the repository. Before launch, consider exposing approved About copy and legal notices in CMS fields if Amber wants to maintain these directly.

## Launch connections

1. Confirm Amber's standalone logo (transparent SVG or PNG), host photo, final copy and verified social URL. The current header is a live-text interim wordmark, not the final logo. The lighthouse and ocean crops derive from the artwork in the project brief.
2. Newsletter signup posts through `/subscribe.php` to SendPortal in the Beautifully Uncensored workspace. Keep the workspace token in the site's private `.env`, never in `site.json` or Git. See `SENDPORTAL_SETUP.md` for the deployment details. SendPortal does not send an automatic confirmation or welcome email from this API; configure a separate email flow if needed.
3. Set `facebookUrl` only after verifying it. Set `contactEmail` to a public show inbox. If either is empty, its link is omitted. Publish guest/contact forms only when their delivery, spam controls, retention and consent are ready.
4. Review Privacy and Terms against the actual host and vendors. Remove the editorial review notes after approval. Set up HTTPS, backups, domain DNS, monitoring and email SPF/DKIM/DMARC before public launch.
5. On Ploi or another static host, build with `npm ci && npm run build` and serve `_site/` as the web root. Connect a Git repository to rebuild after CMS commits. For staging, require authentication and add noindex headers. Deploy only after the live signup and policy review are complete.

## Planned expansion

The episode collection and detail layout are ready for real episodes. The site currently omits the Episodes nav while empty. Add guest and contact forms only after backend delivery and privacy policy are configured. Future journal/community/shop links are intentionally absent.
