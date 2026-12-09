// NEXUS-AI | Device Intelligence Platform

function addDevice() {
    const device = document.getElementById("device").value.trim();
    const imei = document.getElementById("imei").value.trim();
    const results = document.getElementById("results");

    if (!device) {
        alert("Please enter a device name.");
        return;
    }

    const row = document.createElement("p");

    row.textContent =
        "Device: " + device +
        " | Identifier: " + (imei || "Not provided") +
        " | Status: Local Demo";

    results.appendChild(row);

    document.getElementById("device").value = "";
    document.getElementById("imei").value = "";

    alert("Demo device registered successfully!");
}

console.log("NEXUS-AI JavaScript loaded successfully.");
