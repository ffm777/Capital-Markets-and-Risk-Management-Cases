/* Treasury desk for the chapter 5 case: payoff map of the $56 million receivable and the market data, filled in task by task. */
(function () {
  "use strict";
  var R = 56, S0 = 1.12, F = 1.142, FN = 1.135;
  var W = 560, H = 360, m = { l: 50, r: 16, t: 16, b: 44 }, X0 = 0.95, X1 = 1.35, Y0 = 40, Y1 = 60;
  var px = function (s) { return m.l + (s - X0) / (X1 - X0) * (W - m.l - m.r); };
  var py = function (e) { return H - m.b - (e - Y0) / (Y1 - Y0) * (H - m.t - m.b); };
  var C = { ink: "#2B2533", grid: "#E6E3EE", muted: "#6E6878", berry: "#9C3A68", violet: "#5B4C9E", dark: "#362047", green: "#3F7A5E" };
  var s1 = 1.25;

  function hline(e, col, dash, label, dy) {
    return '<line x1="' + px(X0) + '" y1="' + py(e) + '" x2="' + px(X1) + '" y2="' + py(e) + '" stroke="' + col + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>' +
      '<text x="' + (px(X1) - 4) + '" y="' + (py(e) + dy) + '" font-size="12.5" font-weight="700" text-anchor="end" fill="' + col + '">' + label + '</text>';
  }
  function svg(stage, slider) {
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Euro value of the receivable against the spot rate in one year">', i, x;
    for (x = 1.0; x <= 1.351; x += 0.05) s += '<line x1="' + px(x) + '" y1="' + py(Y0) + '" x2="' + px(x) + '" y2="' + py(Y1) + '" stroke="' + C.grid + '"/>' +
      '<text x="' + px(x) + '" y="' + (py(Y0) + 16) + '" font-size="12" text-anchor="middle" fill="' + C.muted + '">' + x.toFixed(2) + '</text>';
    for (i = Y0; i <= Y1; i += 5) s += '<line x1="' + px(X0) + '" y1="' + py(i) + '" x2="' + px(X1) + '" y2="' + py(i) + '" stroke="' + C.grid + '"/>' +
      '<text x="' + (px(X0) - 6) + '" y="' + (py(i) + 4) + '" font-size="12" text-anchor="end" fill="' + C.muted + '">€' + i + 'm</text>';
    s += '<text x="' + px(X1) + '" y="' + (H - 6) + '" font-size="12.5" text-anchor="end" fill="' + C.ink + '">Spot rate in one year ($/€)</text>' +
      '<text x="' + (m.l + 6) + '" y="' + (m.t + 10) + '" font-size="12.5" fill="' + C.ink + '">Euros from the $56 million</text>';
    if (stage >= 5) s += hline(R / FN, C.green, false, "Nordbank forward", -7);
    if (stage >= 2) s += hline(R / F, C.violet, false, "Forward" + (stage >= 4 ? " = money market hedge" : ""), 17);
    if (stage >= 4) s += hline(R / F, C.dark, true, "", 0);
    var d = "";
    for (x = X0; x <= X1 + 1e-9; x += 0.005) d += (d ? "L" : "M") + px(x).toFixed(1) + " " + py(R / x).toFixed(1);
    s += '<path d="' + d + '" fill="none" stroke="' + C.berry + '" stroke-width="3"/>' +
      '<text x="' + px(0.985) + '" y="' + py(R / 0.985 + 0.8) + '" font-size="12.5" font-weight="700" fill="' + C.berry + '">No hedge</text>';
    s += '<circle cx="' + px(S0) + '" cy="' + py(R / S0) + '" r="5" fill="' + C.dark + '" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + (px(S0) + 8) + '" y="' + (py(R / S0) - 8) + '" font-size="12" fill="' + C.ink + '">today’s spot</text>';
    if (slider) s += '<line id="s1line" x1="' + px(s1) + '" y1="' + py(Y0) + '" x2="' + px(s1) + '" y2="' + py(Y1) + '" stroke="' + C.dark + '" stroke-width="1.5" stroke-dasharray="3 4"/>' +
      '<circle id="s1dot" cx="' + px(s1) + '" cy="' + py(R / s1) + '" r="6" fill="none" stroke="' + C.berry + '" stroke-width="3"/>';
    return s + '</svg>';
  }
  var ROWS = [
    [0, "Receivable from Ridgeway Motors", "$56 million in one year"],
    [0, "Spot rate today", "$1.12/€"],
    [1, "House bank forward, one year", "$1.1420/€"],
    [2, "EUR/USD futures (Eurex)", "€100,000 per contract"],
    [2, "Initial margin", "$2,400 per contract"],
    [2, "Futures prices, days 0 to 3", "1.1420, 1.1380, 1.1300, 1.1450"],
    [3, "Dollar interest rate, one year", "4.0%"],
    [3, "Euro interest rate, one year", "2.0%"],
    [4, "Nordbank forward, one year", "$1.1350/€"],
    [5, "Payable to Sierra Lithium", "$20 million in one year"],
    [7, "Bid to a US bus maker", "$28 million, decided in one year"],
    [7, "Option to sell $28 million", "strike $1.14/€, premium €0.015 per $"]
  ];
  function desk(cur) {
    var h = '<table class="file"><caption>Treasury desk</caption>';
    ROWS.forEach(function (r) { if (r[0] <= cur) h += '<tr><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; });
    return h + '</table>';
  }
  function update(stage) {
    var ro = document.getElementById("ro"); if (!ro) return;
    var un = R / s1, fw = R / F;
    var l = document.getElementById("s1line"), d = document.getElementById("s1dot");
    if (l) { l.setAttribute("x1", px(s1)); l.setAttribute("x2", px(s1)); }
    if (d) { d.setAttribute("cx", px(s1)); d.setAttribute("cy", py(un)); }
    ro.innerHTML = '<span>Spot rate</span><b>$' + s1.toFixed(2) + '/€</b><span>No hedge</span><b>€' + un.toFixed(2) + 'm</b>' +
      (stage >= 2 ? '<span>Forward</span><b>€' + fw.toFixed(2) + 'm</b><span>Gain on forward</span><b>' + (fw - un < 0 ? "−" : "") + '€' + Math.abs(fw - un).toFixed(2) + 'm</b>' : '');
  }
  window.CaseHooks = {
    render: function (el, stage, cur) {
      var slider = stage >= 1;
      var h = '<h2>What the $56 million are worth in euros</h2>' + svg(stage, slider);
      if (slider) h += '<div class="sl"><label for="mixer">Move the dollar: spot rate in one year</label><input type="range" id="mixer" min="0.95" max="1.35" step="0.01" value="' + s1 + '"><div class="ro" id="ro"></div></div>';
      else h += '<p class="locked">The map fills in as you solve the tasks.</p>';
      el.innerHTML = h + desk(cur);
      var sl = document.getElementById("mixer");
      if (sl) sl.oninput = function () { s1 = +sl.value; update(stage); };
      update(stage);
    }
  };
})();
