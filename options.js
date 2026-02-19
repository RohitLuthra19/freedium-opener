const DEFAULT_PREFIX = "https://freedium-mirror.cfd/";

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.sync.get(
    { freediumPrefix: DEFAULT_PREFIX },
    (result) => {
      document.getElementById("prefix").value = result.freediumPrefix;
    }
  );
});

document.getElementById("save").addEventListener("click", () => {
  const prefix = document.getElementById("prefix").value.trim();

  if (!prefix.startsWith("http")) {
    alert("Please enter a valid URL");
    return;
  }

  chrome.storage.sync.set(
    { freediumPrefix: prefix },
    () => {
      const status = document.getElementById("status");
      status.textContent = "Saved successfully!";
      setTimeout(() => (status.textContent = ""), 2000);
    }
  );
});
