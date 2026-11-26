/* ============================================================
   THE CAGE CAFE — central content file
   Edit everything about the café here. Nothing else needs
   touching to change text, prices, hours, links or photos.

   BUSINESS FACTS SOURCE
   · Google Maps listing supplied by the client
     (maps.app.goo.gl/kj5UHFGLAhT5vFJ89) — read 26 Nov 2026
   · thecagecafe.com — the café's own website
   Anything not on those two sources is deliberately absent.
   ============================================================ */
window.SITE = {
  business: {
    name: "The Cage Cafe",
    shortName: "The Cage Cafe",
    hindiName: "द केज कैफे",
    category: "Jail-themed vegetarian café",
    area: "Krishna Nagar, Delhi",
    tagline: "A jail you never wanna escape.",

    /* ---- contact (verified on the Google listing) ---- */
    address: "No F, 2/7, Block E, Krishna Nagar, Delhi 110051",
    addressLines: ["No F, 2/7, Block E, Krishna Nagar", "Delhi 110051"],
    plusCode: "M76M+36 Delhi",
    phone: "+91 98181 80106",
    phoneTel: "tel:+919818180106",

    /* WhatsApp uses the listed mobile number. If that number is not
       on WhatsApp, set whatsapp: "" and the buttons switch to calling. */
    whatsapp: "https://wa.me/919818180106",
    whatsappMessage: "Hi The Cage Cafe — I'd like to ask about a table.",

    /* ---- official links (from the café's own website) ---- */
    website: "https://www.thecagecafe.com/",
    instagram: "https://instagram.com/thecagecafeofficial",
    facebook: "https://www.facebook.com/Thecagecafe/",
    zomato: "https://www.zomato.com/ncr/the-cage-cafe-krishna-nagar-new-delhi",
    swiggy:
      "https://www.swiggy.com/restaurants/the-cage-cafe-f-blolck-krishna-nagar-delhi-15236",

    /* ---- Google links (real, from the client's listing) ---- */
    googleMaps: "https://maps.app.goo.gl/kj5UHFGLAhT5vFJ89",
    // Built from the listing's place ID. If the owner sends the
    // "Share review form" link from the Google Business Profile,
    // paste it here instead — it is the shortest route to the form.
    googleReview:
      "https://search.google.com/local/writereview?placeid=ChIJLVZmSZz8DDkR3y6UDl9YfW4",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=The%20Cage%20Cafe%2C%20F%20Block%2C%20Krishna%20Nagar%2C%20Delhi%20110051",
    mapEmbed:
      "https://www.google.com/maps?q=The%20Cage%20Cafe%2C%20Krishna%20Nagar%2C%20Delhi%20110051&z=16&output=embed",

    /* ---- rating (verified: 4.1 · 4,799 reviews) ---- */
    rating: "4.1",
    reviewCount: "4,799"
  },

  /* ---- ORDER OF THE PAGE ----------------------------------------
     Drag a section's name up or down to move it, delete a line to
     remove that section from the site, or add a name back to
     restore it. Valid names:
     "hero", "ticker", "concept", "menu", "gallery", "reviews", "visit"
     ------------------------------------------------------------- */
  layout: ["hero", "ticker", "concept", "menu", "gallery", "reviews", "visit"],

  nav: [
    { label: "The concept", href: "#concept" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" },
    { label: "Visit", href: "#visit" }
  ],

  hero: {
    eyebrow: "Jail-themed vegetarian café · Krishna Nagar, Delhi",
    titleLine1: "Jail you never",
    titleLine2: "wanna escape",
    titleLine3: "द केज कैफे · कृष्णा नगर",
    subtitle:
      "The Cage Cafe is a fully vegetarian café in F Block, Krishna Nagar, where the room is done up like a lock-up and the plates are the only thing worth getting arrested for. Open every day, 11:30 AM to 11:15 PM.",
    ctaPrimary: { label: "Get Directions", href: "auto:directions" },
    ctaSecondary: { label: "Call the café", href: "auto:phone" },
    noteTitle: "Where you'll do your time",
    image: "assets/images/hero.jpg",
    imageAlt: "Illustrative photo: dark café interior partitioned with black iron bars and warm lamps"
  },

  ticker: [
    "Open daily · 11:30 AM – 11:15 PM",
    "4.1 ★ · 4,799 Google reviews",
    "Jail-themed vegetarian café",
    "F Block · Krishna Nagar",
    "शुद्ध शाकाहारी — सब कुछ वेज",
    "+91 98181 80106"
  ],

  concept: {
    title: "A room that looks like a lock-up. A kitchen that cooks like your favourite neighbourhood joint.",
    sub:
      "One idea, followed all the way through: bars, cells and dark corners for the look — and a fully vegetarian card for everything else.",
    paragraphs: [
      "The Cage Cafe is built on a single joke that it plays straight. The dining room is set up like a jail, so the evening starts as a photo and ends as a proper meal. The café's own tagline says it: a jail you never wanna escape.",
      "The kitchen is entirely vegetarian, and the card runs wide — North Indian gravies and tandoori starters, Chinese, pizza and pasta, chaap and chaat, thick shakes to finish. In a city that takes its cafés seriously, this one has been a Krishna Nagar fixture long enough to collect 4,799 Google reviews and a 4.1 rating.",
      "जेल का माहौल, घर जैसा खाना, और बिल भी हल्का — यही इसकी पहचान है।"
    ],
    linkLabel: "Read all 4,799 reviews on Google",
    facts: [
      {
        title: "Fully vegetarian",
        text: "Every plate on the card is vegetarian — paneer and soya chaap, chaat, pizza, pasta, South Indian and Chinese."
      },
      {
        title: "Open until 11:15 PM",
        text: "Doors open at 11:30 AM and close at 11:15 PM, seven days a week."
      },
      {
        title: "4.1 on Google",
        text: "4,799 guests have rated it. Read them before you go — the good ones and the blunt ones."
      },
      {
        title: "Eat in or order in",
        text: "Book a table on the phone, or order delivery through Zomato and Swiggy — both linked on the café's own site."
      }
    ]
  },

  /* ---- MENU -----------------------------------------------------
     Only the three dishes the café publishes with prices on its own
     website (thecagecafe.com, read 26 Nov 2026). Prices in India
     change; confirm on the phone before you publish a longer card.
     To add a dish:
       { name: "Dish", desc: "Short description", price: "₹000" }
     ------------------------------------------------------------- */
  menu: {
    title: "Three plates to start with",
    sub:
      "Taken from the café's own website — the dishes it recommends, at the prices it publishes.",
    items: [
      {
        name: "Nachos Chaat",
        desc: "Crispy nachos loaded with chaat — chutney, onion, sev and everything else that makes it work.",
        price: "₹220"
      },
      {
        name: "Paneer Tikka Masala",
        desc: "Char-grilled paneer tikka finished in a creamy masala gravy.",
        price: "₹300"
      },
      {
        name: "Malai Chaap",
        desc: "Soya chaap marinated in cream and char-grilled until it blisters.",
        price: "₹220"
      }
    ],
    footTitle: "The full card is much longer.",
    footText:
      "Tandoori starters, Chinese, pizza, pasta, South Indian and thick shakes all sit further down it. Prices and availability change — call the café, or order through Zomato or Swiggy.",
    actions: [
      { label: "The café's website", href: "auto:website" },
      { label: "Order on Zomato", href: "auto:zomato" },
      { label: "Order on Swiggy", href: "auto:swiggy" }
    ],
    note: "Menu items and prices above are the café's own published listings."
  },

  gallery: {
    title: "Behind bars",
    note:
      "Illustrative photographs chosen to match the café's jail-house look — swap them for the café's own pictures in script.js.",
    images: [
      {
        src: "assets/images/hero.jpg",
        alt: "Illustrative photo: dark café interior with black iron bars and warm lamps",
        caption: "The room after dark",
        size: "wide"
      },
      {
        src: "assets/images/table-setting.jpg",
        alt: "Illustrative photo: a café table set for two beside iron bars",
        caption: "A table for two",
        size: "tall"
      },
      {
        src: "assets/images/food-spread.jpg",
        alt: "Illustrative photo: Indian vegetarian dishes spread across a dark table",
        caption: "The vegetarian spread",
        size: ""
      },
      {
        src: "assets/images/oreo-shake.jpg",
        alt: "Illustrative photo: a thick cookie milkshake topped with cream",
        caption: "Thick shakes",
        size: ""
      }
    ]
  },

  reviews: {
    eyebrow: "04 — Guests",
    title: "What guests say",
    sub:
      "Quotes from public Google reviews and the café's own website, reproduced as written. 4.1 from 4,799 reviews — and the blunt ones are on Google too.",
    items: [
      {
        text: "Awesome food and staff good service and good location ☺️",
        name: "Google review",
        meta: "Public review · Google Maps"
      },
      {
        text:
          "Had a wonderful dining experience! The food was delicious, pocket friendly, the ambience was pleasant, and the service was excellent. The staff was polite and attentive.",
        name: "Ankur Agrahari",
        meta: "Google review"
      },
      {
        text:
          "Good atmosphere. If you want to go for a change and experience jail vibe best for this.. food was preety good",
        name: "Tushar Sharma",
        meta: "Local Guide · Google review"
      },
      {
        text:
          "It was a great experience. the prices are very Pocket friendly and the taste was delicious. I love paneer Tikka specially.",
        name: "Bhagyashri Bhandari",
        meta: "Review on thecagecafe.com"
      }
    ],
    widget: {
      title: "Rate your visit",
      sub:
        "Tap a star. Every guest gets the same two options — post it on Google, or send it straight to the café.",
      panelTitle: "Where would you like to share it?",
      googleLabel: "Post on Google",
      whatsappLabel: "Send to the café",
      notePlaceholder: "Anything you'd like to add? (optional)",
      fine:
        "Same two options for every rating. Nothing is posted anywhere until you press one of them."
    }
  },

  visit: {
    eyebrow: "05 — Visit",
    title: "Do your time in Krishna Nagar.",
    sub:
      "F Block, Krishna Nagar — a short walk from Happy English School. Open every day, 11:30 AM to 11:15 PM.",
    hours: {
      open: "11:30", // 24-hour clock — 11:30 AM
      close: "23:15", // 24-hour clock — 11:15 PM
      openLabel: "11:30 AM",
      closeLabel: "11:15 PM",
      rows: [
        { day: "Monday", time: "11:30 AM – 11:15 PM" },
        { day: "Tuesday", time: "11:30 AM – 11:15 PM" },
        { day: "Wednesday", time: "11:30 AM – 11:15 PM" },
        { day: "Thursday", time: "11:30 AM – 11:15 PM" },
        { day: "Friday", time: "11:30 AM – 11:15 PM" },
        { day: "Saturday", time: "11:30 AM – 11:15 PM" },
        { day: "Sunday", time: "11:30 AM – 11:15 PM" }
      ],
      note: "Hours as listed on Google on 26 Nov 2026. Call ahead on festivals and long weekends."
    },
    labels: {
      address: "Address",
      phone: "Phone",
      hours: "Opening hours",
      links: "Find them online",
      directions: "Get Directions",
      call: "Call the café",
      whatsapp: "WhatsApp",
      maps: "View on Google Maps",
      website: "thecagecafe.com",
      instagram: "Instagram",
      facebook: "Facebook",
      mapTitle: "The Cage Cafe, Krishna Nagar on Google Maps"
    }
  },

  footer: {
    blurb:
      "Jail-themed vegetarian café in F Block, Krishna Nagar, Delhi. Open every day, 11:30 AM to 11:15 PM.",
    columns: { explore: "Explore", visit: "Visit", hours: "Hours" },
    copyright:
      "© " + new Date().getFullYear() + " The Cage Cafe. All rights reserved."
  }
};


/* ============================================================
   BEHAVIOUR — renders the page from the content above.
   You should not need to edit this part to change content.
   ============================================================ */
(function () {
  "use strict";

  var S = window.SITE;
  if (!S) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  };
  var byId = function (id) { return document.getElementById(id); };

  function setText(id, value) {
    var el = byId(id);
    if (el) el.textContent = value == null ? "" : value;
  }
  function setHTML(id, value) {
    var el = byId(id);
    if (el) el.innerHTML = value;
  }

  /* ---------- links ---------- */
  function whatsappLink(message) {
    if (!S.business.whatsapp) return "";
    var text = message || S.business.whatsappMessage || "";
    return S.business.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  function resolve(href) {
    if (!href) return "";
    switch (href) {
      case "auto:phone": return S.business.phoneTel;
      case "auto:maps": return S.business.googleMaps;
      case "auto:directions": return S.business.directions;
      case "auto:whatsapp": return whatsappLink();
      case "auto:review": return S.business.googleReview;
      case "auto:website": return S.business.website;
      case "auto:zomato": return S.business.zomato;
      case "auto:swiggy": return S.business.swiggy;
      case "auto:instagram": return S.business.instagram;
      case "auto:facebook": return S.business.facebook;
      default: return href;
    }
  }

  function setLink(id, href, label) {
    var el = byId(id);
    if (!el) return;
    var url = resolve(href);
    if (url) {
      el.href = url;
      el.hidden = false;
      if (/^https?:/i.test(url)) {
        el.target = "_blank";
        el.rel = "noopener";
      }
    } else {
      el.removeAttribute("href");
      el.hidden = true;
    }
    if (label != null) el.textContent = label;
  }

  /* ---------- images ---------- */
  function loadImage(img, src, alt) {
    if (!img) return;
    if (!src) {
      img.removeAttribute("src");
      if (img.parentElement) img.parentElement.classList.add("no-image");
      return;
    }
    img.alt = alt || "";
    img.addEventListener("error", function () {
      img.style.display = "none";
      if (img.parentElement) img.parentElement.classList.add("no-image");
    }, { once: true });
    img.src = src;
  }

  /* ---------- opening status ---------- */
  function toMinutes(value) {
    var parts = String(value || "0:0").split(":");
    return Number(parts[0]) * 60 + Number(parts[1] || 0);
  }

  function getStatus() {
    var h = S.visit.hours;
    var now = new Date();
    var mins = now.getHours() * 60 + now.getMinutes();
    var openM = toMinutes(h.open);
    var closeM = toMinutes(h.close);
    var open = closeM <= openM
      ? (mins >= openM || mins < closeM)
      : (mins >= openM && mins < closeM);
    return {
      open: open,
      label: open ? "Open now · closes " + h.closeLabel : "Closed now · opens " + h.openLabel
    };
  }

  function paintStatus() {
    var status = getStatus();
    [["heroStatus", "heroStatusText"], ["drawerStatus", "drawerStatusText"]].forEach(function (pair) {
      var wrap = byId(pair[0]);
      if (!wrap) return;
      wrap.classList.toggle("is-open", status.open);
      wrap.classList.toggle("is-closed", !status.open);
      setText(pair[1], status.label);
    });
  }

  /* ============================================================
     SECTION ORDER — driven by SITE.layout
     ============================================================ */
  function initLayout() {
    var main = byId("main");
    if (!main) return;
    var order = S.layout || [];
    order.forEach(function (key) {
      var el = $('[data-section="' + key + '"]', main);
      if (el) main.appendChild(el);
    });
    $$("[data-section]", main).forEach(function (el) {
      if (order.indexOf(el.getAttribute("data-section")) === -1) el.remove();
    });
  }

  /* ============================================================
     HEADER / NAV
     ============================================================ */
  function initHeader() {
    setText("brandName", S.business.shortName);
    setText("brandSub", S.business.category);
    byId("headerCall").setAttribute(
      "aria-label", "Call " + S.business.name + " on " + S.business.phone
    );
    byId("headerCall").href = S.business.phoneTel;
    byId("fab").href = S.business.phoneTel;
    byId("fab").setAttribute("aria-label", "Call " + S.business.name + " on " + S.business.phone);
    byId("mobileCall").href = S.business.phoneTel;
    byId("mobileDir").href = S.business.directions;
    byId("drawerCall").href = S.business.phoneTel;
    byId("drawerCall").textContent = "Call " + S.business.phone;
    byId("drawerDir").href = S.business.directions;
    setText("drawerLabel", S.business.address);

    var nav = byId("navLinks");
    var drawerNav = byId("drawerNav");

    S.nav.forEach(function (item, i) {
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      nav.appendChild(a);

      var d = document.createElement("a");
      d.href = item.href;
      d.className = "drawer-link";
      d.innerHTML = '<span class="drawer-num">0' + (i + 1) + "</span>" + esc(item.label);
      drawerNav.appendChild(d);
    });

    var drawerStatus = document.createElement("span");
    drawerStatus.className = "status drawer-status";
    drawerStatus.id = "drawerStatus";
    drawerStatus.innerHTML =
      '<span class="dot" aria-hidden="true"></span><span id="drawerStatusText"></span>';
    drawerNav.appendChild(drawerStatus);
  }

  function initDrawer() {
    var toggle = byId("navToggle");
    var drawer = byId("drawer");
    var body = document.body;

    function setOpen(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      body.classList.toggle("no-scroll", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("open"));
    });

    $$("#drawer a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && drawer.classList.contains("open")) setOpen(false);
    });
  }

  function initScrollState() {
    var header = byId("siteHeader");
    var ticking = false;

    function update() {
      header.classList.toggle("scrolled", window.scrollY > 24);
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    var links = $$("#navLinks a");
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }
  }

  /* ============================================================
     HERO
     ============================================================ */
  function initHero() {
    var h = S.hero;
    setText("heroEyebrow", h.eyebrow);
    setText("heroLine1", h.titleLine1);
    setText("heroLine2", h.titleLine2);
    setText("heroLine3", h.titleLine3);
    setText("heroSub", h.subtitle);
    setLink("heroPrimary", h.ctaPrimary.href, h.ctaPrimary.label);
    setLink("heroSecondary", h.ctaSecondary.href, h.ctaSecondary.label);
    loadImage(byId("heroImage"), h.image, h.imageAlt);

    setText("factRating", "★ " + S.business.rating + " · " + S.business.reviewCount + " reviews");
    setText("factHours", S.visit.hours.openLabel + " – " + S.visit.hours.closeLabel);
    setText("factArea", S.business.area);
    setText("heroNoteTitle", h.noteTitle);
    setText("heroNoteText", S.business.address);
    paintStatus();
  }

  function initTicker() {
    var track = byId("tickerTrack");
    if (!track || !S.ticker || !S.ticker.length) return;
    var run = S.ticker.map(function (t) {
      return '<span class="ticker-item">' + esc(t) + "</span>";
    }).join("");
    track.innerHTML = run + run;
  }

  /* ============================================================
     CONCEPT
     ============================================================ */
  function initConcept() {
    setText("conceptTitle", S.concept.title);
    setText("conceptSub", S.concept.sub);

    setHTML("conceptText", S.concept.paragraphs.map(function (p) {
      return "<p>" + esc(p) + "</p>";
    }).join(""));

    setLink("conceptLink", S.business.googleMaps, null);
    setText("conceptLinkLabel", S.concept.linkLabel);

    setHTML("conceptList", S.concept.facts.map(function (f, i) {
      return '<li class="concept-item reveal"><span class="concept-num">0' + (i + 1) + "</span>" +
        "<div><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div></li>";
    }).join(""));

    setText("galleryTitle", S.gallery.title);
    setText("galleryNote", S.gallery.note);
    setHTML("galleryGrid", S.gallery.images.map(function (img, i) {
      return '<figure class="gallery-item ' + esc(img.size || "") + ' reveal" style="--i:' + i + '">' +
        '<div class="gallery-media"><img src="' + esc(img.src) + '" alt="' + esc(img.alt) +
        '" loading="lazy" decoding="async" /></div>' +
        "<figcaption>" + esc(img.caption) + "</figcaption></figure>";
    }).join(""));
  }

  /* ============================================================
     MENU
     ============================================================ */
  function initMenu() {
    setText("menuTitle", S.menu.title);
    setText("menuSub", S.menu.sub);
    setText("menuFootText", S.menu.footTitle + " " + S.menu.footText);

    setHTML("platesList", (S.menu.items || []).map(function (item, i) {
      return '<li class="plate reveal" style="--i:' + i + '">' +
        '<span class="plate-num">' + ("0" + (i + 1)).slice(-2) + "</span>" +
        '<div class="plate-main">' +
          '<h3 class="plate-name">' + esc(item.name) + "</h3>" +
          (item.desc ? '<p class="plate-desc">' + esc(item.desc) + "</p>" : "") +
        "</div>" +
        '<span class="plate-price">' + esc(item.price || "") + "</span>" +
      "</li>";
    }).join(""));

    setHTML("menuFootActions", (S.menu.actions || []).map(function (action, i) {
      return '<a class="btn ' + (i === 0 ? "btn-primary" : "btn-outline btn-light") +
        '" href="' + esc(resolve(action.href)) + '" target="_blank" rel="noopener">' +
        esc(action.label) + "</a>";
    }).join(""));
  }

  /* ============================================================
     REVIEWS + RATING WIDGET
     Every rating shows the same two options. Nothing is submitted
     to this site — Google and WhatsApp are the two real routes.
     ============================================================ */
  function initReviews() {
    setText("reviewsEyebrow", S.reviews.eyebrow);
    setText("reviewsTitle", S.reviews.title);
    setText("reviewsSub", S.reviews.sub);

    setHTML("reviewsGrid", S.reviews.items.map(function (r, i) {
      return '<figure class="review-card reveal" style="--i:' + i + '">' +
        '<span class="quote-mark" aria-hidden="true">&ldquo;</span>' +
        "<blockquote>" + esc(r.text) + "</blockquote>" +
        '<figcaption><span class="review-name">' + esc(r.name) + "</span>" +
        '<span class="review-meta">' + esc(r.meta) + "</span></figcaption></figure>";
    }).join(""));

    setText("rateTitle", S.reviews.widget.title);
    setText("rateSub", S.reviews.widget.sub);
    setText("ratePanelTitle", S.reviews.widget.panelTitle);
    setText("rateFine", S.reviews.widget.fine);
    byId("rateNote").placeholder = S.reviews.widget.notePlaceholder;

    var stars = $$("#rateStars .star");
    var panel = byId("ratePanel");
    var picked = byId("ratePicked");
    var note = byId("rateNote");
    var googleBtn = byId("rateGoogle");
    var waBtn = byId("rateWhatsApp");
    var rating = 0;

    googleBtn.textContent = S.reviews.widget.googleLabel;
    googleBtn.href = S.business.googleReview;

    function paint(value) {
      stars.forEach(function (star, i) { star.classList.toggle("on", i < value); });
    }

    function updateShare() {
      var text = note.value.trim();
      var message = "Hi The Cage Cafe — I'd rate my visit " + rating + "/5.";
      if (text) message += " " + text;
      var wa = whatsappLink(message);
      if (wa) {
        waBtn.href = wa;
        waBtn.textContent = S.reviews.widget.whatsappLabel;
      } else {
        waBtn.href = S.business.phoneTel;
        waBtn.textContent = "Call the café";
      }
    }

    function select(value) {
      rating = value;
      paint(value);
      stars.forEach(function (star, i) {
        star.setAttribute("aria-pressed", String(i < value));
      });
      picked.textContent = value + " of 5";
      panel.hidden = false;
      updateShare();
    }

    stars.forEach(function (star, i) {
      var value = i + 1;
      star.addEventListener("mouseenter", function () { paint(value); });
      star.addEventListener("mouseleave", function () { paint(rating); });
      star.addEventListener("focus", function () { paint(value); });
      star.addEventListener("blur", function () { paint(rating); });
      star.addEventListener("click", function () { select(value); });
    });

    note.addEventListener("input", function () {
      if (rating) updateShare();
    });
  }

  /* ============================================================
     VISIT
     ============================================================ */
  function initVisit() {
    var v = S.visit;
    setText("visitEyebrow", v.eyebrow);
    setText("visitTitle", v.title);
    setText("visitSub", v.sub);

    setText("visitAddressLabel", v.labels.address);
    setText("visitAddress", S.business.addressLines.join(", "));
    setText("visitPlusCode", "Plus code " + S.business.plusCode);
    setLink("visitDirections", S.business.directions, v.labels.directions);

    setText("visitPhoneLabel", v.labels.phone);
    setLink("visitPhone", S.business.phoneTel, S.business.phone);
    setLink("visitWhatsApp", "auto:whatsapp", v.labels.whatsapp);
    setLink("visitMaps", S.business.googleMaps, v.labels.maps);

    setText("visitHoursLabel", v.labels.hours);
    var todayIdx = (new Date().getDay() + 6) % 7;
    setHTML("hoursList", v.hours.rows.map(function (row, i) {
      return '<li class="hour-row' + (i === todayIdx ? " today" : "") + '">' +
        "<span>" + esc(row.day) + (i === todayIdx ? ' <em class="today-tag">today</em>' : "") +
        '</span><span class="hour-time">' + esc(row.time) + "</span></li>";
    }).join(""));
    setText("hoursNote", v.hours.note);

    setText("visitLinksLabel", v.labels.links);
    var links = [
      { label: v.labels.website, href: S.business.website },
      { label: v.labels.instagram, href: S.business.instagram },
      { label: v.labels.facebook, href: S.business.facebook }
    ].filter(function (l) { return !!l.href; });
    setHTML("visitLinks", links.map(function (l) {
      return '<a class="text-link" href="' + esc(l.href) + '" target="_blank" rel="noopener">' +
        esc(l.label) + "</a>";
    }).join(""));

    var frame = byId("mapFrame");
    frame.title = v.labels.mapTitle;
    frame.src = S.business.mapEmbed;
  }

  /* ============================================================
     FOOTER
     ============================================================ */
  function initFooter() {
    setText("footerWordmark", S.business.shortName);
    setText("footerBlurb", S.footer.blurb);
    setText("footerExploreLabel", S.footer.columns.explore);
    setText("footerVisitLabel", S.footer.columns.visit);
    setText("footerHoursLabel", S.footer.columns.hours);
    setText("footerAddress", S.business.addressLines.join(", "));
    setLink("footerPhone", S.business.phoneTel, S.business.phone);
    setLink("footerDirections", S.business.directions, null);
    setText("footerHours", "Daily · " + S.visit.hours.openLabel + " – " + S.visit.hours.closeLabel);
    setText("footerHoursNote", "Hours may differ on festivals.");
    setText("footerCopyright", S.footer.copyright);

    setHTML("footerLinks", S.nav.map(function (n) {
      return '<a href="' + esc(n.href) + '">' + esc(n.label) + "</a>";
    }).join(""));

    if (S.business.instagram) {
      byId("footerLinks").insertAdjacentHTML("beforeend",
        '<a href="' + esc(S.business.instagram) + '" target="_blank" rel="noopener">Instagram</a>');
    }
  }

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  function initReveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     BOOT
     ============================================================ */
  document.body.classList.add("js-ready");
  initLayout();
  initHeader();
  initDrawer();
  initHero();
  initTicker();
  initConcept();
  initMenu();
  initReviews();
  initVisit();
  initFooter();
  initReveal();
  initScrollState();
  paintStatus();
})();
