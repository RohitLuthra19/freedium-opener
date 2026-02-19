const DEFAULT_PREFIX = "https://freedium-mirror.cfd/";

function openFreedium(openInNewTab) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTab = tabs[0];
    const url = currentTab.url;

    chrome.storage.sync.get(
      { freediumPrefix: DEFAULT_PREFIX },
      (result) => {
        const prefix = result.freediumPrefix;

        if (url.startsWith(prefix)) {
          alert("Already opened via Freedium");
          return;
        }

        const freediumUrl = prefix + url;

        if (openInNewTab) {
          chrome.tabs.create({ url: freediumUrl });
        } else {
          chrome.tabs.update(currentTab.id, { url: freediumUrl });
        }
      }
    );
  });
}

document.getElementById("sameTab").addEventListener("click", () => {
  openFreedium(false);
});

document.getElementById("newTab").addEventListener("click", () => {
  openFreedium(true);
});
