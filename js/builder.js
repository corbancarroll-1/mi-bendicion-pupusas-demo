/* Pupusa order builder: picks -> running total + a ready-to-read call-in summary. Prices are demo values. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("[data-builder]");
    if (!form) return;
    var out = form.querySelector("[data-builder-total]");
    var sum = form.querySelector("[data-builder-summary]");
    var update = function () {
      var total = 0, lines = [];
      var es = document.documentElement.getAttribute("data-lang") === "es";
      var masa = form.querySelector("input[name=masa]:checked");
      form.querySelectorAll("input[type=number][data-price]").forEach(function (inp) {
        var n = Math.max(0, Math.min(30, parseInt(inp.value, 10) || 0));
        if (String(n) !== inp.value && inp.value !== "") inp.value = String(n);
        if (!n) return;
        total += n * parseFloat(inp.dataset.price);
        lines.push(n + " × " + (es ? inp.dataset.es : inp.dataset.en));
      });
      if (masa && masa.value === "arroz" && lines.length) {
        lines.push(es ? "masa de arroz" : "rice masa");
      }
      out.textContent = "$" + total.toFixed(2);
      sum.textContent = lines.length
        ? (es ? "Di por teléfono: " : "Read this when you call: ") + lines.join(", ") + "."
        : (es ? "Elige tus pupusas arriba." : "Pick your pupusas above.");
    };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    document.querySelectorAll("[data-lang-toggle]").forEach(function (b) { b.addEventListener("click", function () { setTimeout(update, 0); }); });
    update();
  });
})();
