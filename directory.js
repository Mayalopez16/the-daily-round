// Directory filters
// - Nothing checked = show every place.
// - "All Community" etc. checks/unchecks every box in that group and shows the whole category.
// - Checking individual boxes shows places matching ANY checked box, across groups.
// - "Uncheck All" (a reset button) clears everything and shows every place again.
(function () {
  // Each place's category and sub-category. Edit this list when you add or change places.
  var PLACES = {
    "Arts @ Large":                   ["makerspace", "Open Studios"],
    "Blue Note Café":                 ["community",  "Food/Drink"],
    "Circle of Fifths (CiFi Stage)":  ["live-music", "Performing Arts Theaters"],
    "Civic Music MKE":                ["makerspace", "Music Organizations"],
    "First Note Library":             ["makerspace", "Public Libraries"],
    "Harbor View Plaza":              ["live-music", "Plazas"],
    "Jackson Park":                   ["community",  "Public Parks"],
    "Marcus Performing Arts Center":  ["live-music", "Performing Arts Theaters"],
    "Medley Park":                    ["community",  "Public Parks"],
    "Milwaukee Art Museum":           ["community",  "Museums"],
    "Milwaukee Public Library":       ["makerspace", "Public Libraries"],
    "Mondays at the Medley":          ["live-music", "Plazas"],
    "Musical Instrument Museum":      ["community",  "Museums"],
    "Open Note Collective":           ["makerspace", "Music Organizations"],
    "Spotlight Music Theatre":        ["live-music", "Performing Arts Theaters"],
    "Summerfest":                     ["live-music", "Music Festivals"],
    "The Audio Loft":                 ["makerspace", "Open Studios"],
    "Vendetta Coffee Bar":            ["community",  "Food/Drink"]
  };

  var form = document.querySelector(".filters");
  var list = document.querySelector(".dir-list");
  if (!form || !list) return;

  var cards = Array.prototype.slice.call(list.querySelectorAll(".dir-card"));
  cards.forEach(function (card) {
    var place = PLACES[card.querySelector("h3").textContent.trim()];
    if (place) {
      card.dataset.category = place[0];
      card.dataset.sub = place[1];
    }
  });

  var groups = Array.prototype.slice.call(form.querySelectorAll(".filter-group")).map(function (fieldset) {
    var boxes = Array.prototype.slice.call(fieldset.querySelectorAll("input[type=checkbox]"));
    boxes.forEach(function (box) { box.dataset.name = box.parentElement.textContent.trim(); });
    return {
      category: fieldset.querySelector("h2").textContent.trim().toLowerCase().replace(/\s+/g, "-"),
      all: boxes[0],
      subs: boxes.slice(1)
    };
  });

  var empty = document.createElement("li");
  empty.className = "dir-empty";
  empty.textContent = "No places match those filters.";
  empty.hidden = true;
  list.appendChild(empty);

  function apply() {
    var active = [];
    groups.forEach(function (g) {
      var picked = g.subs.filter(function (b) { return b.checked; }).map(function (b) { return b.dataset.name; });
      if (g.all.checked || picked.length) active.push({ category: g.category, all: g.all.checked, subs: picked });
    });

    var shown = 0;
    cards.forEach(function (card) {
      var match = !active.length || active.some(function (a) {
        return a.category === card.dataset.category && (a.all || a.subs.indexOf(card.dataset.sub) !== -1);
      });
      card.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  }

  form.addEventListener("change", function (e) {
    groups.forEach(function (g) {
      if (e.target === g.all) {
        g.subs.forEach(function (b) { b.checked = g.all.checked; });
      } else if (g.subs.indexOf(e.target) !== -1) {
        g.all.checked = g.subs.every(function (b) { return b.checked; });
      }
    });
    apply();
  });

  // The reset button clears the boxes after this event fires, so wait a tick.
  form.addEventListener("reset", function () { setTimeout(apply, 0); });

  // ----- Bookmarks: save places so they show up on the Profile page -----
  var Saved = window.TDRSaved;

  function placeFromCard(card) {
    var iconMatch = card.querySelector(".dir-card__icon").className.match(/dir-card__icon--(\w+)/);
    return {
      title: card.querySelector("h3").textContent.trim(),
      type: card.querySelector(".dir-card__type").textContent.trim(),
      when: card.querySelector(".dir-card__when").textContent.trim(),
      category: card.dataset.category,
      sub: card.dataset.sub,
      icon: iconMatch ? iconMatch[1] : "community"
    };
  }

  function syncSaved() {
    if (!Saved) return;
    cards.forEach(function (card) {
      var saved = Saved.has(card.querySelector("h3").textContent.trim());
      card.querySelector(".dir-card__save").setAttribute("aria-pressed", saved ? "true" : "false");
    });
  }

  list.addEventListener("click", function (e) {
    var btn = e.target.closest(".dir-card__save");
    if (!btn || !Saved) return;
    var place = placeFromCard(btn.closest(".dir-card"));
    if (Saved.has(place.title)) Saved.remove(place.title);
    else Saved.add(place);
    syncSaved();
  });

  window.addEventListener("pageshow", syncSaved);
  syncSaved();

  apply();
})();
