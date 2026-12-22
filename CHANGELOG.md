# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/). Versions follow SemVer.

## 1.5.5 - 2026-12-22

First version prepared for addons.mozilla.org. 1.5.3 and 1.5.4 were never released from this repository.

### Added

- Buy link for Clean Copy Pro on the options page.
- Firefox asks for permission before a license key is sent, and the options page says what is sent.
- Pro is re-checked about once a day and keeps working for 7 days if the license server cannot be reached.

### Changed

- Licenses are activated and checked at mahope.tools.
- **Remove license** also frees the device slot on the server.
- Requires Firefox 142 or newer.

### Fixed

- Copying from the right-click menu and the keyboard shortcut. It relied on a browser feature Firefox does not have, so the text never reached the clipboard.
- The popup could show Pro as inactive right after Firefox had put the add-on to sleep.
