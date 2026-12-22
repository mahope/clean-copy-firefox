# Clean Copy MD — for Firefox

Copy any selected text as **clean, formatted Markdown** — right from your browser's right-click menu. No more messy pastes with broken styling, inline CSS junk, or lost formatting.

![Version](https://img.shields.io/badge/version-1.5.5-blue) ![Firefox](https://img.shields.io/badge/Firefox-MV3-orange) ![License](https://img.shields.io/badge/license-MIT-lightgrey)

![Extension demo](demo-extension.gif)

## What it does
 
Select text on any webpage → right-click → **Clean Copy**:

- Converts headings, bold, italic, links, lists (nested too), code blocks, blockquotes, definition lists and tables to proper Markdown
- **Table column alignment preserved** (v1.4.1): `text-align` styles become `:---` / `:---:` / `---:` separators
- Strips ads, scripts, hidden elements and inline styling
- Unescapes HTML entities so `&amp;` becomes `&`
- Copies straight to your clipboard as clean Markdown

Keyboard shortcut: <kbd>Ctrl+Shift+C</kbd> (Windows/Linux) / <kbd>Cmd+Shift+C</kbd> (Mac)

The popup also lets you paste-and-clean: drop in dirty HTML or messy text and get clean Markdown out.

This is the Firefox port of [Clean Copy](https://github.com/mahope/clean-copy) (Chrome). Same converter core, same features. Also available as a [CLI](https://github.com/mahope/clean-copy-cli) (`brew install mahope/tap/clean-copy`) and an [Obsidian plugin](https://github.com/mahope/clean-copy-obsidian).

## Install from source (~30 seconds)

No build step. No dependencies. Plain JavaScript. Requires Firefox 142 or newer (desktop).

1. Download or clone this repository:
   ```bash
   git clone https://github.com/mahope/clean-copy-firefox.git
   ```
2. Open Firefox and go to `about:debugging#/runtime/this-firefox`
3. Click **Load Temporary Add-on…**
4. Select `manifest.json` in the cloned folder
5. Done — select some text, right-click, choose **Clean Copy**

Note: temporary add-ons are removed when Firefox restarts. A signed listing on addons.mozilla.org is planned.

## Privacy

Clean Copy does exactly one thing on the page you're looking at, when you ask it to. There is:

- **No analytics, no tracking, no telemetry**
- **No network requests in the free version** — nothing leaves your browser
- **One exception, only if you activate Pro**: the license key, a random device ID and the product name are sent to `https://mahope.tools/api/license/`, after Firefox has asked for your permission. The text you copy and the pages you visit are never sent.
- Declared data collection: **none required**. Optional, for Pro only: `authenticationInfo` (the license key) and `technicalAndInteraction` (the random device ID). You can withdraw it in `about:addons`.

Full text: [store/privacy-policy.md](store/privacy-policy.md)

## Building the package

The add-on is not minified, bundled or transpiled: the files in the package are the files in this repository. The build only zips them (repository-only files are listed in `web-ext-config.mjs`). With Node.js 20 or newer:

```bash
npx web-ext@10 lint --warnings-as-errors
npx web-ext@10 build --overwrite-dest   # -> web-ext-artifacts/clean_copy_md-<version>.zip
```

Because nothing is generated, AMO does not need a separate source code upload.

Tests:

```bash
node tools/test_clean_copy.js
node --test tools/license.test.js tools/background.test.js
```

## Publishing (maintainers)

New versions are submitted to addons.mozilla.org automatically by
[`.github/workflows/publish-amo.yml`](.github/workflows/publish-amo.yml)
when a `vX.Y.Z` (or `vX.Y.Z-fx`) tag is pushed. The tag must equal the
`version` in `manifest.json`. The workflow runs `web-ext lint` and then
`web-ext sign --channel listed`; AMO reviews and publishes the version.

```bash
# bump "version" in manifest.json, commit, then:
git tag vX.Y.Z-fx && git push origin main vX.Y.Z-fx
```

**The first listed submission must be made manually** in the
[AMO Developer Hub](https://addons.mozilla.org/developers/) (add-on ID
`clean-copy-md@mahoje.dk`, name "Clean Copy MD" - listing texts and reviewer notes are in [`store/`](store/)). The
API only submits new versions of an existing add-on.

One-time setup of the two repository secrets (Settings -> Secrets and variables -> Actions):

| Secret | Where it comes from |
|---|---|
| `AMO_JWT_ISSUER` | addons.mozilla.org -> Tools -> Manage API Keys (https://addons.mozilla.org/developers/addon/api/key/) -> "JWT issuer" |
| `AMO_JWT_SECRET` | Same page -> "JWT secret" (shown once; regenerate if lost) |

## Clean Copy Pro

Pro ($19/year, 5 devices) adds custom find/replace cleanup rules that run after every copy.
[Buy Clean Copy Pro](https://buy.stripe.com/6oU4gy76PgvgdBIdAXbMQ00?utm_source=github&utm_medium=readme&client_reference_id=firefox-addon_readme_github); the license key arrives by email right after payment.
Paste it on the add-on's options page (`about:addons` -> Clean Copy MD -> Options) and click **Activate**.

The key is checked on activation and then about once a day, and when you open the options page, while Pro is active.
If the server cannot be reached, the add-on tries again at most once an hour as you use it, and Pro keeps working for up to 7 days after the last successful check.
**Remove license** frees the device slot so you can move the license to another machine.

## The Clean Copy family

- **Chrome**: [mahope/clean-copy](https://github.com/mahope/clean-copy)
- **VS Code**: [mahope/clean-copy-vscode](https://github.com/mahope/clean-copy-vscode)
- **Obsidian**: [mahope/clean-copy-obsidian](https://github.com/mahope/clean-copy-obsidian)
- **CLI**: [mahope/clean-copy-cli](https://github.com/mahope/clean-copy-cli) — `brew install mahope/tap/clean-copy`
- Product page: [cleancopy.tools](https://cleancopy.tools/)
- Free HTML→Markdown API: [mahope.tools/clean-copy-api](https://mahope.tools/clean-copy-api.html)

## License

MIT

## Author

Built by Mads Holst Jensen — developer and technical partner for small businesses, Odense, Denmark. https://mahoje.dk
