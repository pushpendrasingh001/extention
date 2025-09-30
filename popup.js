async function loadDevices() {
  const defaults = [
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
  ];
  const stored = await chrome.storage.sync.get("devices");
  let devices = stored.devices || [];

  // ✅ Always ensure defaults are included
  defaults.forEach(def => {
    if (!devices.some(d => d.name === def.name && d.width === def.width && d.height === def.height)) {
      devices.push(def);
    }
  });

  await chrome.storage.sync.set({ devices });

  const container = document.getElementById("devices");
  container.innerHTML = "";

  devices.forEach((d, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "device-item";

    // ✅ Checkbox + Device Name + Dimension
    const label = document.createElement("label");
    label.className = "device-label";
    label.innerHTML = `
      <input type="checkbox" value="${index}">
      <span class="device-name">${d.name}</span>
      <span class="device-dim">(${d.width}x${d.height})</span>
    `;
    wrapper.appendChild(label);

    // ✅ Delete button for custom devices only
    const isDefault = defaults.some(
      def => def.name === d.name && def.width === d.width && def.height === d.height
    );

    if (!isDefault) {
      const btn = document.createElement("button");
      btn.textContent = "x";
      btn.className = "delete-btn";
      btn.onclick = async () => {
        const confirmDelete = confirm(`Are you sure you want to delete "${d.name}"?`);
        if (!confirmDelete) return;

        devices.splice(index, 1);
        await chrome.storage.sync.set({ devices });
        loadDevices();
      };
      wrapper.appendChild(btn);
    }

    container.appendChild(wrapper);
  });
}

document.getElementById("previewBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) {
    alert("No active tab found!");
    return;
  }

  const stored = await chrome.storage.sync.get("devices");
  const devices = stored.devices || [];

  const selected = [...document.querySelectorAll("#devices input:checked")].map(
    i => devices[i.value]
  );

  if (selected.length === 0) {
    alert("Please select at least one device!");
    return;
  }

  selected.forEach(device => {
    chrome.windows.create({
      url: tab.url,
      type: "popup",
      width: device.width,
      height: device.height
    });
  });
});

document.getElementById("openOptions").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

window.onload = loadDevices;
