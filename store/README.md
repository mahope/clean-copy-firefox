# addons.mozilla.org submission

| Field | Value |
|---|---|
| Add-on ID | `clean-copy-md@mahoje.dk` (permanent after the first upload) |
| Name | Clean Copy MD |
| Summary and description | [listing-en.md](listing-en.md) (default), [listing-da.md](listing-da.md) |
| Categories | Web Development; Other |
| Tags | markdown, clipboard, copy, plain text |
| Platform | Firefox for desktop only |
| Homepage | https://cleancopy.tools/ |
| Support site | https://github.com/mahope/clean-copy-firefox/issues |
| Support email | support@mahope.tools |
| License | MIT |
| Requires payment | Tick "This add-on requires payment, non-free services or software, or additional hardware": Pro is a paid option |
| Privacy policy | Paste [privacy-policy.md](privacy-policy.md) |
| Source code | Answer "No" to minified, bundled or generated code; see "Building the package" in the main README |

"Clean Copy" is used by unrelated add-ons on AMO, hence "Clean Copy MD".

## Notes to reviewer

Paste this:

> Plain JavaScript, no build step, no third-party libraries, no remote code.
>
> To test: select text on any page, right-click, choose "Copy as Markdown", paste into a text editor.
>
> Permissions: activeTab and scripting read the selection and show a short confirmation in the current tab, only when the user invokes the add-on. contextMenus adds the two menu items. clipboardWrite writes the result. storage keeps preferences, custom rules and the license.
>
> Network: the free version makes no requests. Activating Pro on the options page sends the license key, a random device ID and the product name to https://mahope.tools/api/license/. This is declared as optional data collection (authenticationInfo, technicalAndInteraction) and requested with permissions.request() when the user clicks Activate. Purchase takes place on an external Stripe page.
