const FREEDIUM_PREFIX = "https://freedium-mirror.cfd/";

function openFreedium(openInNewTab) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTab = tabs[0];
    const url = currentTab.url;

    if (!url.includes("medium.com")) {
      alert("This only works on Medium articles");
      return;
    }

    // Avoid double prefixing
    if (url.startsWith(FREEDIUM_PREFIX)) {
      alert("Already opened via Freedium");
      return;
    }

    const freediumUrl = FREEDIUM_PREFIX + url;

    if (openInNewTab) {
      chrome.tabs.create({ url: freediumUrl });
    } else {
      chrome.tabs.update(currentTab.id, { url: freediumUrl });
    }
  });
}

document.getElementById("sameTab").addEventListener("click", () => {
  openFreedium(false);
});

document.getElementById("newTab").addEventListener("click", () => {
  openFreedium(true);
});
