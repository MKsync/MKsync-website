
// Load the "ask our engineer" block, kept in its own file so it can be updated alone.
(function () {
  var s = document.createElement("script");
  s.src = "/js/ask-engineer.js";
  s.async = true;
  (document.head || document.documentElement).appendChild(s);
})();
// Lead-source labels for the company's human WhatsApp number; analytics-free.
(function () {
  var urls = {"site": "https://wa.me/201037773039?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D9%85%D9%86+%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9", "ramadan": "https://wa.me/201037773039?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D8%B9%D9%86+%D8%AF%D8%B9%D9%85+IT+%D9%81%D9%8A+%D8%A7%D9%84%D8%B9%D8%A7%D8%B4%D8%B1+%D9%85%D9%86+%D8%B1%D9%85%D8%B6%D8%A7%D9%86", "cairo": "https://wa.me/201037773039?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D8%B9%D9%86+%D8%AF%D8%B9%D9%85+IT+%D9%81%D9%8A+%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9", "news": "https://wa.me/201037773039?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D9%85%D9%86+%D8%B5%D9%81%D8%AD%D8%A9+%D8%A7%D9%84%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1"};
  var path = window.location.pathname.toLowerCase().replace(/\/+$/, "").replace(/\.html$/, "").replace(/^\/ar(?=\/|$)/, "");
  var source = path === "/service/it-support-10th-of-ramadan" ? "ramadan" :
    path === "/service/it-support-cairo" ? "cairo" : path === "/news" ? "news" : "site";
  function applyWhatsAppSourceLabels() {
    document.querySelectorAll('a[href^="https://wa.me/201037773039"]').forEach(function (a) {
    var href = new URL(a.href);
    // Keep other recipients and functional hand-offs (readiness results) intact.
    if (href.hostname !== "wa.me" || href.pathname.replace(/\/$/, "") !== "/201037773039" || a.id === "rdx-team") return;
    var label = source === "site" && a.closest("#tech-news") ? "news" : source;
    a.setAttribute("href", urls[label]);
      a.setAttribute("data-mks-wa-source", label);
    });
  }
  // Some templates declare their floating WhatsApp button after this script.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyWhatsAppSourceLabels, {once: true});
  } else {
    applyWhatsAppSourceLabels();
  }
})();

(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();
    
    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Team carousel
    $(".team-carousel").owlCarousel({
        rtl: true,
        autoplay: true,
        smartSpeed: 1000,
        center: false,
        dots: false,
        loop: true,
        margin: 50,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });


    // Testimonial carousel

    $(".testimonial-carousel").owlCarousel({
        rtl: true,
        autoplay: true,
        smartSpeed: 1500,
        center: true,
        dots: true,
        loop: true,
        margin: 0,
        nav : true,
        navText: false,
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });


     // Fact Counter

     $(document).ready(function(){
        $('.counter-value').each(function(){
            $(this).prop('Counter',0).animate({
                Counter: $(this).text()
            },{
                duration: 2000,
                easing: 'easeInQuad',
                step: function (now){
                    $(this).text(Math.ceil(now));
                }
            });
        });
    });



})(jQuery);

// Add the IT Readiness Index link to the main menu on pages that do not list it in their HTML
(function () {
    var nav = document.querySelector("#navbarCollapse .navbar-nav");
    if (!nav || nav.querySelector('a[href="/ar/it-readiness"]')) return;
    var a = document.createElement("a");
    a.href = "/ar/it-readiness"; a.className = "nav-item nav-link"; a.textContent = "تقييم";
    nav.appendChild(a);
})();


// Keep the main menu on one line (IT Assessment link) on common desktop widths.
(function () {
  var s = document.createElement("style");
  s.textContent = ".navbar .nav-link{white-space:nowrap}@media (min-width:992px) and (max-width:1399px){.navbar .nav-link{padding-left:5px!important;padding-right:5px!important}}";
  document.head.appendChild(s);
})();

// Header: slightly smaller menu text and a shorter menu bar (top info bar unchanged).
(function () {
  var s = document.createElement("style");
  s.textContent = ".navbar .nav-link{font-size:16px!important;padding-top:8px!important;padding-bottom:8px!important}.navbar .navbar-brand img{height:42px!important;width:auto}.navbar .navbar-brand{padding-top:4px;padding-bottom:4px}";
  document.head.appendChild(s);
})();

// Menu: spread the items evenly across the space between the logo and the phone block (desktop only).
(function () {
  var s = document.createElement("style");
  s.textContent = "@media (min-width:992px){.navbar .navbar-collapse>.navbar-nav{width:100%;justify-content:space-evenly;margin-left:0!important;margin-right:0!important}.navbar .nav-link{padding-left:8px!important;padding-right:8px!important}}";
  document.head.appendChild(s);
})();

