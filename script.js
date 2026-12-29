"use strict";
/*
  WhatsApp Lead Assistant (DEMO)
  Rule-based smart assistant — no AI API, no data leaves the page.
  It maps business type + problem to a solution outline, a ready
  WhatsApp message, and first-reply templates.
*/

var WHATSAPP_NUMBER = "923079783046";

var BUSINESSES = {
  salon:      { label: "Salon / Beauty",      noun: "salon",      customers: "clients booking hair, skin and beauty services" },
  clinic:     { label: "Clinic / Health",     noun: "clinic",     customers: "patients asking about appointments and services" },
  gym:        { label: "Gym / Fitness",       noun: "gym",        customers: "members asking about plans, trials and timings" },
  restaurant: { label: "Restaurant / Food",   noun: "restaurant", customers: "customers asking about menu, orders and bookings" },
  agency:     { label: "Agency / Services",   noun: "agency",     customers: "clients asking about services, quotes and timelines" },
  shop:       { label: "Shop / Store",        noun: "shop",       customers: "customers asking about products, prices and delivery" }
};

var PROBLEMS = {
  "no-website":     { label: "No website / weak online presence", short: "we have no proper website, so customers cannot find or trust us online" },
  "slow-replies":   { label: "Slow replies to customers",         short: "we reply to customers too slowly and lose them" },
  "no-leads":       { label: "Not enough leads / customers",      short: "we are not getting enough leads and new customers" },
  "social-inactive":{ label: "Social media inactive",             short: "our social media is inactive, so the business looks closed online" },
  "manual-booking": { label: "Manual booking / messy follow-ups", short: "bookings and follow-ups are manual and messy, leads get forgotten" }
};

var CHANNELS = {
  whatsapp: "Mostly WhatsApp",
  calls:    "Mostly phone calls",
  social:   "Instagram / Facebook DMs",
  walkin:   "Mostly walk-ins"
};

var PRIORITIES = {
  "fast-start":   "Fast start — one small task first",
  "full-system":  "Full system — website + WhatsApp + social",
  "ongoing-help": "Ongoing help — VA / social media management"
};

/* Problem -> solution package. Every package is honest, deliverable work. */
var SOLUTIONS = {
  "no-website": {
    title: "Website / Landing Page + WhatsApp Button",
    deliverables: [
      "Clean, fast, mobile-first landing page for your business (services, prices or menu, location, trust points)",
      "One-tap WhatsApp button on every section — visitors become chats, not bounce statistics",
      "Google-friendly basics: title, description, share preview, fast loading",
      "Sample-first approach: you see the design direction before committing to more"
    ],
    firstTask: "One-page landing design for your main service, with WhatsApp button."
  },
  "slow-replies": {
    title: "WhatsApp Lead Funnel + AI-Ready Reply Templates",
    deliverables: [
      "Ready first-reply templates for your 5 most common questions (price, timing, location, booking, delivery)",
      "Quick-reply setup plan so any staff member answers in seconds, the same professional way",
      "AI-ready reply library: templates written so an AI assistant can be added later without starting over",
      "Optional VA support: a real person watching and answering chats in your busy hours"
    ],
    firstTask: "10 ready reply templates for your most common customer questions."
  },
  "no-leads": {
    title: "Lead Generation System (Page + WhatsApp Funnel + Follow-up)",
    deliverables: [
      "Offer page built around one clear reason to message you on WhatsApp",
      "Smart question flow (like this demo) so every lead arrives with service, time and need already written",
      "Lead tracker sheet: every inquiry logged, followed up, and marked won/lost — nobody forgotten",
      "Weekly improvement: which post/page brought leads, doubled; what did not, fixed"
    ],
    firstTask: "WhatsApp lead funnel page for your best-selling service."
  },
  "social-inactive": {
    title: "Social Media Management",
    deliverables: [
      "Content plan: posts that answer real customer questions and show real work",
      "Designed creatives (posts, offers, before/after or menu highlights) in your brand style",
      "Captions with one clear action: message on WhatsApp",
      "DM/comment reply support so interest turns into chats, not silence"
    ],
    firstTask: "7-day content starter pack: 5 designed posts + captions with WhatsApp CTA."
  },
  "manual-booking": {
    title: "Booking + Follow-up System with VA Support",
    deliverables: [
      "Simple booking flow on WhatsApp: service, date, time — confirmed in chat",
      "Reminder and follow-up templates (before appointment, after visit, re-booking)",
      "Daily booking sheet maintained for you — VA support, any task, done reliably",
      "No-show reduction: polite confirmations the day before"
    ],
    firstTask: "Booking + reminder template set with a daily tracker sheet."
  }
};

