/* =========================================================
   كشافة مكة الثانوية - السكربتات
   ========================================================= */
(function () {
  "use strict";

  /* على الاستضافة الثابتة (GitHub Pages) لا يوجد سيرفر API؛ نتجاوز طلبات الشبكة
     الفاشلة ونعتمد على البيانات المحلية مباشرة، فيكون الإرسال أسرع بلا أخطاء 404. */
  var HAS_SERVER_API = !/(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$|^0\.0\.0\.0$|^\[::1\]$/i.test(location.hostname) && location.protocol !== "file:";

  document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map(function (link) { return document.querySelector(link.getAttribute("href")); })
      .filter(Boolean);
    const toTop = document.getElementById("toTop");
    const toast = document.getElementById("toast");
    const scrollProgress = document.getElementById("scrollProgress");
    const navScrim = document.getElementById("navScrim");

    /* ---------- انتقال سلس بين الصفحات ---------- */
    const fade = document.createElement("div");
    fade.className = "page-fade";
    document.body.appendChild(fade);
    document.body.classList.add("is-entering");
    window.setTimeout(function () { document.body.classList.remove("is-entering"); }, 460);
    window.addEventListener("pageshow", function (event) {
      if (event.persisted) document.body.classList.remove("is-leaving");
    });
    document.addEventListener("click", function (event) {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#" || link.target === "_blank" ||
          link.hasAttribute("download") || /^(https?:|mailto:|tel:)/i.test(href)) return;
      if (!(/\.html(\?|$)/i.test(href) || (window.APP_BASE && /^\?page=/.test(href)))) return;
      event.preventDefault();
      if (window.APP_BASE && /^\?page=/.test(href)) {
        window.top.location.href = window.APP_BASE + href;
        return;
      }
      if (document.body.classList.contains("is-leaving")) return;
      document.body.classList.add("is-leaving");
      window.setTimeout(function () { location.href = href; }, 250);
    });

    /* ---------- رسالة سريعة ---------- */
    let toastTimer;
    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 3200);
    }

    /* ---------- الهيدر والقائمة النشطة ---------- */
    let maxScroll = 0;
    function measureScroll() {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    }
    function handleScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 12);
      if (toTop) toTop.classList.toggle("is-visible", y > 500);
      if (scrollProgress) {
        if (maxScroll <= 0) maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const progress = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;
        scrollProgress.style.transform = "scaleX(" + progress + ")";
      }

      let activeId = "home";
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= 140) activeId = section.id;
      });
      navLinks.forEach(function (link) {
        const isActive = link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    let scrollTicking = false;
    function onScroll() {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        scrollTicking = false;
        handleScroll();
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureScroll, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(measureScroll).observe(document.body);
    }
    measureScroll();

    /* ---------- قائمة الجوال ---------- */
    function setMenuState(isOpen) {
      if (!mainNav || !menuToggle) return;
      mainNav.classList.toggle("is-open", isOpen);
      menuToggle.classList.toggle("is-open", isOpen);
      if (navScrim) navScrim.classList.toggle("is-visible", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    }
    function closeMenu() {
      if (!mainNav || !menuToggle) return;
      if (!mainNav.classList.contains("is-open")) return;
      setMenuState(false);
    }
    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", function () {
        setMenuState(!mainNav.classList.contains("is-open"));
      });
      if (navScrim) navScrim.addEventListener("click", closeMenu);
      mainNav.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeMenu();
      });
      document.addEventListener("click", function (event) {
        if (header && !header.contains(event.target)) closeMenu();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
      });
      window.addEventListener("resize", function () {
        if (window.innerWidth > 900) closeMenu();
      });
    }

    /* ---------- ظهور العناصر ---------- */
    const revealItems = document.querySelectorAll(".reveal");
    const revealGroups = new Map();
    revealItems.forEach(function (item) {
      const parent = item.parentElement;
      if (!parent) return;
      const list = revealGroups.get(parent) || [];
      list.push(item);
      revealGroups.set(parent, list);
    });
    revealGroups.forEach(function (list) {
      if (list.length < 2) return;
      list.forEach(function (item, index) {
        item.style.setProperty("--reveal-delay", Math.min(index * 80, 400) + "ms");
      });
    });
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealItems.forEach(function (item) { revealObserver.observe(item); });
    } else {
      revealItems.forEach(function (item) { item.classList.add("is-visible"); });
    }

    /* ---------- عدّاد الإحصائيات ---------- */
    const statTargets = new Map();
    let statsStarted = false;
    function animateNumber(element, target) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || target <= 0) {
        element.textContent = toLatinNumber(target);
        return;
      }
      const startTime = performance.now();
      const duration = 1100;
      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = toLatinNumber(Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }
    function startStats() {
      if (statsStarted) return;
      statsStarted = true;
      statTargets.forEach(function (target, element) { animateNumber(element, target); });
    }
    const statsBar = document.querySelector(".stats-bar");
    if (statsBar && "IntersectionObserver" in window) {
      const statsObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { startStats(); observer.disconnect(); }
        });
      }, { threshold: 0.35 });
      statsObserver.observe(statsBar);
    } else {
      startStats();
    }
    function setStat(id, value) {
      const element = document.getElementById(id);
      if (!element) return;
      statTargets.set(element, value);
      if (statsStarted) element.textContent = toLatinNumber(value);
      else element.textContent = "0";
    }

    /* ---------- أرقام إنجليزية (0-9) ---------- */
    function toLatinNumber(value) {
      return String(value).replace(/[\u0660-\u0669]/g, function (digit) { return String(digit.charCodeAt(0) - 0x0660); });
    }
    function fmtDate(value) {
      if (!value) return "";
      const date = new Date(value);
      if (isNaN(date.getTime())) return value;
      return new Intl.DateTimeFormat("ar-EG-u-nu-latn-ca-gregory", { day: "numeric", month: "long", year: "numeric" }).format(date);
    }
    function esc(value) {
      return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
        return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
      });
    }
    const LEADER_LABELS = ["قائد الفرقة", "نائب القائد", "عريف أول", "عريف"];

    /* ---------- بيانات الموقع المشتركة ---------- */
    const SITE_KEY = "makkah_scouts_trial_site";
    let siteData = null;
    function siteDefaults() {
      return {
        settings: {
          schoolName: "مدرسة مكة الثانوية", groupName: "كشافة مكة الثانوية",
          tagline: "كن مستعداً", phone: "", email: "whave0972@gmail.com",
          address: "مكة المكرمة، المملكة العربية السعودية",
          hours: "الأحد إلى الخميس، من 8:00 صباحاً حتى 2:00 ظهراً",
          about: "", mapUrl: "", instagram: "", x: "", snapchat: ""
        },
        members: [], news: [], events: [], gallery: []
      };
    }
    function normalizeSiteData(raw) {
      const base = siteDefaults();
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
      const data = Object.assign(base, raw);
      data.settings = Object.assign(base.settings, raw.settings || {});
      ["members", "news", "events", "gallery"].forEach(function (key) {
        if (!Array.isArray(data[key])) data[key] = [];
      });
      return data;
    }
    function setText(id, value) {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    }
    function publishedNews() {
      return siteData.news.filter(function (item) {
        return item.published === true || item.published === "true";
      }).sort(function (a, b) {
        return String(b.date || b.createdAt || "").localeCompare(String(a.date || a.createdAt || ""));
      });
    }
    function newsIcon(category) {
      const icons = {
        "مخيمات": "i-tent", "تدريب": "i-medkit", "خدمة المجتمع": "i-hands",
        "رحلات": "i-map", "إنجازات": "i-award", "الفرقة": "i-flag"
      };
      return icons[category] || "i-news";
    }

    function renderNewsItems() {
      const grid = document.getElementById("newsGrid");
      if (!grid || !siteData) return;
      const items = publishedNews();
      const visible = newsExpanded ? items : items.slice(0, 3);
      const more = document.getElementById("moreNews");
      if (more) more.hidden = items.length <= 3;
      if (!visible.length) {
        grid.innerHTML = '<p class="empty-note">لا توجد أخبار منشورة بعد.</p>';
        return;
      }
      const thumbs = ["thumb-one", "thumb-two", "thumb-three", "thumb-four", "thumb-five", "thumb-six"];
      grid.innerHTML = visible.map(function (item, index) {
        return '<article class="news-card reveal is-visible">' +
          '<div class="news-thumb ' + thumbs[index % thumbs.length] + '"><svg class="icon"><use href="#' + newsIcon(item.category) + '"></use></svg>' +
          '<span class="news-date">' + esc(fmtDate(item.date)) + '</span></div>' +
          '<div class="news-body"><span class="news-cat">' + esc(item.category || "الفرقة") + '</span>' +
          '<h3>' + esc(item.title) + '</h3><p>' + esc(item.excerpt || "") + '</p>' +
          '<button class="news-read" type="button" data-news-open="' + esc(item.id) + '">اقرأ المزيد <svg class="icon"><use href="#i-arrow"></use></svg></button>' +
          '</div></article>';
      }).join("");
    }

    function renderPublicEvents() {
      const grid = document.getElementById("publicEventsGrid");
      if (!grid || !siteData) return;
      const today = new Date().toISOString().slice(0, 10);
      const items = siteData.events.filter(function (item) {
        return !item.date || String(item.date) >= today;
      }).sort(function (a, b) {
        return String(a.date || "").localeCompare(String(b.date || ""));
      });
      if (!items.length) {
        grid.innerHTML = '<p class="empty-note">لا توجد فعاليات قادمة مسجلة حالياً.</p>';
        return;
      }
      grid.innerHTML = items.map(function (item) {
        const status = item.status || "جاهزة";
        return '<article class="public-event-card reveal is-visible">' +
          '<div class="public-event-date">' + esc(fmtDate(item.date)) + '</div>' +
          '<div class="public-event-body"><h3>' + esc(item.title) + '</h3>' +
          '<p>' + esc(item.description || "لا يوجد وصف مضاف لهذه الفعالية.") + '</p>' +
          '<div class="public-event-meta"><span><svg class="icon"><use href="#i-pin"></use></svg> ' + esc(item.location || "—") + '</span>' +
          '<span><svg class="icon"><use href="#i-users"></use></svg> ' + esc(toLatinNumber(item.participants || 0)) + ' مشاركاً</span></div></div>' +
          '<span class="public-event-status">' + esc(status) + '</span></article>';
      }).join("");
    }

    function renderGallery() {
      const grid = document.getElementById("galleryGrid");
      if (!grid || !siteData) return;
      if (!siteData.gallery.length) {
        grid.innerHTML = '<p class="empty-note">لا توجد صور في المعرض بعد.</p>';
        return;
      }
      const tiles = ["tile-one", "tile-two", "tile-three", "tile-four", "tile-five", "tile-six"];
      const categoryIcons = { camp: "i-tent", trip: "i-map", service: "i-hands" };
      grid.innerHTML = siteData.gallery.map(function (item, index) {
        const media = item.image
          ? '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" decoding="async">'
          : '<svg class="icon"><use href="#' + (categoryIcons[item.category] || "i-image") + '"></use></svg>';
        return '<figure class="gallery-item ' + tiles[index % tiles.length] + (item.image ? " has-image" : "") + ' reveal is-visible" data-category="' + esc(item.category || "camp") + '">' +
          media + '<figcaption>' + esc(item.title) + '</figcaption></figure>';
      }).join("");
      applyGalleryFilter();
    }

    function renderStats() {
      if (!siteData) return;
      const members = siteData.members;
      const leaders = members.filter(function (item) {
        return LEADER_LABELS.some(function (label) { return String(item.role || "").includes(label); });
      }).length;
      setStat("statMembers", members.length);
      setStat("statLeaders", leaders);
      setStat("statEvents", siteData.events.length);
      setStat("statNews", publishedNews().length);
    }

    function renderSocialLink(id, url) {
      const element = document.getElementById(id);
      if (!element) return;
      if (url) {
        element.href = url;
        element.hidden = false;
      } else {
        element.hidden = true;
      }
    }
    function renderSettings() {
      if (!siteData) return;
      const settings = siteData.settings;
      setText("brandName", settings.groupName);
      setText("brandSubtitle", settings.schoolName);
      setText("heroPill", settings.groupName + " · " + settings.tagline);
      setText("heroBadge", settings.tagline);
      setText("aboutTitle", settings.groupName);
      if (settings.about) setText("aboutLead", settings.about);
      setText("footerBrand", settings.groupName);
      setText("footerTagline", settings.tagline);
      if (settings.about) setText("footerAbout", settings.about);
      setText("footerAddress", settings.address);
      setText("contactAddress", settings.address);
      setText("contactHours", settings.hours);
      setText("mapTitle", settings.schoolName);
      setText("mapSubtitle", settings.address);

      const email = settings.email || "whave0972@gmail.com";
      setText("footerEmailText", email);
      ["topEmail", "contactEmail", "footerEmail"].forEach(function (id) {
        const element = document.getElementById(id);
        if (element) element.href = "mailto:" + email;
      });
      const phone = settings.phone || "";
      setText("contactPhoneText", phone || "غير متوفر حالياً");
      ["topPhone", "contactPhone", "footerPhone"].forEach(function (id) {
        const element = document.getElementById(id);
        if (!element) return;
        if (phone) { element.href = "tel:" + phone.replace(/[^\d+]/g, ""); element.hidden = false; }
        else element.hidden = true;
      });
      const phoneRow = document.getElementById("footerPhoneRow");
      if (phoneRow) phoneRow.hidden = !phone;
      setText("footerPhoneText", phone);

      renderSocialLink("topInstagram", settings.instagram);
      renderSocialLink("footerInstagram", settings.instagram);
      renderSocialLink("topX", settings.x);
      renderSocialLink("footerX", settings.x);
      renderSocialLink("topSnap", settings.snapchat);
      renderSocialLink("footerSnap", settings.snapchat);

      const map = document.getElementById("mapFrame");
      if (map) {
        map.src = settings.mapUrl || ("https://www.google.com/maps?q=" + encodeURIComponent(settings.schoolName + " " + settings.address) + "&output=embed");
      }
    }
    function renderPublicData() {
      renderSettings();
      renderStats();
      renderNewsItems();
      renderPublicEvents();
      renderGallery();
    }
    async function loadPublicData() {
      try {
        const raw = localStorage.getItem(SITE_KEY);
        if (raw) siteData = normalizeSiteData(JSON.parse(raw));
      } catch (error) { /* تجاهل النسخة التالفة */ }
      renderPublicData();
      if (!HAS_SERVER_API) return;
      try {
        const response = await fetch("/api/site-data");
        const result = await response.json();
        if (!response.ok || !result.ok) return;
        siteData = normalizeSiteData(result.data);
        try { localStorage.setItem(SITE_KEY, JSON.stringify(siteData)); } catch (error) { /* تجاهل */ }
        renderPublicData();
      } catch (error) { /* السيرفر غير شغال؛ نعرض النسخة المحلية */ }
    }

    /* ---------- نافذة قراءة الخبر ---------- */
    const newsModal = document.getElementById("newsModal");
    function openNewsModal(id) {
      if (!newsModal || !siteData) return;
      const item = siteData.news.find(function (entry) { return entry.id === id; });
      if (!item) return;
      setText("modalCategory", item.category || "الفرقة");
      setText("modalTitle", item.title);
      setText("modalDate", fmtDate(item.date));
      setText("modalBody", item.body || item.excerpt || "لا يوجد تفاصيل إضافية لهذا الخبر.");
      newsModal.hidden = false;
      document.body.style.overflow = "hidden";
      const close = newsModal.querySelector(".news-modal-close");
      if (close) close.focus();
    }
    function closeNewsModal() {
      if (!newsModal || newsModal.hidden) return;
      newsModal.hidden = true;
      document.body.style.overflow = "";
    }
    document.addEventListener("click", function (event) {
      const open = event.target.closest("[data-news-open]");
      if (open) { openNewsModal(open.dataset.newsOpen); return; }
      if (event.target.closest("[data-close-news]")) closeNewsModal();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNewsModal();
    });

    /* ---------- عرض كل الأخبار ---------- */
    let newsExpanded = false;
    const moreNews = document.getElementById("moreNews");
    if (moreNews) {
      moreNews.addEventListener("click", function () {
        newsExpanded = !newsExpanded;
        renderNewsItems();
      });
    }

    /* ---------- تصفية المعرض ---------- */
    const filterButtons = document.querySelectorAll("#galleryFilters .filter-btn");
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (btn) { btn.classList.remove("is-active"); });
        button.classList.add("is-active");
        applyGalleryFilter();
      });
    });
    function applyGalleryFilter() {
      const active = document.querySelector("#galleryFilters .filter-btn.is-active");
      const filter = active ? active.dataset.filter : "all";
      document.querySelectorAll("#galleryGrid .gallery-item").forEach(function (item) {
        item.classList.toggle("is-filtered", filter !== "all" && item.dataset.category !== filter);
      });
    }

    /* ---------- نموذج الانضمام ---------- */
    const form = document.getElementById("joinForm");
    const formSuccess = document.getElementById("formSuccess");
    const formError = document.getElementById("formError");
    const PENDING_KEY = "makkah_scouts_trial_pending_requests";

    function pendingRequests() {
      try {
        const raw = localStorage.getItem(PENDING_KEY);
        const items = raw ? JSON.parse(raw) : [];
        return Array.isArray(items) ? items : [];
      } catch (error) { return []; }
    }
    async function flushPendingRequests() {
      if (!HAS_SERVER_API) return;
      try {
        const config = await fetch("/api/config");
        if (!config.ok) return;
        const queue = pendingRequests();
        if (!queue.length) return;
        const left = [];
        for (const item of queue) {
          try {
            const response = await fetch("/api/join-requests", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(item)
            });
            if (!response.ok) left.push(item);
          } catch (error) { left.push(item); }
        }
        localStorage.setItem(PENDING_KEY, JSON.stringify(left));
      } catch (error) { /* السيرفر غير شغال */ }
    }
    flushPendingRequests();

    if (form) {
      const submitBtn = form.querySelector('button[type="submit"]');
      form.addEventListener("submit", async function (event) {
        event.preventDefault();
        let valid = true;
        let firstInvalid = null;

        const required = form.querySelectorAll("[required]");
        required.forEach(function (field) {
          const ok = field.checkValidity();
          field.classList.toggle("is-invalid", !ok);
          if (!ok && !firstInvalid) firstInvalid = field;
          if (!ok) valid = false;
        });

        const email = form.querySelector('input[type="email"]');
        if (email && email.value.trim() && !email.checkValidity()) {
          email.classList.add("is-invalid");
          if (!firstInvalid) firstInvalid = email;
          valid = false;
        }
        if (!valid) {
          showToast("يرجى تعبئة الحقول المطلوبة بشكل صحيح.");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const payload = {
          name: form.elements.name.value.trim(),
          grade: form.elements.grade.value.trim(),
          phone: form.elements.phone.value.trim(),
          email: form.elements.email.value.trim(),
          username: form.elements.username.value.trim(),
          password: form.elements.password.value,
          unit: form.elements.unit.value,
          requestedRank: form.elements.requestedRank.value,
          message: form.elements.message.value.trim()
        };

        if (formError) formError.hidden = true;
        if (submitBtn) submitBtn.disabled = true;
        try {
          if (!HAS_SERVER_API) {
            const queue = pendingRequests();
            queue.unshift(Object.assign({ id: "local-" + Date.now(), createdAt: new Date().toISOString() }, payload));
            try { localStorage.setItem(PENDING_KEY, JSON.stringify(queue)); } catch (e) { /* تجاهل */ }
            if (formSuccess) {
              formSuccess.textContent = "تم استلام طلبك في النسخة التجريبية، وسيظهر للقادة عند اعتماد النسخة الرسمية.";
              formSuccess.hidden = false;
              formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            showToast("تم إرسال طلبك.");
            form.reset();
            required.forEach(function (field) { field.classList.remove("is-invalid"); });
            return;
          }
          const response = await fetch("/api/join-requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const result = await response.json().catch(function () { return {}; });
          if (!response.ok || !result.ok) throw new Error(result.error || "تعذّر إرسال الطلب");
          if (formSuccess) {
            formSuccess.textContent = "وصل طلبك للقادة، وسيصلك إيميل عند الموافقة بإذن الله.";
            formSuccess.hidden = false;
            formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          showToast("تم إرسال طلبك بنجاح.");
          form.reset();
          required.forEach(function (field) { field.classList.remove("is-invalid"); });
        } catch (error) {
          const queue = pendingRequests();
          queue.unshift(Object.assign({ id: "local-" + Date.now(), createdAt: new Date().toISOString() }, payload));
          try { localStorage.setItem(PENDING_KEY, JSON.stringify(queue)); } catch (e) { /* تجاهل */ }
          if (formError) {
            formError.textContent = "السيرفر غير شغال حالياً؛ حفظنا طلبك وسيُرسل تلقائياً عند تشغيله.";
            formError.hidden = false;
          }
          showToast("حُفظ طلبك محلياً حتى يشتغل السيرفر.");
          form.reset();
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });

      form.addEventListener("input", function (event) {
        if (event.target.classList) event.target.classList.remove("is-invalid");
        if (formError) formError.hidden = true;
      });
    }

    /* ---------- العودة للأعلى ---------- */
    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      });
    }

    /* ---------- سنة حقوق النشر ---------- */
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    loadPublicData();
  });
})();