// Top bar: location icon next to the social icons, linking to the company location on Google Maps.
(function () {
  var box = document.querySelector(".top-link");
  if (!box || box.querySelector(".mk-loc")) return;
  var a = document.createElement("a");
  a.className = "mk-loc bg-light nav-fill btn btn-sm-square rounded-circle me-2";
  a.href = "https://www.google.com/maps/search/?api=1&query=15th+of+May+City+Cairo+Egypt";
  a.target = "_blank";
  a.rel = "noopener";
  a.title = "Location";
  a.setAttribute("aria-label", "MKsync location on Google Maps");
  a.innerHTML = '<i class="fas fa-map-marker-alt text-primary"></i>';
  box.appendChild(a);
})();

// Top bar: the template had the Facebook icon twice (same link). Keep only the first.
(function () {
  var box = document.querySelector(".top-link");
  if (!box) return;
  var fb = box.querySelectorAll('a[href*="facebook.com/MKsync.Solutions"]');
  for (var i = 1; i < fb.length; i++) fb[i].remove();
})();

// Location links: point every old city-level Google Maps link to the exact office page.
(function () {
  var url = "https://www.google.com/maps/place/MKsync+Solutions/@29.817601,31.3698449,17z/data=!3m1!4b1!4m6!3m5!1s0x145833001816a3d5:0x7c7fc4cea7f1b3d0!8m2!3d29.817601!4d31.3724198!16s%2Fg%2F11zd0yfpv1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";
  var links = document.querySelectorAll('a[href*="google.com/maps/search"]');
  for (var i = 0; i < links.length; i++) links[i].href = url;
})();

// Header services dropdown (IT outsourcing first, then networks).
(function () {
  function init() {
    var links = document.querySelectorAll('a.nav-link[href="/ar/service"], a.nav-item[href="/ar/service"]');
    if (!links.length) return;
    var st = document.createElement('style');
    st.textContent = "\n.mk-caret{font-size:9px;opacity:.75;margin-left:5px}\n.mk-dd-menu{position:fixed;min-width:262px;max-width:92vw;background:#0d0d0d;border:1px solid #FFD42A;border-radius:10px;padding:8px 0;display:none;z-index:2147483000;box-shadow:0 12px 28px rgba(0,0,0,.5)}\n.mk-dd-menu a{display:block;padding:9px 18px;color:#fff;text-decoration:none;font-size:15px;line-height:1.35;white-space:nowrap}\n.mk-dd-menu a:hover,.mk-dd-menu a:focus{background:#FFD42A;color:#000}\n.mk-dd-menu a.mk-first{font-weight:700}\n";
    document.head.appendChild(st);
    var items = [["/ar/service/it-outsourcing", "تعهيد وصيانة IT"], ["/ar/service/network-infrastructure", "البنية التحتية للشبكات"], ["/ar/service/microsoft-365", "Microsoft 365"], ["/ar/service/cybersecurity", "الأمن السيبراني"], ["/ar/service/cctv-intercom", "كاميرات وانتركم"], ["/ar/service/public-address", "نداء عام وصوتيات"]];
    for (var i = 0; i < links.length; i++) {
      (function (nav) {
        if (nav.getAttribute('data-mk-dd')) return;
        nav.setAttribute('data-mk-dd', '1');
        nav.insertAdjacentHTML('beforeend', '<span class="mk-caret">\u25BC</span>');
        var menu = document.createElement('div');
        menu.className = 'mk-dd-menu';
        if (String(nav.getAttribute('href')).indexOf('/ar/') === 0) menu.setAttribute('dir', 'rtl');
        for (var j = 0; j < items.length; j++) {
          var a = document.createElement('a');
          a.href = items[j][0];
          a.textContent = items[j][1];
          if (j === 0) a.className = 'mk-first';
          menu.appendChild(a);
        }
        document.body.appendChild(menu);
        var t = null;
        function place() {
          var r = nav.getBoundingClientRect();
          var w = menu.offsetWidth || 262;
          var left = Math.min(r.left, window.innerWidth - w - 12);
          menu.style.left = Math.max(8, Math.round(left)) + 'px';
          menu.style.top = Math.round(r.bottom + 6) + 'px';
        }
        function open() { if (t) { clearTimeout(t); t = null; } place(); menu.style.display = 'block'; }
        function close() { menu.style.display = 'none'; }
        function later() { if (t) clearTimeout(t); t = setTimeout(close, 180); }
        nav.addEventListener('mouseenter', open);
        nav.addEventListener('mouseleave', later);
        menu.addEventListener('mouseenter', open);
        menu.addEventListener('mouseleave', later);
        nav.addEventListener('focus', open);
        document.addEventListener('click', function (e) {
          if (e.target !== nav && !nav.contains(e.target) && !menu.contains(e.target)) close();
        });
        window.addEventListener('scroll', close, { passive: true });
        window.addEventListener('resize', close);
      })(links[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
