const test = require("node:test");
const assert = require("node:assert/strict");
const { hasValidCoordinates, createMapPopup } = require("../assets/js/useful-map.js");

test("coordinates must be present, finite and within geographic bounds", () => {
  for (const [lat, lon] of [[0, 0], [90, -180], ["28.5", "-81.4"]]) {
    assert.equal(hasValidCoordinates(lat, lon), true);
  }
  for (const [lat, lon] of [[null, 0], ["", 0], [undefined, 0], [false, 0],
    [NaN, 0], [Infinity, 0], [91, 0], [0, -181]]) {
    assert.equal(hasValidCoordinates(lat, lon), false);
  }
});

test("popup renders lookup values as text", () => {
  const doc = {
    createElement: tag => ({ tag, children: [], appendChild(child) { this.children.push(child); } }),
    createTextNode: text => ({ text })
  };
  const popup = createMapPopup({ city: "<img src=x>", region: "FL", country_name: "US", ip: "1.2.3.4" }, doc);
  assert.equal(popup.children[0].tag, "strong");
  assert.equal(popup.children[0].textContent, "<img src=x>");
  assert.deepEqual(popup.children[2], { text: "FL US" });
  assert.deepEqual(popup.children[4], { text: "IP: 1.2.3.4" });
});
