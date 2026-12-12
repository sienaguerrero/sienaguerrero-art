(function () {
  var KEY = "sky";
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  function isDark() {
    return saved ? saved === "dark" : system.matches;
  }

  function apply() {
    var dark = isDark();
    document.body.classList.toggle("y2k-sky-dark", dark);
    document.querySelectorAll('input[name="sky"]').forEach(function (radio) {
      radio.checked = radio.value === (dark ? "dark" : "light");
    });
    document.dispatchEvent(new Event("skychange"));
  }

  apply();
  system.addEventListener("change", apply);

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    document.querySelectorAll('input[name="sky"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        saved = radio.value;
        try { localStorage.setItem(KEY, saved); } catch (e) {}
        apply();
      });
    });
  });
})();
