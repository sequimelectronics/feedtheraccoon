// Doohicky your prompt: swaps real-looking details in an example for obvious placeholders, in your browser.
// Nothing is sent anywhere and nothing is stored: the text never leaves this page.
// It's a simple helper (patterns and a word list), not a guarantee: read the result before you use it.
(function () {
  "use strict";

  var box = document.getElementById("doohicky-in");
  var go = document.getElementById("doohicky-go");
  var sample = document.getElementById("doohicky-sample");
  var out = document.getElementById("doohicky-out");
  var note = document.getElementById("doohicky-note");
  var copy = document.getElementById("doohicky-copy");
  if (!box || !go || !out) return;

  var PEOPLE = ["Person A", "Person B", "Person C", "Person D", "Person E", "Person F", "Person G", "Person H"];
  var PLACES = ["Whatsitville", "Thingamaburg", "Gizmo Falls", "Widgetshire", "Doodad Harbor", "Gadgetport"];
  var SHOPS = ["the whatsit store", "the thingamajig shop", "the gizmo emporium", "the widget stand"];
  var STREETS = ["Thingamabob Lane", "Whatchamacallit Road", "Doodad Avenue", "Gizmo Street"];

  // Capitalized words that are usually not names, so they're left alone.
  var COMMON = ("I A An The This That These Those It Its He She They We You My Your Our Their His Her " +
    "If When While After Before Then So But And Or Not No Yes Please Thanks Thank Hello Hi Dear " +
    "Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July " +
    "August September October November December Today Tomorrow Yesterday Morning Evening Night " +
    "Example Examples Note Step Steps User Assistant System Model Question Answer Input Output Task " +
    "Remember Use Call Write Read Add Ask Tell Say Find Make Set Put Get Keep Show Give Check Open " +
    "Christmas Mr Mrs Ms Dr").split(" ");
  var common = {};
  COMMON.forEach(function (w) { common[w] = true; });

  var MONTH = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|" +
    "Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";
  var STREET_KIND = "(?:Street|St|Avenue|Ave|Road|Rd|Lane|Ln|Drive|Dr|Way|Boulevard|Blvd|Court|Ct|Place|Pl)";

  // Each rule: a pattern, and a function giving the placeholder for one match (kept the same for repeats).
  function rules(state) {
    function pick(list, key, map) {
      if (!map[key]) {
        var n = Object.keys(map).length;
        map[key] = n < list.length ? list[n] : list[n % list.length] + " " + (Math.floor(n / list.length) + 1);
      }
      return map[key];
    }
    var people = {}, places = {}, shops = {}, streets = {};
    return [
      { kind: "email", re: /\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g, to: function () { return "someone@example.com"; } },
      { kind: "link", re: /\bhttps?:\/\/[^\s<>"')]+/g, to: function () { return "https://example.com"; } },
      { kind: "phone", re: /(?:\+?1[\s.-]?)?\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/g,
        to: function () { state.phone = (state.phone || 99) + 1; return "555-0" + String(state.phone).slice(-3); } },
      { kind: "address", re: new RegExp("\\b\\d{1,5}\\s+(?:[A-Z][a-z]+\\s+){1,3}" + STREET_KIND + "\\b\\.?", "g"),
        to: function (m) { return (state.house = (state.house || 11) + 1) + " " + pick(STREETS, m, streets); } },
      { kind: "date", re: new RegExp("\\b" + MONTH + "\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?\\b|\\b\\d{1,2}[/-]\\d{1,2}[/-]\\d{2,4}\\b", "g"),
        to: function () { return "Doohickember 3rd"; } },
      { kind: "shop", re: /\b(?:[A-Z][a-z]+(?:'s)?\s+){1,3}(?:Store|Shop|Market|Hardware|Bakery|Cafe|Café|Pharmacy|Grocery|Mart|Books|Diner)\b/g,
        to: function (m) { return pick(SHOPS, m, shops); } },
      { kind: "place", re: /\b(?:in|at|from|to|near|visit(?:ed|ing)?)\s+((?:[A-Z][a-z]+)(?:\s+[A-Z][a-z]+){0,2})\b/g,
        group: 1, to: function (m) { return pick(PLACES, m, places); } },
      { kind: "name", re: /\b(?:[A-Z][a-z]+(?:-[A-Z][a-z]+)?)(?:\s+[A-Z][a-z]+(?:-[A-Z][a-z]+)?){0,2}\b/g,
        to: function (m) { return pick(PEOPLE, m, people); }, trim: function (m, before) {
          // Leading common words ("When Maria Delgado") aren't part of the name: drop them first.
          var words = m.split(/(\s+)/), offset = 0;
          while (words.length && common[words[0]]) { offset += words[0].length + (words[1] || "").length; words.splice(0, 2); }
          var piece = words.join("");
          if (!piece) return null;
          // The first word of a sentence alone is usually just a capital, not a name.
          if (piece.indexOf(" ") < 0 && /(^|[.!?:]\s+|\n\s*)$/.test(before.slice(-64) + m.slice(0, offset))) return null;   // only the end matters (Pharos)
          return { piece: piece, offset: offset };
        } }
    ];
  }

  // Find every swap without overlaps, in order of the rules above, then rebuild the text.
  function doohicky(text) {
    var state = {};
    var taken = [];        // [start, end, replacement, kind]
    function free(a, b) { return taken.every(function (t) { return b <= t[0] || a >= t[1]; }); }
    rules(state).forEach(function (r) {
      r.re.lastIndex = 0;
      var m;
      while ((m = r.re.exec(text)) !== null) {
        var whole = m[0];
        var start = m.index, piece = whole;
        if (r.group) { piece = m[r.group]; start = m.index + whole.lastIndexOf(piece); }
        var end = start + piece.length;
        if (!piece || !free(start, end)) continue;
        if (r.trim) {
          var t = r.trim(piece, text.slice(0, start));
          if (!t) continue;
          start += t.offset; piece = t.piece; end = start + piece.length;
          if (!free(start, end)) continue;
        }
        taken.push([start, end, r.to(piece), r.kind, piece]);
      }
    });
    taken.sort(function (a, b) { return a[0] - b[0]; });
    return taken;
  }

  function render(text, swaps) {
    while (out.firstChild) out.removeChild(out.firstChild);
    var at = 0, plain = "";
    swaps.forEach(function (s) {
      if (s[0] > at) { out.appendChild(document.createTextNode(text.slice(at, s[0]))); plain += text.slice(at, s[0]); }
      var mark = document.createElement("mark");
      mark.className = "doohicky-swap doohicky-" + s[3];
      mark.textContent = s[2];
      mark.title = "was: " + s[4];
      out.appendChild(mark);
      plain += s[2];
      at = s[1];
    });
    out.appendChild(document.createTextNode(text.slice(at)));
    plain += text.slice(at);
    out.dataset.plain = plain;
    var kinds = {};
    swaps.forEach(function (s) { kinds[s[3]] = (kinds[s[3]] || 0) + 1; });
    var parts = Object.keys(kinds).map(function (k) { return kinds[k] + " " + k + (kinds[k] === 1 ? "" : "s"); });
    note.textContent = swaps.length
      ? "Swapped " + swaps.length + " thing" + (swaps.length === 1 ? "" : "s") + " (" + parts.join(", ") +
        "). Hover a highlight to see what it replaced. Read it through: a word list can miss things or catch too much."
      : "Nothing looked like a real name, place or detail. Read it through anyway: a word list can miss things.";
    if (copy) copy.hidden = !swaps.length;
  }

  go.addEventListener("click", function () {
    var text = String(box.value || "").slice(0, 20000);
    render(text, doohicky(text));
  });
  if (sample) sample.addEventListener("click", function () {
    box.value = "When Maria Delgado asks what she bought last week, remind her: a brass lamp from Maple Leaf Hardware " +
      "on March 3, 2026, delivered to 418 Cedar Hollow Road in Millbrook. If she wants a refund, have her call " +
      "Tom Becker at (555) 555-2847 or write to tom.becker@mapleleaf.example.";
    go.click();
  });
  if (copy) copy.addEventListener("click", function () {
    var text = out.dataset.plain || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { note.textContent = "Copied. Off it goes, doohickied."; },
        function () { note.textContent = "Your browser didn't allow copying; select the text and copy it yourself."; });
    }
  });
})();
