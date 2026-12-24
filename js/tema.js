(function () {
  try { var t = localStorage.getItem("tema"); if (t === "claro" || t === "oscuro") document.documentElement.setAttribute("data-theme", t === "claro" ? "light" : "dark"); } catch (e) {}
})();
