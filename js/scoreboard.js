(function () {
  var AR = document.documentElement.lang === "ar";
  var SECT = AR ? ["مستشفى / عيادات", "مصنع / إنتاج", "مكتب إداري / خدمات", "مدرسة / تعليم", "تجارة / توزيع", "عقارات / مقاولات", "فندق / مطعم", "أخرى"]
                : ["Hospital / clinics", "Factory / manufacturing", "Office / services", "School / education", "Trading / distribution", "Real estate / contracting", "Hotel / restaurant", "Other"];
  var T = AR ? { soon: "قريبًا", need: "محتاجين ", more: " نتايج كمان في القطاع ده عشان نعرض المتوسط", n: " نتيجة", all: "كل القطاعات", month: "الشهر", err: "تعذر تحميل البيانات دلوقتي. حاول بعد شوية.", empty: "لسه مفيش نتايج كافية. هيظهر المتوسط أول ما كل قطاع يوصل لـ ", of: "من 100", load: "جاري التحميل..." }
                : { soon: "Coming soon", need: "Needs ", more: " more results in this sector before we show an average", n: " results", all: "All sectors", month: "Month", err: "Could not load the data right now. Please try again shortly.", empty: "Not enough results yet. A sector average appears once it has ", of: "out of 100", load: "Loading..." };
  var root = document.getElementById("sb");
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmtMonth(m) { try { var p = m.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, 1)).toLocaleDateString(AR ? "ar-EG" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }); } catch (e) { return m; } }
  function num(n) { return AR ? Number(n).toLocaleString("ar-EG") : String(n); }
  function render(d) {
    var h = '<div class="sb-top"><div><div class="sb-lbl">' + T.month + '</div><select id="sb-month">';
    var ms = d.months.slice(); if (ms.indexOf(d.month) < 0) ms.unshift(d.month);
    ms.forEach(function (m) { h += '<option value="' + m + '"' + (m === d.month ? " selected" : "") + ">" + esc(fmtMonth(m)) + "</option>"; });
    h += '</select></div><div class="sb-all"><div class="sb-lbl">' + T.all + '</div>' +
      (d.overall != null ? '<div class="sb-big">' + num(d.overall) + "<small> / 100</small></div>" : '<div class="sb-soon">' + T.soon + "</div>") +
      '<div class="sb-n">' + num(d.total) + T.n + "</div></div></div>";
    if (d.overall == null && d.sectors.every(function (s) { return s.avg == null; })) h += '<p class="sb-empty">' + T.empty + num(d.minN) + T.n + ".</p>";
    h += '<div class="sb-list">';
    d.sectors.forEach(function (s) {
      var cls = s.avg == null ? "" : s.avg >= 70 ? "ok" : s.avg >= 40 ? "mid" : "bad";
      h += '<div class="sb-row"><div class="sb-name">' + esc(SECT[s.i]) + '<span class="sb-n">' + num(s.n) + T.n + "</span></div>";
      if (s.avg != null) h += '<div class="sb-bar"><div class="sb-fill ' + cls + '" style="width:' + s.avg + '%"></div></div><div class="sb-val">' + num(s.avg) + "</div>";
      else h += '<div class="sb-soon-row"><b>' + T.soon + "</b> · " + T.need + num(d.minN - s.n) + T.more + "</div>";
      h += "</div>";
    });
    root.innerHTML = h + "</div>";
    document.getElementById("sb-month").onchange = function () { load(this.value); };
  }
  function load(m) {
    root.innerHTML = '<p class="sb-empty">' + T.load + "</p>";
    fetch("/api/scoreboard" + (m ? "?month=" + encodeURIComponent(m) : "")).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(render)
      .catch(function () { root.innerHTML = '<p class="sb-empty">' + T.err + "</p>"; });
  }
  load();
})();
