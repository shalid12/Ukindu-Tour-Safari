/* Shared luxury header, mobile drawer & back-to-top interactions for all pages */
(function () {
  "use strict";

  var pageLoaderScript = document.createElement("script");
  pageLoaderScript.src = "assets/js/page-loader.js";
  pageLoaderScript.async = true;
  document.head.appendChild(pageLoaderScript);

  var header = document.querySelector(".site-header");
  var body = document.body;
  var drawer = document.getElementById("drawer");
  var openButtons = document.querySelectorAll("[data-drawer-open]");

  function normalizedPath(path) {
    var normalized = decodeURIComponent(path || "/").toLowerCase().replace(/\/+$/, "").replace(/\.html$/, "");
    return !normalized || normalized === "/index" ? "/" : normalized;
  }

  var currentPath = normalizedPath(window.location.pathname);
  document.querySelectorAll(".main-nav a, .drawer a").forEach(function (link) {
    var target;
    try {
      target = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }
    if (target.origin !== window.location.origin || normalizedPath(target.pathname) !== currentPath) return;

    link.setAttribute("aria-current", "page");
    link.classList.add("is-current-page");
    var parentItem = link.closest("li");
    if (parentItem && parentItem.querySelector(":scope > .sub, :scope > .dropdown")) {
      parentItem.classList.add("has-current");
      var toggle = parentItem.querySelector(":scope > .sub-toggle, :scope > .nav-toggle");
      if (toggle) {
        toggle.setAttribute("aria-current", "location");
        toggle.classList.add("has-current-page");
      }
      if (link.closest(".drawer")) {
        parentItem.classList.add("is-open");
        if (toggle) toggle.setAttribute("aria-expanded", "true");
      }
    }
  });

  /* Inject Back-To-Top button if not already present */
  var backToTop = document.getElementById("backToTop");
  if (!backToTop) {
    backToTop = document.createElement("button");
    backToTop.id = "backToTop";
    backToTop.type = "button";
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
    document.body.appendChild(backToTop);
  }
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function updateHeader() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 400);
  }

  function closeDrawer() {
    body.classList.remove("drawer-open");
    if (drawer) drawer.setAttribute("aria-hidden", "true");
    openButtons.forEach(function (button) {
      button.setAttribute("aria-expanded", "false");
    });
  }

  function openDrawer() {
    body.classList.add("drawer-open");
    if (drawer) {
      drawer.setAttribute("aria-hidden", "false");
      var firstControl = drawer.querySelector("button, a");
      if (firstControl) firstControl.focus();
    }
    openButtons.forEach(function (button) {
      button.setAttribute("aria-expanded", "true");
    });
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  document.querySelectorAll(".main-nav .nav-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.parentElement;
      var isOpen = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", function (event) {
    document.querySelectorAll(".main-nav li.is-open").forEach(function (item) {
      if (!item.contains(event.target)) {
        item.classList.remove("is-open");
        var button = item.querySelector(".nav-toggle");
        if (button) button.setAttribute("aria-expanded", "false");
      }
    });
  });

  openButtons.forEach(function (button) {
    button.addEventListener("click", openDrawer);
  });
  document.querySelectorAll("[data-drawer-close]").forEach(function (element) {
    element.addEventListener("click", closeDrawer);
  });
  document.querySelectorAll(".drawer a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });
  document.querySelectorAll(".drawer .sub-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      var isOpen = button.parentElement.classList.toggle("is-open");
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeDrawer();
  });
})();
