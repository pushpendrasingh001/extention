// loadDevices();
async function loadDevices() {
  const stored = await chrome.storage.sync.get("devices");
  const devices = stored.devices || [];
  const list = document.getElementById("deviceList");
  list.innerHTML = "";

  devices.forEach((d, i) => {
    const div = document.createElement("div");
    div.textContent = `${d.name} (${d.width}x${d.height}) `;

    // ✅ Remove button
    const btn = document.createElement("button");
    btn.textContent = "Remove";
    btn.onclick = async () => {
      const confirmDelete = confirm(
        `Are you sure you want to delete "${d.name}"?`
      );
      if (!confirmDelete) return;

      devices.splice(i, 1);
      await chrome.storage.sync.set({ devices });
      loadDevices();
    };

    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById("addDevice").addEventListener("click", async () => {
  const name = document.getElementById("name").value.trim();
  const width = parseInt(document.getElementById("width").value);
  const height = parseInt(document.getElementById("height").value);

  if (!name || !width || !height) {
    alert("Please enter valid name, width, and height.");
    return;
  }

  const stored = await chrome.storage.sync.get("devices");
  const devices = stored.devices || [];

  // ✅ Check if same dimension already exists
  const exists = devices.some((d) => d.width === width && d.height === height);

  if (exists) {
    alert(`Device with dimensions (${width}x${height}) already exists!`);
    return;
  }

  devices.push({ name, width, height });
  await chrome.storage.sync.set({ devices });

  alert("Device added successfully.");
  window.close();
  loadDevices();
});
