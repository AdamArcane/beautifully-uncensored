# Beautifully Uncensored

Static Astro site for Amber Lee's show. Prelaunch is the current release. No accounts or live signup are required to build locally.

## Run

Requires Node 22.12 or newer, with npm 9.6.5 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. `npm run build` writes the static site to `_site/`. Run `npm run preview` to serve the built site locally.

## Edit content

- `src/_data/site.json` contains the approved homepage copy, launch label and settings.
- `.pages.yml` configures Pages CMS for a GitHub repository. After pushing this project, Amber can sign into [Pages CMS](https://app.pagescms.org/) with a GitHub account granted access to the repository and edit site copy and episodes. Install its GitHub App with access only to this repository. Configure your Git host to rebuild on commits. This connection has not been made yet.
- `src/episodes/example.md` is a draft template. Copy it to a new Markdown file to add an episode. Drafts and episodes with future publish dates are excluded from the generated pages. Published episodes must have a title, excerpt and date, and real watch/listen URLs.
- About and legal templates can be edited in the repository. Before launch, consider exposing approved About copy and legal notices in CMS fields if Amber wants to maintain these directly.

## Audience launch

- Amber’s supplied portrait is in `public/assets/uploads/` and her supplied bio is on the About page. The verified Beautifully Uncensored Instagram profile is configured. Add the official Facebook, TikTok and YouTube links, the approved Beautifully Unhinged access link when available, and a public contact email in `src/_data/site.json`.
- Before switching public signups to Keila, configure a required, unchecked signup-consent checkbox with a link to the website privacy page. The configured form currently displays only an email field and uses an hCaptcha test key. Set production CAPTCHA keys, enable double opt-in, configure the sender, and set the form submit label to **Be Part of the Beginning**. Use the public form URL from **Share & Embed** for `newsletterUrl`. The website sends visitors directly to Keila for validation and confirmation. [Keila forms](https://www.keila.io/docs/forms/)
- For Keila versions with the HTML Welcome Email editor, use [the branded welcome draft](emails/welcome.html). Suggested subject is **You’re part of the beginning 💜**. Preview the email and verify the rendered unsubscribe link in a controlled inbox. If using a custom confirmation email, include Keila’s `{{ double_opt_in_link }}`. [Keila form emails](https://www.keila.io/updates/form-editor-welcome-emails/)
- This build no longer copies the legacy SendPortal PHP handler. At deployment, build into a clean output directory or remove the stale `_site/subscribe.php` and retire the matching Nginx location. Confirm with a GET that the old endpoint returns 404 or 410 after the cutover.
- `analyticsScriptUrl` points to the Umami tracker whose collection endpoint accepted a tagged `launch-qa` event for the configured website ID. After deployment, verify that pageviews and button clicks appear in the dashboard. Use tagged links such as `https://beautifullyuncensored.com/?utm_source=facebook&utm_medium=social&utm_campaign=audience_launch` and the same pattern with `tiktok`. Newsletter and BU Social link clicks measure interest. Confirmed subscriptions are measured in Keila. [Umami campaign tracking](https://docs.umami.is/docs/utm)
- Test Keila with a fresh controlled inbox, including confirmation before welcome, duplicate signup, and unsubscribe. Submit a clearly marked guest test and confirm it reaches the form dashboard and notification inbox. Test both paths from the Facebook and TikTok in-app browsers on a phone.
- Review privacy, consent, and terms with the operator against the live form settings, retention practices, and confirmed privacy contact. Check the homepage and social-card preview, submit the sitemap through Google Search Console, and verify public links on the deployed build.

Ploi builds the site with `npm ci && npm run build` and serves `_site/`. Set the build environment to Node 22.12 or newer before deploying. The episode collection and detail layout are ready for real episodes, and the site omits the Episodes navigation while the collection is empty.
