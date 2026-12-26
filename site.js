/* =========================================================
   1st Golf GPS – site settings
   ---------------------------------------------------------
   These are the ONLY two lines you need to change.
   Put the text between the quote marks, then save.
   ========================================================= */

var SUPPORT_EMAIL = "support@1stgolfgps.co.uk";
var APP_STORE_URL = "";   // paste your App Store link here when the app goes live

/* ---------- You don't need to edit anything below ---------- */

(function () {
  // Fill in the support email wherever the page has a .js-email link
  if (SUPPORT_EMAIL) {
    var links = document.querySelectorAll(".js-email");
    for (var i = 0; i < links.length; i++) {
      links[i].href = "mailto:" + SUPPORT_EMAIL;
      links[i].textContent = SUPPORT_EMAIL;
    }
  }

  // Turn every "Coming soon" button into a real App Store download link
  if (APP_STORE_URL) {
    var buttons = document.querySelectorAll(".js-appstore");
    for (var j = 0; j < buttons.length; j++) {
      var b = buttons[j];
      b.href = APP_STORE_URL;
      b.classList.remove("is-soon");
      b.removeAttribute("aria-disabled");
      var label = b.querySelector(".js-appstore-label");
      if (label) label.textContent = "Download on the App Store";
    }
    var notes = document.querySelectorAll(".js-soon-note");
    for (var k = 0; k < notes.length; k++) notes[k].style.display = "none";
  }
})();

/* ---------- Visit counts (for our own admin page) ----------
   Tells our server which page was opened, where the visitor came from, and how long the page was
   looked at. No cookies and nothing stored on the visitor's device; IP addresses aren't kept.
   Skipped if the browser asks not to be tracked (Do Not Track / Global Privacy Control). */
(function () {
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  if (location.hostname !== "1stgolfgps.co.uk" && location.hostname !== "www.1stgolfgps.co.uk") return;
  var ENDPOINT = "https://golf-gps.robertbrace2.workers.dev/hit";
  var pv = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
  function send(data) {
    var body = JSON.stringify(data);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))) return;
      fetch(ENDPOINT, { method: "POST", body: body, keepalive: true, headers: { "Content-Type": "text/plain" } });
    } catch (e) {}
  }
  send({ pv: pv, path: location.pathname, ref: document.referrer });
  // time the page was actually on screen (not while the tab was hidden)
  var shown = 0, since = document.visibilityState === "visible" ? Date.now() : null;
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      if (since) { shown += Date.now() - since; since = null; }
      send({ pv: pv, seconds: shown / 1000 });
    } else {
      since = Date.now();
    }
  });
})();
