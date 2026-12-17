# Chrome Web Store beta release — start here

**Release:** Review Plus for Overleaf — BETA, version 0.3.0  
**Distribution:** Unlisted — anyone with the store link can install  
**Support:** radhikrammohan@gmail.com

The package and listing assets are prepared. Nothing has been submitted to Chrome Web Store, and there is no tester installation link yet. Google’s approval is required. A public privacy-policy URL is the remaining preparation item.

## 1. Publish the privacy policy

The complete policy is in **PRIVACY-POLICY.txt** and **privacy-policy.html** beside this guide. It explains local handling of comments, participant names, quoted review text, native Overleaf actions, and support emails.

Automatic publication from this session was blocked by network permissions. A private, unpublished Sites project was registered, but its content was not uploaded or deployed. Do not use an expected or private URL in the Chrome dashboard.

A simple manual option that requires no coding:

1. Open [Google Sites](https://sites.google.com/new) and choose a blank site.
2. Title it **Review Plus for Overleaf — Privacy & Support**.
3. Add a text box and paste the full contents of **PRIVACY-POLICY.txt**.
4. Publish it with a web address you choose and viewing access available to anyone.
5. Copy the published URL. Test it in an incognito window without signing in; the policy must be readable.

Alternatively upload **privacy-policy.html** to a public website you control. Do not use a local file path or a link requiring account access.

## 2. Set up your Chrome Web Store developer account

Open the [developer dashboard](https://chrome.google.com/webstore/devconsole). Sign in with the account you want to own the extension. If you have not registered, complete Google’s developer registration, verification, and the fee shown there yourself. Review any agreement before accepting it. Use your real publisher information; the public support email is **radhikrammohan@gmail.com**.

Do not send account credentials to testers or to support.

## 3. Upload the correct ZIP

Choose **New item** and upload **review-plus-overleaf-beta-0.3.0.zip** from this folder.

That ZIP contains the extension only. Do not upload **release-kit-0.3.0.zip**, which is a backup of this entire preparation kit. Do not upload a CRX or pack a private signing key.

## 4. Complete the listing

Use **STORE-LISTING.txt** for the name, short and detailed descriptions, purpose, permission justification, and support details.

Upload these files from **assets/**:

- **store-icon-128.png** — store icon, 128 × 128.
- **screenshot-1280x800.png** — real beta screenshot using dummy comments, 1280 × 800.
- **promo-440x280.png** — small promotional tile, 440 × 280.

Choose English and the closest productivity category offered by the current dashboard. Keep BETA in the title and the beta-testing statement in the description. Do not claim affiliation with Overleaf.

## 5. Complete Privacy practices

- Paste the public policy URL from step 1.
- Single purpose and access justification are supplied in **STORE-LISTING.txt**.
- Remote code: **No**. All executable code is included in the upload.
- Accurately disclose locally processed website/review content and participant display names. Under dashboard categories that cover data accessed locally, these correspond to **Website content** and **Personally identifiable information**. The extension does not send these to the publisher. Follow the dashboard’s current definitions and keep the explanation consistent with the policy; do not claim it never accesses user data.
- No sale/transfer for unrelated purposes, no unrelated data use, and no credit/lending use. Certify these statements only after reviewing the source and policy.
- No extension account, analytics, advertising, persistent storage, remote code, background service, or unofficial write API.

Review and test steps are in **REVIEWER-NOTES.txt**. Use the dashboard’s reviewer/test-instructions field where available. Do not provide access to a research manuscript; reviewers can use their own disposable Overleaf project and normal Overleaf account.

## 6. Set distribution and submit

Choose **Unlisted**, not Public. An unlisted URL can be forwarded to anyone; it does not restrict installations to invited researchers. Private visibility is available if you later need an allowlist.

Review all information, save the draft, and submit it for Google review when ready. Do not promise testers an approval date. Private and unlisted items are reviewed too. Keep the release free for this testing phase; no payment system has been added.

## 7. Share after approval

Copy the actual store installation link from your approved listing and send it to your chosen researchers with **TESTER-GUIDE.md**. No messages were sent on your behalf.

Testers install from that link; Developer mode is not required. They should disable any unpacked copy before installing the store version, refresh Overleaf, and start with a disposable project.

## Updating this beta

Keep the same store item for future updates. Increase manifest version, update the visible version and policy when needed, test, build a fresh extension ZIP, and upload it to the existing dashboard item. Do not create a new store item for each update. Store installs and your unpacked development install have different IDs and update paths.

## Evidence and limits

The source and action flow were tested on Chrome/macOS with English Overleaf controls. A real dummy-project screenshot verifies 0.3.0 renders, detects three unresolved discussions, and exposes the expected controls. Earlier live tests verified reply focus/submission, Resolve cancellation, resolution, reopening, and restoration of the three dummy threads. Release 0.3.0 additionally passes 26 automated action-guard cases, manifest checks, syntax checks, and package/privacy checks. It is ready for researcher beta review, not a claim of universal compatibility or guaranteed store approval.

Search and counts cover loaded discussions only. Multi-author, cross-file, long/virtualized views, alternate languages, accessibility, and performance should be tested by the beta group. The extension can stop working when Overleaf changes its interface. No real manuscript content is included in this kit.

## Official references checked 17 December 2026

- [Developer registration](https://developer.chrome.com/docs/webstore/register)
- [Store listing and required assets](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)
- [Unlisted/private distribution and beta labeling](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution)
- [Privacy fields](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy)
- [Privacy-policy requirement](https://developer.chrome.com/docs/webstore/program-policies/privacy)
