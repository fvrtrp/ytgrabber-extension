chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "grab-thumbnail",
    title: "Grab Thumbnail",
    contexts: ["link"],
    targetUrlPatterns: [
      "*://*.youtube.com/*",
      "*://youtu.be/*"
    ]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "grab-thumbnail" && info.linkUrl) {
    chrome.storage.local.set({ grabbedUrl: info.linkUrl }, () => {
      // Requires Chrome 127+
      if (chrome.action.openPopup) {
        chrome.action.openPopup();
      } else {
        console.log("chrome.action.openPopup is not available in this version of Chrome.");
      }
    });
  }
});
