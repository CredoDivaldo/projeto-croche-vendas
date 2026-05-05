/* =====================================================
   [NOME DO CURSO] — interações + tracking + A/B
   ===================================================== */
(function () {
  "use strict";

  // ---------- Ano no footer ----------
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Accordion de módulos ----------
  document.querySelectorAll(".module-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.closest(".module");
      var open = li.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var body = li.querySelector(".module-body");
      if (body) body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    });
  });

  // ---------- Carrossel mobile de depoimentos ----------
  var track = document.querySelector(".testi-track");
  var dots = document.querySelectorAll(".testi-dots span");
  if (track && dots.length) {
    if (window.matchMedia("(max-width: 719px)").matches) {
      track.style.display = "flex";
      track.style.overflowX = "auto";
      track.style.scrollSnapType = "x mandatory";
      track.style.gap = "14px";
      track.querySelectorAll(".testi").forEach(function (t) {
        t.style.minWidth = "85%";
        t.style.scrollSnapAlign = "start";
      });
      document.querySelector(".testi-dots").style.display = "flex";
      track.addEventListener("scroll", function () {
        var i = Math.round(track.scrollLeft / track.clientWidth * 0.85);
        dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
      });
      dots[0].classList.add("is-active");
    }
  }

  // ---------- Tracking de CTAs (Meta Pixel + GA4 + console) ----------
  function track(eventName, payload) {
    payload = payload || {};
    try { if (window.fbq) window.fbq("track", eventName, payload); } catch (e) {}
    try { if (window.gtag) window.gtag("event", eventName, payload); } catch (e) {}
    if (window.console && console.debug) console.debug("[track]", eventName, payload);
  }

  document.querySelectorAll("[data-cta-id]").forEach(function (el) {
    el.addEventListener("click", function () {
      var id = el.getAttribute("data-cta-id");
      track("Lead", { cta_id: id, location: location.pathname, variant: document.body.dataset.variant });
      track("InitiateCheckout", { cta_id: id });
    });
  });

  // ---------- A/B test (preço acima da dobra vs. depois) ----------
  // Variante A: preço sempre visível.
  // Variante B: preço só aparece após scroll de 60% ou após clique em qualquer CTA.
  var KEY = "croche_ab_variant";
  var v = localStorage.getItem(KEY);
  if (!v) {
    v = Math.random() < 0.5 ? "A" : "B";
    localStorage.setItem(KEY, v);
  }
  document.body.dataset.variant = v;
  track("ABAssign", { variant: v });

  if (v === "B") {
    var price = document.querySelector(".price-block");
    if (price) price.style.display = "none";

    var revealed = false;
    function revealPrice() {
      if (revealed || !price) return;
      revealed = true;
      price.style.display = "";
      price.style.animation = "fadeIn .4s ease";
      track("PriceRevealed", { variant: "B" });
    }
    window.addEventListener("scroll", function () {
      var p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (p > 0.6) revealPrice();
    }, { passive: true });
    document.querySelectorAll("[data-cta-id]").forEach(function (el) {
      el.addEventListener("click", revealPrice);
    });
  }

  // ---------- Scroll suave para âncoras ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length > 1) {
        var el = document.querySelector(id);
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
      }
    });
  });

  // ---------- View tracking (50% da página) ----------
  var fired = false;
  window.addEventListener("scroll", function () {
    if (fired) return;
    var p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    if (p > 0.5) { fired = true; track("ViewContent", { depth: "50%" }); }
  }, { passive: true });

})();
