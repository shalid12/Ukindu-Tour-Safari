/* Reusable Luxury Tour Detail Gallery Lightbox */
(function () {
  "use strict";

  // Open the existing Formcrafts booking form in a dialog on tour detail pages.
  var bookingDialog;
  var bookingTrigger;
  var bookingFormLoaded = false;

  function createBookingDialog() {
    if (bookingDialog) return bookingDialog;

    bookingDialog = document.createElement("section");
    bookingDialog.className = "td-booking-modal";
    bookingDialog.setAttribute("aria-hidden", "true");
    bookingDialog.setAttribute("role", "dialog");
    bookingDialog.setAttribute("aria-modal", "true");
    bookingDialog.setAttribute("aria-labelledby", "tdBookingTitle");
    bookingDialog.innerHTML =
      '<button class="td-booking-modal__backdrop" type="button" data-booking-close aria-label="Close booking form"></button>' +
      '<div class="td-booking-modal__panel" role="document">' +
        '<button class="td-booking-modal__close" type="button" data-booking-close aria-label="Close booking form">&times;</button>' +
        '<div class="td-booking-modal__heading"><span>Plan your trip</span><h2 id="tdBookingTitle">Book your tour or safari</h2><p>Send us your details and our local team will confirm availability.</p></div>' +
        '<div class="td-booking-modal__form" data-fc-key="280e7af0"></div>' +
      '</div>';
    document.body.appendChild(bookingDialog);

    bookingDialog.querySelectorAll("[data-booking-close]").forEach(function (button) {
      button.addEventListener("click", closeBookingDialog);
    });
    return bookingDialog;
  }

  function openBookingDialog(trigger) {
    var dialog = createBookingDialog();
    bookingTrigger = trigger;
    dialog.classList.add("is-open");
    dialog.setAttribute("aria-hidden", "false");
    document.body.classList.add("td-booking-modal-open");
    dialog.querySelector(".td-booking-modal__close").focus();

    if (!bookingFormLoaded) {
      bookingFormLoaded = true;
      var script = document.createElement("script");
      script.src = "https://app.formcrafts.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }

  function closeBookingDialog() {
    if (!bookingDialog) return;
    bookingDialog.classList.remove("is-open");
    bookingDialog.setAttribute("aria-hidden", "true");
    document.body.classList.remove("td-booking-modal-open");
    if (bookingTrigger) bookingTrigger.focus();
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href*="app.formcrafts.com/ukindutour_booking_form"]');
    if (!link) return;
    event.preventDefault();
    openBookingDialog(link);
  });

  document.addEventListener("keydown", function (event) {
    if (!bookingDialog || !bookingDialog.classList.contains("is-open")) return;
    if (event.key === "Escape") closeBookingDialog();
    if (event.key === "Tab") {
      var focusables = bookingDialog.querySelectorAll('button:not([disabled]), iframe, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  var modal = document.getElementById("tdLightbox");
  var lbImg = document.getElementById("tdLbImage");
  var lbCap = document.getElementById("tdLbCaption");
  var lbPrev = document.getElementById("tdLbPrev");
  var lbNext = document.getElementById("tdLbNext");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-td-photo]"));
  var current = 0;

  if (!modal || !triggers.length) return;

  function show(idx) {
    current = (idx + triggers.length) % triggers.length;
    var el = triggers[current];
    lbImg.src = el.getAttribute("data-td-photo");
    lbImg.alt = "Tour photo";
    if (lbCap) {
      lbCap.textContent = "";
      lbCap.style.display = "none";
    }
  }

  var isScrollLocked = false;
  var lockedScrollY = 0;

  function lockPageScroll() {
    if (isScrollLocked) return;
    isScrollLocked = true;
    lockedScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.top = -lockedScrollY + "px";
    document.body.style.touchAction = "none";
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = scrollbarGap + "px";
    }
  }

  function unlockPageScroll() {
    if (!isScrollLocked) return;
    isScrollLocked = false;
    var prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    document.documentElement.style.overflow = "";
    document.documentElement.style.overscrollBehavior = "";
    document.body.style.overflow = "";
    document.body.style.position = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    document.body.style.top = "";
    document.body.style.touchAction = "";
    document.body.style.paddingRight = "";
    window.scrollTo(0, lockedScrollY);
    document.documentElement.style.scrollBehavior = prevBehavior;
  }

  function open(idx) {
    show(idx);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("td-lightbox-open");
    lockPageScroll();
  }

  function close() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("td-lightbox-open");
    unlockPageScroll();
  }

  modal.addEventListener("wheel", function (e) { e.preventDefault(); }, { passive: false });
  modal.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });

  triggers.forEach(function (btn, i) {
    btn.addEventListener("click", function () { open(i); });
  });

  document.querySelectorAll("[data-td-open-gallery]").forEach(function (btn) {
    btn.addEventListener("click", function () { open(0); });
  });

  if (lbPrev) lbPrev.addEventListener("click", function () { show(current - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { show(current + 1); });

  modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (e) {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();
