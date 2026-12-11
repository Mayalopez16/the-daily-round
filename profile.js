// Profile page: lists the places saved from the Directory.
// Clicking a bookmark here removes the place from the list.
(function () {
  var list = document.querySelector(".saved-list");
  var Saved = window.TDRSaved;
  if (!list || !Saved) return;

  function makeCard(place) {
    var li = document.createElement("li");
    li.className = "dir-card";

    var body = document.createElement("div");
    body.className = "dir-card__body";

    var title = document.createElement("h3");
    title.textContent = place.title;
    var type = document.createElement("p");
    type.className = "dir-card__type";
    type.textContent = place.type;
    var when = document.createElement("p");
    when.className = "dir-card__when";
    when.textContent = place.when;

    var btn = document.createElement("button");
    btn.className = "dir-card__save";
    btn.type = "button";
    btn.setAttribute("aria-pressed", "true");
    btn.setAttribute("aria-label", "Remove " + place.title + " from saved places");
    var bookmark = document.createElement("img");
    bookmark.src = "images/icon-bookmark.svg";
    bookmark.alt = "";
    btn.appendChild(bookmark);

    body.appendChild(title);
    body.appendChild(type);
    body.appendChild(when);
    body.appendChild(btn);

    var icon = document.createElement("img");
    icon.className = "dir-card__icon dir-card__icon--" + place.icon;
    icon.src = "images/card-icon-" + place.icon + ".svg";
    icon.alt = "";

    li.appendChild(body);
    li.appendChild(icon);
    return li;
  }

  function render() {
    list.innerHTML = "";
    var places = Saved.all();

    if (!places.length) {
      var empty = document.createElement("li");
      empty.className = "dir-empty";
      empty.innerHTML = 'No saved places yet. Tap the bookmark on a place in the <a href="directory.html">Directory</a> to add it here.';
      list.appendChild(empty);
      return;
    }
    places.forEach(function (place) { list.appendChild(makeCard(place)); });
  }

  list.addEventListener("click", function (e) {
    var btn = e.target.closest(".dir-card__save");
    if (!btn) return;
    Saved.remove(btn.closest(".dir-card").querySelector("h3").textContent.trim());
    render();
  });

  window.addEventListener("pageshow", render);
  render();
})();
