/* Short, structure-aware loading skeleton shared by every page. */
(function () {
  "use strict";

  var body = document.body;
  if (!body || document.getElementById("sitePageLoader")) return;

  var pageType = "inner";
  if (body.classList.contains("tour-detail-page")) pageType = "detail";
  else if (body.classList.contains("zanzibar-tour-listing")) pageType = "listing";
  else if (body.classList.contains("transfer-page")) pageType = "transfer";
  else if (body.querySelector(".about-page")) pageType = "about";
  else if (body.classList.contains("faq-luxury")) pageType = "faq";
  else if (body.classList.contains("contact-page")) pageType = "contact";
  else if (body.querySelector(".safari-page")) pageType = "safari";
  else if (body.classList.contains("uk-home")) pageType = "home";

  function card() {
    return '<div class="spl-card"><i></i><b></b><span></span><span></span><em></em></div>';
  }

  function pageSkeleton(type) {
    if (type === "home") {
      return '<div class="spl-home-hero"><div class="spl-copy"><i></i><b></b><b></b><span></span><span></span><em></em></div><div class="spl-visual"></div></div><div class="spl-section"><b></b><div class="spl-cards">' + card() + card() + card() + '</div></div>';
    }
    if (type === "detail") {
      return '<div class="spl-detail-hero"><i></i><b></b><b></b><span></span><em></em></div><div class="spl-detail-grid"><div class="spl-gallery"><i></i><i></i><i></i></div><div class="spl-booking"><b></b><span></span><span></span><span></span><em></em></div></div>';
    }
    if (type === "listing" || type === "safari") {
      return '<div class="spl-list-hero"><i></i><b></b><span></span><em></em></div><div class="spl-section"><div class="spl-tabs"><i></i><i></i><i></i><i></i></div><div class="spl-cards">' + card() + card() + card() + '</div></div>';
    }
    if (type === "transfer") {
      return '<div class="spl-inner-hero"><i></i><b></b><span></span><em></em></div><div class="spl-section"><div class="spl-table"><b></b><span></span><span></span><span></span><span></span></div></div>';
    }
    if (type === "faq") {
      return '<div class="spl-inner-hero"><i></i><b></b><span></span></div><div class="spl-faq">' + '<span></span>'.repeat(6) + '</div>';
    }
    if (type === "about") {
      return '<div class="spl-inner-hero"><i></i><b></b><span></span><em></em></div><div class="spl-detail-grid"><div class="spl-visual"></div><div class="spl-copy"><b></b><b></b><span></span><span></span><span></span></div></div>';
    }
    if (type === "contact") {
      return '<div class="spl-inner-hero"><i></i><b></b><span></span></div><div class="spl-contact"><div class="spl-copy"><b></b><span></span><span></span><span></span></div><div class="spl-booking"><b></b><span></span><span></span><span></span><em></em></div></div>';
    }
    return '<div class="spl-inner-hero"><i></i><b></b><span></span><em></em></div><div class="spl-section"><div class="spl-cards">' + card() + card() + card() + '</div></div>';
  }

  var loader = document.createElement("div");
  loader.id = "sitePageLoader";
  loader.className = "site-page-loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", "Loading page content");
  loader.innerHTML = '<span class="spl-sr-only">Loading page content</span><div class="spl-shell" aria-hidden="true"><header class="spl-header"><i></i><span></span><span></span><span></span><b></b></header><main class="spl-main spl-main--' + pageType + '">' + pageSkeleton(pageType) + '</main></div>';
  body.appendChild(loader);

  var startedAt = Date.now();
  var hidden = false;

  function hideLoader() {
    if (hidden) return;
    hidden = true;
    var delay = Math.max(0, 420 - (Date.now() - startedAt));
    window.setTimeout(function () {
      loader.classList.add("is-hidden");
      window.setTimeout(function () {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 350);
    }, delay);
  }

  window.addEventListener("load", hideLoader, { once: true });
  window.setTimeout(hideLoader, 6000);
  if (document.readyState === "complete") hideLoader();
})();
