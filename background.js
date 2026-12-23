// Toolbar clicks only toggle the panel in the clicked tab. No review content is read here.
'use strict';
chrome.action.onClicked.addListener(async (tab) => {
  if (!Number.isInteger(tab.id)) return;
  try {
    const response = await chrome.tabs.sendMessage(tab.id, {type: 'review-plus:toggle'}, {frameId: 0});
    await chrome.action.setTitle({tabId: tab.id, title: response?.open ? 'Close Review Plus' : 'Open Review Plus'});
  } catch {
    // The page may be outside Overleaf, not refreshed after an update, or already closed.
    await chrome.action.setTitle({tabId: tab.id, title: 'Open or refresh an Overleaf project to use Review Plus'}).catch(() => {});
  }
});
