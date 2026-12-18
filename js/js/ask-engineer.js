// "Ask our engineer now" block for the MKsync site.
// It sends visitors to the MKsync Support bot on WhatsApp with a prefilled message
// that names the page they came from. Loaded from js/main.js and js/main-ar.js.
(function () {
  var isAr = /^\/ar(\/|$)/.test(window.location.pathname);
  var copy = isAr ? {
    label: "اسأل مهندسنا دلوقتي",
    services: "https://wa.me/201505992372?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D9%85%D9%86+%D8%B5%D9%81%D8%AD%D8%A9+%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA",
    news: "https://wa.me/201505992372?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D9%85%D9%86+%D8%B5%D9%81%D8%AD%D8%A9+%D8%A7%D9%84%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1",
    blog: "https://wa.me/201505992372?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D9%85%D9%86+%D9%85%D9%82%D8%A7%D9%84+%D9%81%D9%8A+%D8%A7%D9%84%D9%85%D8%AF%D9%88%D9%86%D8%A9",
    indexTitle: "مش لاقي الخدمة اللي محتاجها؟",
    indexText: "اسأل مهندسنا دلوقتي وقولنا شركتك محتاجة إيه.",
    blogQuestion: "عندك سؤال عن اللي قرأته؟"
  } : {
    label: "Ask our engineer now",
    services: "https://wa.me/201505992372?text=Question+from+the+services+page",
    news: "https://wa.me/201505992372?text=Question+from+the+news+page",
    blog: "https://wa.me/201505992372?text=Question+from+the+blog",
    indexTitle: "Not sure which service you need?",
    indexText: "Ask our engineer now and tell us what your company needs.",
    blogQuestion: "Questions about what you just read?"
  };
  var path = window.location.pathname.toLowerCase().replace(/\/+$/, "").replace(/\.html$/, "").replace(/^\/ar(?=\/|$)/, "");
  var kind = (path === "/service" || path.indexOf("/service/") === 0) ? "services" :
    path === "/news" ? "news" : /^\/blog\/./.test(path) ? "blog" : "";
  if (!kind) return;

  function btn(classes) {
    var a = document.createElement("a");
    a.href = copy[kind];
    a.target = "_blank";
    a.rel = "noopener";
    a.className = classes;
    a.setAttribute("data-mks-bot-source", kind);
    var i = document.createElement("i");
    i.className = "fas fa-robot me-2";
    a.appendChild(i);
    a.appendChild(document.createTextNode(copy.label));
    return a;
  }

  function addServiceCta() {
    var holder = document.querySelector(".container-fluid.bg-primary .container.text-center");
    if (!holder) return false;
    var wrap = document.createElement("div");
    wrap.className = "mt-3";
    wrap.appendChild(btn("btn btn-dark rounded-pill px-4 py-2"));
    holder.appendChild(wrap);
    return true;
  }

  function addServiceIndex() {
    var footer = document.querySelector(".footer");
    if (!footer) return false;
    var band = document.createElement("div");
    band.className = "container-fluid py-5 bg-primary";
    var inner = document.createElement("div");
    inner.className = "container text-center";
    var h = document.createElement("h2");
    h.className = "text-white mb-3";
    h.textContent = copy.indexTitle;
    var p = document.createElement("p");
    p.className = "text-white mb-4";
    p.textContent = copy.indexText;
    inner.appendChild(h);
    inner.appendChild(p);
    inner.appendChild(btn("btn btn-dark rounded-pill px-4 py-2"));
    band.appendChild(inner);
    footer.parentNode.insertBefore(band, footer);
    return true;
  }

  function addNews() {
    var items = document.querySelectorAll("article.news-card");
    for (var i = 0; i < items.length; i++) {
      if (items[i].querySelector("[data-mks-bot-source]")) continue;
      var p = document.createElement("p");
      p.className = "mt-4 mb-0";
      p.appendChild(btn("btn btn-primary rounded-pill px-4 py-2"));
      items[i].appendChild(p);
    }
    return items.length > 0;
  }

  function addBlog() {
    var bodies = document.querySelectorAll(".article-body");
    if (!bodies.length) return false;
    var last = bodies[bodies.length - 1];
    var holder = last.querySelector("article, .mx-auto") || last;
    if (holder.querySelector("[data-mks-bot-source]")) return true;
    var wrap = document.createElement("div");
    wrap.className = "mt-4 pt-3 border-top";
    var p = document.createElement("p");
    p.className = "mb-2";
    p.textContent = copy.blogQuestion;
    wrap.appendChild(p);
    wrap.appendChild(btn("btn btn-primary rounded-pill px-4 py-2"));
    holder.appendChild(wrap);
    return true;
  }

  function run() {
    var ok;
    if (kind === "news") ok = addNews();
    else if (kind === "blog") ok = addBlog();
    else ok = path === "/service" ? addServiceIndex() : addServiceCta();
    if (!ok && kind === "services") addServiceIndex();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
// End of the ask-our-engineer block.
