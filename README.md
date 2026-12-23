# Review Plus for Overleaf — Beta

An independent, open-source Chrome extension for searching and navigating loaded Overleaf discussions. Not affiliated with or endorsed by Overleaf.

## Current version: 0.3.3

- Click the Chrome toolbar icon to open or close Review Plus. The panel starts closed after each refresh, and stops monitoring comments while closed.
- Search comments and replies, filter by participant or status, and navigate to native discussions.
- Focus the native reply editor. Resolve and Reopen require explicit confirmation for each discussion.
- Latin Modern Roman serif typography, sentence-case labels, black text, and a bright light blue palette. Fonts are bundled locally.

## Install for testing

1. Download and extract `review-plus-overleaf-beta-0.3.3.zip` from this repository.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and choose the extracted folder containing `manifest.json`.
4. Open or refresh an Overleaf project and open its native Review panel.
5. Click the Review Plus toolbar icon. If necessary, pin it using Chrome’s Extensions menu.

To update an existing unpacked installation, replace its files, click **Reload** on its Chrome extensions card, and refresh Overleaf.

## Privacy and limitations

Discussion processing stays in browser memory. No analytics, external transmission, persistent storage, remote code, or unofficial write API. A local background worker routes toolbar clicks only. Overleaf continues its normal network activity for native actions.

Counts cover rendered discussions only. Open native Resolved comments to include resolved threads. English Overleaf controls are supported; interface changes may affect detection. Unknown status is never treated as resolved. Test with disposable content first.

[Privacy and support](https://radhikrammohan.github.io/review-plus-privacy/) · Support: radhikrammohan@gmail.com

## Validation

Run `node validate-release.cjs` and `node test-panel-toggle.cjs`. The checks cover packaging assumptions, syntax, 26 native-action guard cases, and panel lifecycle/routing. Open/close and the serif design were also checked in Chrome on a disposable project. The latest blue/black color changes pass automated checks; live visual verification is pending because Chrome displayed a blank settings page. The included store screenshot shows the older 0.3.0 design.

The current upload archive is `review-plus-overleaf-beta-0.3.3.zip`; `release-kit-0.3.3.zip` contains the preparation kit. Older archives are retained for reference. This is a researcher beta, not a claim of universal compatibility or store approval.

## License

Extension code: MIT, see `LICENSE`. Bundled Latin Modern fonts: GUST Font License, see `FONT-LICENSE.txt`.

Version 0.3.3 adds a distinct 2px blue panel border and a stronger shadow for separation from the page.
