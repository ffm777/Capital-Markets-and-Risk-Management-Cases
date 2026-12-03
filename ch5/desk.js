/* Treasury desk for the chapter 5 case: payoff map in euros, filled in task by task, and the market data. */
(function () {
  "use strict";
  var F = 1.142, FN = 1.135, K = 1.14, PREM = 0.42;
  var W = 560, H = 360, m = { l: 50, r: 16, t: 16, b: 44 }, X0 = 0.95, X1 = 1.35;
  var C = { ink: "#2B2533", grid: "#E6E3EE", muted: "#6E6878", berry: "#9C3A68", violet: "#5B4C9E", dark: "#362047", green: "#3F7A5E", amber: "#B7791F" };
  var s1 = 1.25, OPT = 6;   // index of the optional option task

  function chart(cfg) {
    var Y0 = cfg.y0, Y1 = cfg.y1;
    var px = function (s) { return m.l + (s - X0) / (X1 - X0) * (W - m.l - m.r); };
    var py = function (e) { return H - m.b - (e - Y0) / (Y1 - Y0) * (H - m.t - m.b); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + cfg.label + '">', i, x;
    for (x = 1.0; x <= 1.351; x += 0.05) s += '<line x1="' + px(x) + '" y1="' + py(Y0) + '" x2="' + px(x) + '" y2="' + py(Y1) + '" stroke="' + C.grid + '"/>' +
      '<text x="' + px(x) + '" y="' + (py(Y0) + 16) + '" font-size="12" text-anchor="middle" fill="' + C.muted + '">' + x.toFixed(2) + '</text>';
    for (i = Y0; i <= Y1; i += cfg.step) s += '<line x1="' + px(X0) + '" y1="' + py(i) + '" x2="' + px(X1) + '" y2="' + py(i) + '" stroke="' + C.grid + '"/>' +
      '<text x="' + (px(X0) - 6) + '" y="' + (py(i) + 4) + '" font-size="12" text-anchor="end" fill="' + C.muted + '">€' + i + 'm</text>';
    s += '<text x="' + px(X1) + '" y="' + (H - 6) + '" font-size="12.5" text-anchor="end" fill="' + C.ink + '">Spot rate in one year ($/€)</text>' +
      '<text x="' + (m.l + 6) + '" y="' + (m.t + 10) + '" font-size="12.5" fill="' + C.ink + '">' + cfg.ytitle + '</text>';
    cfg.lines.forEach(function (l) {
      var d = "";
      for (x = X0; x <= X1 + 1e-9; x += 0.0025) d += (d ? "L" : "M") + px(x).toFixed(1) + " " + py(l.f(x)).toFixed(1);
      s += '<path d="' + d + '" fill="none" stroke="' + l.col + '" stroke-width="' + (l.w || 2.5) + '"' + (l.dash ? ' stroke-dasharray="7 5"' : '') + '/>';
      if (l.label) s += '<text x="' + px(l.lx) + '" y="' + (py(l.f(l.lx)) + l.dy) + '" font-size="12.5" font-weight="700" text-anchor="' + (l.anchor || "end") + '" fill="' + l.col + '">' + l.label + '</text>';
    });
    if (cfg.today) s += '<circle cx="' + px(1.12) + '" cy="' + py(cfg.today) + '" r="5" fill="' + C.dark + '" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + (px(1.12) + 8) + '" y="' + (py(cfg.today) - 8) + '" font-size="12" fill="' + C.ink + '">today’s spot</text>';
    if (cfg.slider) s += '<line x1="' + px(s1) + '" y1="' + py(Y0) + '" x2="' + px(s1) + '" y2="' + py(Y1) + '" stroke="' + C.dark + '" stroke-width="1.5" stroke-dasharray="3 4"/>' +
      '<circle cx="' + px(s1) + '" cy="' + py(cfg.lines[0].f(s1)) + '" r="6" fill="none" stroke="' + C.berry + '" stroke-width="3"/>';
    return s + '</svg>';
  }
  var flat = function (v) { return function () { return v; }; };

  /* main map: the $56 million receivable */
  function mainCfg(stage) {
    var lines = [{ f: function (x) { return 56 / x; }, col: C.berry, w: 3, label: "No hedge", lx: 0.99, dy: -6, anchor: "start" }];
    if (stage >= 5) lines.push({ f: flat(56 / FN), col: C.green, label: "Nordbank forward", lx: X1 - 0.005, dy: -7 });
    if (stage >= 1) lines.push({ f: flat(56 / F), col: C.violet, label: "Forward" + (stage >= 4 ? " = money market hedge" : ""), lx: X1 - 0.005, dy: 17 });
    if (stage >= 4) lines.push({ f: flat(56 / F), col: C.dark, dash: true });
    return { y0: 40, y1: 60, step: 5, ytitle: "Euros from the $56 million", label: "Euro value of the receivable against the spot rate in one year", lines: lines, today: 50, slider: stage >= 1 };
  }
  /* optional task: the $28 million bid, if Voltaq wins */
  function optCfg() {
    return { y0: 20, y1: 30, step: 2, ytitle: "Euros from the $28 million if the bid is won (net of premium)", label: "Euro value of the bid with no hedge, forward and option",
      lines: [{ f: function (x) { return 28 / x; }, col: C.berry, w: 3, label: "No hedge", lx: 0.99, dy: -6, anchor: "start" },
              { f: flat(28 / F), col: C.violet, label: "Short forward", lx: X1 - 0.005, dy: -7 },
              { f: function (x) { return Math.max(28 / x, 28 / K) - PREM; }, col: C.amber, w: 3, label: "Option (strike $1.14/€)", lx: X1 - 0.005, dy: 17 }],
      slider: true };
  }

  var ROWS = [
    [0, "Receivable from Ridgeway Motors", "$56 million in one year"],
    [0, "Spot rate today", "$1.12/€"],
    [0, "House bank forward, one year", "$1.1420/€"],
    [1, "House bank forward guarantees", "€49.04 million"],
    [1, "EUR/USD futures (Eurex)", "€100,000 per contract"],
    [2, "Initial margin", "$2,400 per contract"],
    [2, "Futures prices, days 0 to 3", "1.1420, 1.1380, 1.1300, 1.1450"],
    [3, "Dollar interest rate, one year", "4.0%"],
    [3, "Euro interest rate, one year", "2.0%"],
    [4, "Nordbank forward, one year", "$1.1350/€"],
    [OPT, "Bid to a US bus maker", "$28 million, decided in one year"],
    [OPT, "Option to sell $28 million", "strike $1.14/€, premium €0.015 per $"]
  ];
  function desk(cur) {
    var h = '<table class="file"><caption>Treasury desk</caption>';
    ROWS.forEach(function (r) { if (r[0] <= cur) h += '<tr><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; });
    return h + '</table>';
  }
  var eur = function (v) { return (v < 0 ? "−" : "") + "€" + Math.abs(v).toFixed(2) + "m"; };
  function readout(stage, opt) {
    var ro = document.getElementById("ro"); if (!ro) return;
    if (opt) {
      ro.innerHTML = '<span>Spot rate</span><b>$' + s1.toFixed(2) + '/€</b><span>No hedge</span><b>' + eur(28 / s1) + '</b>' +
        '<span>Short forward</span><b>' + eur(28 / F) + '</b><span>Option, net</span><b>' + eur(Math.max(28 / s1, 28 / K) - PREM) + '</b>';
      return;
    }
    var un = 56 / s1, fw = 56 / F;
    ro.innerHTML = '<span>Spot rate</span><b>$' + s1.toFixed(2) + '/€</b><span>No hedge</span><b>' + eur(un) + '</b>' +
      (stage >= 1 ? '<span>Forward</span><b>' + eur(fw) + '</b><span>Gain on forward</span><b>' + eur(fw - un) + '</b>' : '');
  }
  window.CaseHooks = {
    render: function (el, stage, cur) {
      var opt = cur === OPT;
      var cfg = opt ? optCfg() : mainCfg(stage);
      function draw() {
        var h = '<h2>' + (opt ? "The $28 million bid: no hedge, forward or option?" : "What the $56 million are worth in euros") + '</h2><div id="mapbox">' + chart(cfg) + '</div>';
        if (cfg.slider) h += '<div class="sl"><label for="mixer">Move the dollar: spot rate in one year</label><input type="range" id="mixer" min="0.95" max="1.35" step="0.01" value="' + s1 + '"><div class="ro" id="ro"></div></div>';
        else h += '<p class="locked">The map fills in as you solve the tasks.</p>';
        el.innerHTML = h + desk(cur);
        var sl = document.getElementById("mixer");
        if (sl) sl.oninput = function () { s1 = +sl.value; document.getElementById("mapbox").innerHTML = chart(cfg); readout(stage, opt); };
        readout(stage, opt);
      }
      draw();
    }
  };
})();
