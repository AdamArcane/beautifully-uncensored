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

## Audience launch

- Add Amber’s approved portrait under `src/assets/uploads/` and set `hostPhoto` to its public asset path in `src/_data/site.json`. Review the first-person About copy with Amber and add only the lived experiences she approves for public use.
- Set the approved Facebook, TikTok, Instagram, YouTube, Beautifully Unhinged, and public contact details in `src/_data/site.json`. Optional links are rendered only when configured. Use a public show inbox for email inquiries.
- In the Beautifully Uncensored Keila project, use the public form URL from **Share & Embed** for `newsletterUrl`. Use an email field and an explicit, unchecked required signup-consent checkbox with a link to the website privacy page. Replace the hCaptcha test configuration with production keys, enable double opt-in, and configure the sender. Set the form submit label to **Be Part of the Beginning**. The website sends visitors directly to the Keila form so its native CAPTCHA, validation, and confirmation flow can run. [Keila forms](https://www.keila.io/docs/forms/)
- For Keila versions with the HTML Welcome Email editor, use [the branded welcome draft](emails/welcome.html). Suggested subject is **You’re part of the beginning 💜**. Preview the email and verify the rendered unsubscribe link in a controlled inbox. If using a custom confirmation email, include Keila’s `{{ double_opt_in_link }}`. [Keila form emails](https://www.keila.io/updates/form-editor-welcome-emails/)
- This build no longer copies the legacy SendPortal PHP handler. At deployment, build into a clean output directory or remove the stale `_site/subscribe.php` and retire the matching Nginx location. Confirm with a GET that the old endpoint returns 404 or 410 after the cutover.
- Set `analyticsScriptUrl` to the working HTTPS Umami script and confirm `analyticsWebsiteId` in the Umami dashboard. The previous script redirected to an HTML page during the launch review. Use tagged links such as `https://beautifullyuncensored.com/?utm_source=facebook&utm_medium=social&utm_campaign=audience_launch` and the same pattern with `tiktok`. Confirm those sources in the dashboard. Newsletter and BU Social link clicks measure interest. Confirmed subscriptions are measured in Keila. [Umami campaign tracking](https://umami.is/docs/guides/measure-campaigns)
- Test Keila with a fresh controlled inbox, including confirmation before welcome, duplicate signup, and unsubscribe. Submit a clearly marked guest test and confirm it reaches the form dashboard and notification inbox. Test both paths from the Facebook and TikTok in-app browsers on a phone.
- Review privacy, consent, and terms with the operator against the live form settings, retention practices, and confirmed privacy contact. Check the homepage and social-card preview, submit the sitemap through Google Search Console, and verify public links on the deployed build.

Ploi builds the site with `npm ci && npm run build` and serves `_site/`. The episode collection and detail layout are ready for real episodes, and the site omits the Episodes navigation while the collection is empty.
