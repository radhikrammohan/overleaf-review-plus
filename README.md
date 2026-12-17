# Review Plus for Overleaf — BETA

Private development repository for the independent local Chrome extension. Not affiliated with or endorsed by Overleaf.

Version 0.3.0. Search loaded comments and replies, filter by participant/status, navigate native discussions, focus the native Reply editor, and confirm each native Resolve/Reopen action. Processing stays in browser memory. No external content transmission, analytics, remote code, persistent storage, backend, or unofficial write API.

## Install locally

Download/clone this private repository, open chrome://extensions, enable Developer mode, click Load unpacked, and select the repository folder containing manifest.json. Refresh Overleaf and open Review. Disable any previous copy first.

Store testers will install from the unlisted Chrome Web Store link after Google approves the release; Developer mode is unnecessary for store installs.

## Validate and package

Run `node validate-release.cjs`. No package installation is needed. The checks cover syntax, manifest scope, runtime assets, network/storage absence, and 26 action guard cases.

`review-plus-overleaf-beta-0.3.0.zip` is the current Chrome Web Store upload. `release-kit-0.3.0.zip` preserves the full preparation kit. For a new release, increase manifest and visible versions, test, then ZIP manifest.json, content.js, privacy-policy.html, and icons/ with manifest.json at the ZIP root.

## Documentation

- TESTER-GUIDE.md — beta tasks and feedback instructions.
- STORE-LISTING.txt — listing copy and privacy field guidance.
- REVIEWER-NOTES.txt — disposable-project review steps.
- START-HERE.md — submission instructions (written before the GitHub privacy page was published; use the public GitHub Pages URL once verified).
- PRIVACY-POLICY.txt / privacy-policy.html — policy for local data handling.

## Boundaries

Counts cover rendered discussions only. Open native Resolved comments to load closed threads. English Overleaf controls are supported. Native interface changes may break detection. Unknown is never treated as resolved. Confirmation is required for each shared-project resolution change; no bulk actions or retries.

The repository contains source, tests, dummy-project store artwork, and release documents only. No manuscript, credentials, or private project export is included. Source is kept private; no open-source license is granted in this beta.

Support: radhikrammohan@gmail.com