/* Business-flavoured first-reply templates. [brackets] = fill in. */
function replyTemplates(businessKey) {
  var b = BUSINESSES[businessKey] || BUSINESSES.shop;
  var sets = {
    salon: [
      ["Price inquiry", "Assalam-o-Alaikum! Thanks for messaging [Salon Name] 💇\nOur [service] starts from [price]. Would you like me to book a slot for you today or tomorrow?"],
      ["Booking", "Perfect, I can book that for you. Please share your name and preferred time, and I will confirm your appointment right away ✅"],
      ["Follow-up", "Hi [Name], just checking — would you still like to book your [service]? We have slots open [today/tomorrow]. Reply YES and I will reserve one for you."]
    ],
    clinic: [
      ["Appointment inquiry", "Assalam-o-Alaikum, thank you for contacting [Clinic Name].\nFor [service/doctor], available timings are [timings]. Which day suits you best?"],
      ["Booking confirmation", "Your appointment is confirmed for [date] at [time] ✅ Please arrive 10 minutes early and bring your previous reports if any."],
      ["Follow-up", "Hi [Name], this is [Clinic Name]. How are you feeling after your visit? If you need a follow-up appointment, reply here and we will arrange it."]
    ],
    gym: [
      ["Membership inquiry", "Assalam-o-Alaikum! Thanks for your interest in [Gym Name] 🏋️\nMonthly membership is [price], and your first trial session is free. Want me to book your trial?"],
      ["Trial booking", "Great choice! Your free trial is booked for [date] at [time]. Please bring workout shoes and a towel. See you there 💪"],
      ["Follow-up", "Hi [Name], how was your trial session? If you join this week, I can lock the current offer for you. Reply JOIN and I will set it up."]
    ],
    restaurant: [
      ["Menu / order inquiry", "Assalam-o-Alaikum! Welcome to [Restaurant Name] 🍽️\nHere is our menu: [link/photo]. Tell me what you would like to order and I will confirm the total + delivery time."],
      ["Table booking", "Perfect, I can reserve a table for [number] people on [date] at [time]. Please share your name and I will confirm right away ✅"],
      ["Follow-up", "Hi [Name], thanks for ordering from [Restaurant Name]! How was your food? Reply with your feedback — and ask about today's special offer."]
    ],
    agency: [
      ["Service inquiry", "Hello, thanks for reaching out to [Agency Name].\nTo give you an accurate quote, could you share: 1) what you need, 2) your timeline, 3) any reference you like?"],
      ["Quote follow-up", "Hi [Name], following up on the quote we shared for [project]. Happy to start with one small task first so you can judge quality before committing. Shall we begin?"],
      ["Meeting booking", "That works. I can do a short call on [date] at [time] to understand your goals. Please confirm and I will send the details."]
    ],
    shop: [
      ["Product / price inquiry", "Assalam-o-Alaikum! Thanks for messaging [Shop Name] 🛍️\nYes, [product] is available for [price]. Would you like delivery or pickup?"],
      ["Order confirmation", "Your order is confirmed ✅ [Product] — [price]. Delivery expected [time]. We will message you when it is on the way."],
      ["Follow-up", "Hi [Name], your order should have reached you. Everything okay? If you need anything else, just reply here — happy to help."]
    ]
  };
  return sets[businessKey] || sets.shop;
}

function buildResult(input) {
  var business = BUSINESSES[input.business];
  var problem = PROBLEMS[input.problem];
  var solution = SOLUTIONS[input.problem];
  if (!business || !problem || !solution) {
    throw new Error("Please answer every question first.");
  }
  var channel = CHANNELS[input.channel] || "Not specified";
  var priority = PRIORITIES[input.priority] || "Not specified";
  var name = (input.businessName || "").trim();

  var lines = [
    "Hi Ahtisham, I used your WhatsApp Lead Assistant demo.",
    "",
    "Business: " + (name ? name + " (" + business.label + ")" : business.label),
    "My problem: " + problem.label + " — " + problem.short + ".",
    "Customers contact us: " + channel + ".",
    "I want: " + priority + ".",
    "",
    "Suggested solution from the demo: " + solution.title + ".",
    "Can we start with one small task so I can see the quality first?"
  ];
  var message = lines.join("\n");
  var waLink = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

  return {
    business: business,
    problem: problem,
    channel: channel,
    priority: priority,
    businessName: name,
    solution: solution,
    message: message,
    waLink: waLink,
    templates: replyTemplates(input.business)
  };
}

