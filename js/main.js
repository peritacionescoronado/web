(function () {
  var b = document.getElementById("menu"), n = document.getElementById("nav"), sc = document.getElementById("scrim");
  function set(open) {
    n.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (sc) sc.hidden = !open;
  }
  if (b && n) {
    b.addEventListener("click", function () { set(!n.classList.contains("open")); });
    if (sc) sc.addEventListener("click", function () { set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && n.classList.contains("open")) { set(false); b.focus(); } });
    n.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1140) set(false); });
  }
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
