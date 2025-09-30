chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({
    devices: [
    { name: "Mobile", width: 375, height: 812 },
    { name: "iPhone 15", width: 430, height: 932 },
    { name: "Samsung Galaxy S24", width: 360, height: 800 },
    { name: "Google Pixel", width: 390, height: 844 },
    { name: "Tablet", width: 768, height: 1024 },
    { name: "iPad Air", width: 820, height: 1180 },
    { name: "Galaxy Tab / Lenovo Tab", width: 800, height: 1280 },
    { name: "iPad Pro", width: 1024, height: 1366 },
    { name: "Desktop", width: 1920, height: 1040 },
    { name: "MacBook", width: 1440, height: 900 },
  ],
  });
});
