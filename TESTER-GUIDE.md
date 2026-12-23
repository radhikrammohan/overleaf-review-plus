# Researcher beta guide

Start with a disposable Overleaf project and dummy comments. This beta is independent of Overleaf and has been tested on Chrome/macOS with English review controls. Real manuscript data stays in your browser, but Resolve/Reopen change the shared Overleaf project.

After the store release is approved, install from the unlisted store link provided by Radhik, refresh Overleaf, and open Review. Developer mode is not required for store installs. If you have an unpacked copy already installed, disable that copy first to avoid duplicate panels.

## Try these tasks

1. Add two separate dummy threads and one reply inside a thread. Verify the count is two, not three.
2. Search words from both original comments and replies; clear search to restore results.
3. Filter by participant and status. With a willing collaborator in the disposable project, test multiple authors too.
4. Navigate between results. The correct native discussion should get a green outline.
5. Click Reply and confirm the correct native editor receives focus. Type and submit a dummy reply using Overleaf; the discussion count should stay the same.
6. Cancel Resolve once; the thread should stay open. Then confirm Resolve and check the native result.
7. Open Overleaf’s Resolved comments. Find the closed discussion, click Reopen, and confirm. Verify the discussion reappears.
8. Try Current file, Overview, a second source file, long threads, refresh, toolbar open/close, and browser zoom.

Counts cover loaded discussions only. Closing the native resolved popover removes its closed threads from the panel. An Unknown status indicates unsupported or changed controls, not a resolved discussion.

## Send feedback

Email **radhikrammohan@gmail.com** with:

- Beta version, Chrome version, operating system, and Overleaf interface language.
- The task you attempted, expected result, actual result, and whether it repeats.
- Whether the project has multiple files/authors and which review view was open.
- A screenshot using dummy comments if helpful.

Do not email unpublished manuscript text, credentials, or private project links. No automatic feedback or telemetry is sent by the extension.

To stop using the beta, remove or disable it at chrome://extensions and refresh Overleaf. Removal does not undo native replies or resolution changes.


On-demand panel (0.3.3): starts closed. Click the Chrome toolbar icon to open or close it, or use Close inside the panel. Refresh starts closed again. A bundled local background worker only routes toolbar clicks; it receives no discussion content and makes no network requests. Open/close/reopen was verified in Chrome on the disposable test project. The included store screenshot was captured with 0.3.0.
