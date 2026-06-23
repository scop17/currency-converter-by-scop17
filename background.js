chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "convert-selection",
    title: "Convert selection...",
    contexts: ["selection"],
    visible: false
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'updateContextMenu') {
    chrome.contextMenus.update("convert-selection", {
      title: message.title,
      visible: message.visible
    }, () => {
      if (chrome.runtime.lastError) {
      }
    });
  }
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "convert-selection") {
    if (tab && tab.id !== undefined) {
      chrome.tabs.sendMessage(tab.id, { type: 'contextMenuClicked' });
    }
  }
});
