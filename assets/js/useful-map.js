// Helpers shared by the Useful page and its Node tests.
function hasValidCoordinates(latitude, longitude) {
  const values = [latitude, longitude];
  return values.every(value =>
    (typeof value === "number" || typeof value === "string") &&
    String(value).trim() !== "" && Number.isFinite(Number(value))
  ) && Math.abs(Number(latitude)) <= 90 && Math.abs(Number(longitude)) <= 180;
}

function createMapPopup(data, doc) {
  const popup = doc.createElement("div");
  const city = doc.createElement("strong");
  city.textContent = data.city || "Unknown city";
  popup.appendChild(city);
  popup.appendChild(doc.createElement("br"));
  popup.appendChild(doc.createTextNode(
    [data.region, data.country_name].filter(Boolean).join(" ")
  ));
  popup.appendChild(doc.createElement("br"));
  popup.appendChild(doc.createTextNode("IP: " + (data.ip || "N/A")));
  return popup;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { hasValidCoordinates, createMapPopup };
}
