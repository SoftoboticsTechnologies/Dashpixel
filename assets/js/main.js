/* DASHPixels — page behaviour: contact details, download links, reveal, FAQ search, contact form */
(function () {
  "use strict";

  var cfg = window.DASHPIXELS_CONFIG || {};
  var downloads = cfg.downloads || {};
  var TBC = "To be confirmed";

  function digits(v) { return String(v || "").replace(/[^\d+]/g, ""); }

  /* Driver Updater Pro flow: the only values accepted from ?plan= and ?os= */
  var PLAN_NAMES = { "1-year": "1-Year Subscription", "2-years": "2-Years Subscription", "5-years": "5-Years Subscription" };
  var OS_NAMES = { "windows-11": "Windows 11", "windows-10": "Windows 10", "windows-8": "Windows 8", "windows-7": "Windows 7" };
  function pick(map, value) { return Object.prototype.hasOwnProperty.call(map, value) ? value : ""; }

  /* ---------- Contact details ----------
     <x data-contact="phone|email|address" data-empty="hide|tbc">
     Anchors get a tel:/mailto: href when the value exists.
     data-empty="hide" hides the closest [data-contact-wrap] (or the element) when empty. */
  function contactHref(key) {
    if (key === "phone" && cfg.phone) return "tel:" + (cfg.phoneHref || digits(cfg.phone));
    if (key === "email" && cfg.email) return "mailto:" + cfg.email;
    return null;
  }
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var key = el.getAttribute("data-contact");
    var value = cfg[key];
    var wrap = el.closest("[data-contact-wrap]") || el;
    if (value) {
      if (!el.hasAttribute("data-keep-text")) {
        var label = el.querySelector("[data-contact-label]") || el;
        label.textContent = value;
      }
      var href = contactHref(key);
      if (href && el.tagName === "A") el.setAttribute("href", href);
      el.classList.remove("is-tbc");
      wrap.hidden = false;
    } else if (el.getAttribute("data-empty") === "hide") {
      wrap.hidden = true;
    } else {
      var lbl = el.querySelector("[data-contact-label]") || el;
      lbl.textContent = TBC;
      el.classList.add("is-tbc");
      if (el.tagName === "A") el.removeAttribute("href");
    }
  });

  /* Text shown only while a contact value is missing */
  document.querySelectorAll("[data-contact-fallback]").forEach(function (el) {
    el.hidden = Boolean(cfg[el.getAttribute("data-contact-fallback")]);
  });

  /* Live chat (only shown when configured) */
  document.querySelectorAll("[data-chat]").forEach(function (el) {
    var wrap = el.closest("[data-contact-wrap]") || el;
    if (cfg.chatUrl) {
      el.setAttribute("href", cfg.chatUrl);
      wrap.hidden = false;
    } else {
      wrap.hidden = true;
    }
  });

  /* ---------- Download buttons ----------
     <a data-download="smartPcCleaner" href="contact-us.html?...">Request download</a>
     When a URL is configured the button links straight to the installer. */
  document.querySelectorAll("[data-download]").forEach(function (el) {
    var url = downloads[el.getAttribute("data-download")];
    if (!url) return;
    el.setAttribute("href", url);
    el.setAttribute("rel", "noopener");
    var label = el.querySelector("[data-download-label]");
    if (label) label.textContent = el.getAttribute("data-download-text") || "Download now";
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- FAQ search (support page) ---------- */
  var search = document.getElementById("faq-search");
  if (search) {
    var items = document.querySelectorAll("[data-faq-item]");
    var groups = document.querySelectorAll("[data-faq-group]");
    var empty = document.getElementById("faq-empty");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (item) {
        var match = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
        item.hidden = !match;
        if (match) shown++;
        if (q && match) item.open = item.open || q.length > 2;
      });
      groups.forEach(function (g) {
        g.hidden = !g.querySelector("[data-faq-item]:not([hidden])");
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  /* ---------- Driver Updater Pro subscription plans (driverupdaterpro-plans.html) ----------
     Purely informational: no prices are calculated and no payment is taken.
     Request Download continues to the contact form with ?plan= (and ?os= when it came from the download page). */
  var planForm = document.getElementById("plan-form");
  if (planForm) {
    var planParams = new URLSearchParams(window.location.search);
    var planOs = pick(OS_NAMES, planParams.get("os"));
    var osField = planForm.querySelector('input[name="os"]');
    if (planOs && osField) {
      osField.value = planOs;
      osField.disabled = false;
      var osLine = document.getElementById("plan-os-line");
      if (osLine) {
        osLine.querySelector("[data-plan-os]").textContent = OS_NAMES[planOs];
        osLine.hidden = false;
      }
    }
    var planRadios = planForm.querySelectorAll('input[name="plan"]');
    var planError = document.getElementById("plan-error");
    var planSummary = planForm.querySelector("[data-plan-summary]");
    var planTotal = planForm.querySelector("[data-plan-total]");
    var prePlan = pick(PLAN_NAMES, planParams.get("plan"));
    if (prePlan) {
      var preRadio = planForm.querySelector('input[name="plan"][value="' + prePlan + '"]');
      if (preRadio) preRadio.checked = true;
    }

    var syncPlans = function () {
      var current = planForm.querySelector('input[name="plan"]:checked');
      planRadios.forEach(function (r) {
        r.closest(".plan-card").classList.toggle("is-selected", r.checked);
      });
      if (current) {
        var price = current.closest(".plan-card").querySelector(".plan-price b");
        planSummary.textContent = "Driver Updater Pro — " + PLAN_NAMES[current.value] +
          (price ? " ($" + price.textContent + " / Month)" : "");
        planTotal.textContent = "To be confirmed";
        planError.hidden = true;
      } else {
        planSummary.textContent = "None selected";
        planTotal.textContent = "$0";
      }
    };
    planRadios.forEach(function (r) { r.addEventListener("change", syncPlans); });
    window.addEventListener("pageshow", syncPlans); // back/forward cache restores the checked radio
    syncPlans();

    planForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var chosen = planForm.querySelector('input[name="plan"]:checked');
      if (!chosen || !pick(PLAN_NAMES, chosen.value)) {
        planError.hidden = false;
        planRadios[0].focus();
        return;
      }
      window.location.href = "contact-us.html?product=driver-updater-pro&topic=download&plan=" +
        encodeURIComponent(chosen.value) + (planOs ? "&os=" + encodeURIComponent(planOs) : "") + "#contact-form";
    });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var product = params.get("product");
    var topic = params.get("topic");
    var plan = pick(PLAN_NAMES, params.get("plan"));
    var os = pick(OS_NAMES, params.get("os"));
    var productSel = form.querySelector("#cf-product");
    var subject = form.querySelector("#cf-subject");
    if (product && productSel && productSel.querySelector('option[value="' + product + '"]')) {
      productSel.value = product;
    }

    /* Subscription plan field: shown for Driver Updater Pro or when a plan arrives in the URL */
    var planSel = form.querySelector("#cf-plan");
    var planField = document.getElementById("cf-plan-field");
    var osInput = form.querySelector("#cf-os");
    if (planSel && planField) {
      if (plan) planSel.value = plan;
      var syncPlanField = function () {
        planField.hidden = !(productSel && productSel.value === "driver-updater-pro") && !planSel.value;
      };
      syncPlanField();
      if (productSel) productSel.addEventListener("change", syncPlanField);
    }
    if (osInput && os) osInput.value = os;

    if (subject) {
      var topicText = { download: "Download request", support: "Technical support", consultation: "Schedule a consultation", partnership: "Partnership enquiry" }[topic];
      if (topicText) {
        var productName = productSel && productSel.value ? productSel.options[productSel.selectedIndex].text : "";
        subject.value = topicText + (productName && topic === "download" ? " — " + productName : "") +
          (plan && topic === "download" ? " (" + PLAN_NAMES[plan] + ")" : "");
      }
    }

    /* Context message for a Driver Updater Pro download request */
    var context = document.getElementById("form-context");
    if (context && product === "driver-updater-pro" && topic === "download") {
      context.querySelector("[data-context-text]").textContent =
        "You're requesting a download for Driver Updater Pro. Please complete your contact details and our team can assist you.";
      if (plan) {
        context.querySelector("[data-context-plan-name]").textContent = PLAN_NAMES[plan] + (os ? " · " + OS_NAMES[os] : "");
        context.querySelector("[data-context-plan]").hidden = false;
      }
      context.hidden = false;
      // The notice sits above the form: re-align the #contact-form jump after it appears
      if (window.location.hash === "#contact-form") {
        requestAnimationFrame(function () { form.scrollIntoView({ block: "start" }); });
      }
    }

    var status = document.getElementById("form-status");
    var pending = document.getElementById("form-pending");
    if (pending) pending.hidden = Boolean(cfg.email);

    function showStatus(kind, html) {
      status.className = "notice form-status" + (kind ? " notice--" + kind : "");
      status.innerHTML = html;
      status.hidden = false;
      status.focus();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      if (!cfg.email) {
        showStatus("", "<strong>Your message has not been sent.</strong>&nbsp;Online form submission is not connected yet. Please try again later or reach us through another support channel.");
        return;
      }
      var lines = [
        "Name: " + data.get("name"),
        "Email: " + data.get("email"),
        "Phone: " + (data.get("phone") || "—"),
        "Product: " + (data.get("product") || "—")
      ];
      if (data.get("plan")) lines.push("Subscription plan: " + (PLAN_NAMES[data.get("plan")] || data.get("plan")));
      if (data.get("os")) lines.push("Windows version: " + (OS_NAMES[data.get("os")] || data.get("os")));
      lines = lines.concat([
        "",
        data.get("message")
      ]);
      var href = "mailto:" + encodeURIComponent(cfg.email).replace("%40", "@") +
        "?subject=" + encodeURIComponent("[Website] " + data.get("subject")) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      showStatus("info", "Your email app should now open with your message ready to send. Nothing is sent until you press send there. If it didn't open, email us at <a href=\"mailto:" + cfg.email + "\">" + cfg.email + "</a>.");
    });
  }
})();