/* ---------- Browser wiring (skipped under Node tests) ---------- */
if (typeof document !== "undefined") {
  (function () {
    var form = document.getElementById("assistant-form");
    var steps = Array.prototype.slice.call(form.querySelectorAll(".step"));
    var backBtn = document.getElementById("back-btn");
    var nextBtn = document.getElementById("next-btn");
    var generateBtn = document.getElementById("generate-btn");
    var errorBox = document.getElementById("form-error");
    var progressText = document.getElementById("progress-text");
    var progressBar = document.getElementById("progress-bar");
    var progressFill = document.getElementById("progress-fill");
    var current = 0;

    function selectedValue(stepEl) {
      var checked = stepEl.querySelector("input[type=radio]:checked");
      return checked ? checked.value : null;
    }

    function showStep(index) {
      current = index;
      steps.forEach(function (step, i) {
        step.hidden = i !== index;
        step.classList.toggle("is-active", i === index);
      });
      progressText.textContent = "Step " + (index + 1) + " of " + steps.length;
      progressBar.setAttribute("aria-valuenow", String(index + 1));
      progressFill.style.width = ((index + 1) / steps.length * 100) + "%";
      backBtn.hidden = index === 0;
      nextBtn.hidden = index === steps.length - 1;
      generateBtn.hidden = index !== steps.length - 1;
      errorBox.hidden = true;
    }

    function validateCurrent() {
      if (!selectedValue(steps[current])) {
        errorBox.textContent = "Please choose one option to continue.";
        errorBox.hidden = false;
        return false;
      }
      return true;
    }

    nextBtn.addEventListener("click", function () {
      if (validateCurrent()) showStep(Math.min(current + 1, steps.length - 1));
    });
    backBtn.addEventListener("click", function () {
      showStep(Math.max(current - 1, 0));
    });

    function copyText(text, button) {
      function done() {
        var old = button.textContent;
        button.textContent = "Copied ✅";
        setTimeout(function () { button.textContent = old; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else { fallback(); }
      function fallback() {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); } catch (e) { /* user can copy manually */ }
        document.body.removeChild(area);
        done();
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateCurrent()) return;
      var data = new FormData(form);
      var result;
      try {
        result = buildResult({
          business: data.get("business"),
          problem: data.get("problem"),
          channel: data.get("channel"),
          priority: data.get("priority"),
          businessName: data.get("businessName")
        });
      } catch (err) {
        errorBox.textContent = err.message;
        errorBox.hidden = false;
        return;
      }

      document.getElementById("result-summary").textContent =
        "For your " + result.business.noun + " (" + result.business.customers + "), " +
        "the fastest win is: " + result.solution.title + ".";

      document.getElementById("wa-message").textContent = result.message;
      document.getElementById("wa-link").href = result.waLink;

      var outline = document.getElementById("solution-outline");
      outline.textContent = "";
      var h4 = document.createElement("h4");
      h4.textContent = result.solution.title;
      outline.appendChild(h4);
      var ul = document.createElement("ul");
      result.solution.deliverables.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      outline.appendChild(ul);
      var first = document.createElement("p");
      var strong = document.createElement("strong");
      strong.textContent = "Start small: ";
      first.appendChild(strong);
      first.appendChild(document.createTextNode(result.solution.firstTask));
      outline.appendChild(first);

      var templatesBox = document.getElementById("reply-templates");
      templatesBox.textContent = "";
      result.templates.forEach(function (pair) {
        var wrap = document.createElement("div");
        wrap.className = "template";
        var title = document.createElement("h4");
        title.textContent = pair[0];
        var pre = document.createElement("pre");
        pre.textContent = pair[1];
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-ghost";
        btn.textContent = "Copy template";
        btn.addEventListener("click", function () { copyText(pair[1], btn); });
        wrap.appendChild(title);
        wrap.appendChild(pre);
        wrap.appendChild(btn);
        templatesBox.appendChild(wrap);
      });

      var resultSection = document.getElementById("result");
      resultSection.hidden = false;
      resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.querySelector("[data-copy='wa-message']").addEventListener("click", function (event) {
      copyText(document.getElementById("wa-message").textContent, event.currentTarget);
    });

    document.getElementById("restart-btn").addEventListener("click", function () {
      form.reset();
      document.getElementById("result").hidden = true;
      showStep(0);
      document.getElementById("assistant-title").scrollIntoView({ behavior: "smooth" });
    });

    showStep(0);
  })();
}

/* Exported for Node logic tests only. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { buildResult: buildResult, BUSINESSES: BUSINESSES, PROBLEMS: PROBLEMS, SOLUTIONS: SOLUTIONS };
}
