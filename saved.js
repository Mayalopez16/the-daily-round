// Saved places, shared by the Directory and Profile pages.
// Stored in the browser's localStorage, so they stay saved between visits.
window.TDRSaved = (function () {
  var KEY = "tdr-saved-places";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }

  return {
    all: read,
    has: function (title) {
      return read().some(function (p) { return p.title === title; });
    },
    add: function (place) {
      var list = read();
      if (!list.some(function (p) { return p.title === place.title; })) {
        list.push(place);
        write(list);
      }
    },
    remove: function (title) {
      write(read().filter(function (p) { return p.title !== title; }));
    }
  };
})();
