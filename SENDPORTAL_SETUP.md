# SendPortal signup setup

The public form sends to `/subscribe.php` on this site. PHP forwards the email
to SendPortal's authenticated subscribers API. The token must stay on the server.

1. In SendPortal, select a workspace dedicated to Beautifully Uncensored.
   Create an API token for that workspace. Optionally create a tag for site signups.
2. Place these settings in the site's `.env` in its project root (above `_site`),
   with permissions that allow only the site user and PHP-FPM to read it:

   ```dotenv
   SENDPORTAL_URL=https://YOUR-SENDPORTAL-HOST
   SENDPORTAL_TOKEN=YOUR-WORKSPACE-TOKEN
   SENDPORTAL_TAG_ID=YOUR-NUMERIC-TAG-ID
   ```

   The tag setting is optional. Never commit `.env` or place it inside `_site`.
3. Enable PHP-FPM for only `/subscribe.php` in the site's Nginx configuration.
   Ploi currently serves this site as static HTML, so the PHP location must be
   configured before the form is enabled. Restrict all other `*.php` URLs.
4. Set `newsletterAction` to `/subscribe.php` and `newsletterProviderName` to
   `SendPortal` in `src/_data/site.json`. Build and deploy. The form stays hidden
   until `newsletterAction` is set.
5. Submit a real test address, verify it appears in the correct SendPortal
   workspace/tag, and check the unsubscribe link in a campaign email.

The handler never stores its own subscriber list. SendPortal creates or updates
a subscriber by email, retaining the existing unsubscribe status. The form has
an explicit, unchecked consent box and a honeypot. For abuse protection at
scale, apply request rate limiting to this path at Nginx or Cloudflare.

SendPortal's subscriber API does not itself send a confirmation or welcome
message. Set up a separate confirmation flow if double opt-in is required.
