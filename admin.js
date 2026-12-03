/* =========================================================
   كشافة مكة الثانوية - صفحة الدخول ولوحة التحكم
   ========================================================= */
(function () {
  "use strict";

  /* على الاستضافة الثابتة (GitHub Pages) لا يوجد سيرفر API؛ نتجاوز طلبات الشبكة
     الفاشلة ونعتمد على البيانات المحلية مباشرة، فيكون الحفظ والإرسال أسرع بلا أخطاء 404. */
  var HAS_SERVER_API = !/(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$|^0\.0\.0\.0$|^\[::1\]$/i.test(location.hostname) && location.protocol !== "file:";

  const SPRITE = `
  <svg class="svg-sprite" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <symbol id="i-emblem" viewBox="0 0 64 64"><path d="M32 3c3.5 5.5 5.3 11 5 16.5 4.7-4.7 10.3-7 16.8-7-1 6.8-3.6 12.6-8 17.4 3.8 1.9 7.3 5.2 10.2 10-6.7 2.3-13.2 1.4-19-2.6-.6 7.6-2.5 14.3-5 22.7-2.5-8.4-4.4-15.1-5-22.7-5.8 4-12.3 4.9-19 2.6 2.9-4.8 6.4-8.1 10.2-10-4.4-4.8-7-10.6-8-17.4 6.5 0 12.1 2.3 16.8 7C26.7 14 28.5 8.5 32 3z" fill="currentColor"/><circle cx="32" cy="30" r="5.5" fill="#fff" opacity=".9"/><path d="M28 49h8l-4 12z" fill="currentColor"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M13 5 20 12l-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6L13 5z"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><path d="M9 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm7 1a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM2 20c0-3.3 3.1-6 7-6s7 2.7 7 6H2zm15.5-5c2.5.6 4.5 2.5 4.5 5h-4c0-1.8-.7-3.5-2-4.7.5-.1 1-.3 1.5-.3z"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M12 2 2 11h3v11h6v-7h2v7h6V11h3L12 2z"/></symbol>
    <symbol id="i-news" viewBox="0 0 24 24"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 4v2h12V7H6zm0 4v2h12v-2H6zm0 4v2h8v-2H6z"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><path d="M7 2h2v3h6V2h2v3h3a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3V2zm11 7H6v10h12V9z"/></symbol>
    <symbol id="i-image" viewBox="0 0 24 24"><path d="M3 4h18v16H3V4zm2 2v10.6l5-5 3 3 4-4V6H5zm11 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/></symbol>
    <symbol id="i-tools" viewBox="0 0 24 24"><path d="M14.7 2a5.5 5.5 0 0 0-4.5 8.7L2 18.9 5.1 22l8.2-8.2A5.5 5.5 0 0 0 22 9.3l-3.5 3.5-3.6-.8-.8-3.6L17.6 5A5.5 5.5 0 0 0 14.7 2z"/></symbol>
    <symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 2h2v20H5zM8 3h12l-3 5 3 5H8z"/></symbol>
    <symbol id="i-award" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 4.9 12L18 22l-6-3-6 3 1.1-8A7 7 0 0 1 12 2zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></symbol>
    <symbol id="i-logout" viewBox="0 0 24 24"><path d="M10 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7v-2h7V5h-7V3zM8 8l5 4-5 4V8zM2 11h9v2H2z"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5l-8-3zm0 2.2 6 2.3V11c0 4-2.5 7.4-6 8.8-3.5-1.4-6-4.8-6-8.8V6.5l6-2.3z"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4 6.4 5z"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m9.5 17-5-5 1.5-1.5 3.5 3.5 9-9L20 7 9.5 17z"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3z"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4z"/></symbol>
  </svg>`;

  document.addEventListener("DOMContentLoaded", function () {
    document.body.insertAdjacentHTML("afterbegin", SPRITE);

    /* ---------- انتقال سلس بين الصفحات ---------- */
    const fade = document.createElement("div");
    fade.className = "page-fade";
    document.body.appendChild(fade);
    document.body.classList.add("is-entering");
    setTimeout(function () { document.body.classList.remove("is-entering"); }, 460);
    window.addEventListener("pageshow", function (event) {
      if (event.persisted) document.body.classList.remove("is-leaving");
    });
    function goTo(url, replace) {
      if (window.APP_BASE && /^\?page=/.test(url)) {
        const target = window.APP_BASE + url;
        if (replace) window.top.location.replace(target);
        else window.top.location.href = target;
        return;
      }
      if (document.body.classList.contains("is-leaving")) return;
      document.body.classList.add("is-leaving");
      setTimeout(function () {
        if (replace) location.replace(url);
        else location.href = url;
      }, 250);
    }
    document.addEventListener("click", function (event) {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#" || link.target === "_blank" ||
          link.hasAttribute("download") || /^(https?:|mailto:|tel:)/i.test(href)) return;
      if (!(/\.html(\?|$)/i.test(href) || (window.APP_BASE && /^\?page=/.test(href)))) return;
      event.preventDefault();
      goTo(href, false);
    });

    const STORAGE_KEY = "makkah_scouts_trial_admin";
    const ACCOUNTS_KEY = "makkah_scouts_trial_accounts";
    const PENDING_KEY = "makkah_scouts_trial_pending_login";
    const ADMIN_USER = "admin";
    const ADMIN_PASS = "1234";
    const ROLE_LABELS = {
      leader: "قائد الفرقة",
      deputy: "نائب القائد",
      sergeant: "عريف أول",
      patrol_leader: "عريف",
      scout: "كشاف"
    };
    const LEADER_ROLES = ["leader", "deputy", "sergeant", "patrol_leader"];
    const ROLE_DESCRIPTIONS = {
      leader: "قائد الفرقة: صلاحية كاملة، يشرف على كل الأقسام ويشارك في شات المسؤولين.",
      deputy: "نائب القائد: يعاون القائد ويشارك في شات المسؤولين.",
      sergeant: "عريف أول: يقود مجموعة وحدات ويشارك في شات المسؤولين.",
      patrol_leader: "عريف: يقود طليعة ويشارك في شات المسؤولين.",
      scout: "كشاف: يشارك في شات الكشافة العام ويمكنه متابعة الفرقة."
    };
    function hashPassword(value) {
      let hash = 5381;
      const text = String(value);
      for (let i = 0; i < text.length; i++) hash = ((hash << 5) + hash) ^ text.charCodeAt(i);
      return (hash >>> 0).toString(36);
    }
    function getAccounts() {
      try {
        const raw = localStorage.getItem(ACCOUNTS_KEY);
        const accounts = raw ? JSON.parse(raw) : [];
        return Array.isArray(accounts) ? accounts : [];
      } catch (e) { return []; }
    }
    let globalToastTimer;
    function toastMessage(message) {
      const box = document.getElementById("dashToast");
      if (!box) return;
      box.textContent = message;
      box.classList.add("is-visible");
      clearTimeout(globalToastTimer);
      globalToastTimer = setTimeout(function () { box.classList.remove("is-visible"); }, 3200);
    }

    function readSession() {
      let raw = null;
      try { raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
      if (!raw) return null;
      try {
        const data = JSON.parse(raw);
        if (data && data.user) return data;
      } catch (e) { /* جلسة قديمة بصيغة نصية */ }
      return { user: raw, role: "leader" };
    }
    function writeSession(data, remember) {
      const raw = JSON.stringify(data);
      try {
        if (remember) localStorage.setItem(STORAGE_KEY, raw);
        else sessionStorage.setItem(STORAGE_KEY, raw);
      } catch (e) { /* المتصفح قد يمنع التخزين */ }
    }
    function clearSession() {
      try { sessionStorage.removeItem(STORAGE_KEY); localStorage.removeItem(STORAGE_KEY); } catch (e) { /* تجاهل */ }
    }

    /* ---------- صفحة إنشاء الحساب ---------- */
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
      const roleSelect = document.getElementById("signupRole");
      const roleHint = document.getElementById("roleHint");
      const signupError = document.getElementById("signupError");

      function showSignupError(message) {
        if (!signupError) return;
        signupError.textContent = message;
        signupError.hidden = false;
      }
      function updateRoleHint() {
        if (!roleHint || !roleSelect) return;
        roleHint.textContent = ROLE_DESCRIPTIONS[roleSelect.value] || "اختر رتبة لمعرفة صلاحياتك في الفرقة.";
      }
      if (roleSelect) {
        roleSelect.addEventListener("change", updateRoleHint);
        updateRoleHint();
      }
      signupForm.addEventListener("input", function () { if (signupError) signupError.hidden = true; });
      signupForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (signupError) signupError.hidden = true;

        const name = signupForm.elements.name.value.trim();
        const username = signupForm.elements.username.value.trim();
        const role = signupForm.elements.role.value;
        const password = signupForm.elements.password.value;
        const confirm = signupForm.elements.confirm.value;

        if (!name || !username || !role || !password || !confirm) {
          showSignupError("يرجى تعبئة كل الحقول.");
          return;
        }
        if (username.toLowerCase() === ADMIN_USER.toLowerCase() || getAccounts().some(function (account) {
          return String(account.username).toLowerCase() === username.toLowerCase();
        })) {
          showSignupError("اسم المستخدم مستخدم بالفعل، اختر اسماً آخر.");
          return;
        }
        if (password.length < 4) {
          showSignupError("كلمة المرور يجب أن تكون 4 أحرف على الأقل.");
          return;
        }
        if (password !== confirm) {
          showSignupError("تأكيد كلمة المرور غير مطابق.");
          return;
        }

        const accounts = getAccounts();
        accounts.push({
          name: name,
          username: username,
          role: role,
          passwordHash: hashPassword(password),
          createdAt: new Date().toISOString()
        });
        try {
          localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
        } catch (e) {
          showSignupError("تعذّر حفظ الحساب في المتصفح.");
          return;
        }
        toastMessage("تم إنشاء حسابك، سجّل الدخول الآن.");
        goTo("login.html", true);
      });
      return;
    }

    /* ---------- صفحة الدخول ---------- */
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      if (readSession()) { goTo("dashboard.html", true); return; }

      const errorBox = document.getElementById("loginError");
      loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const username = loginForm.elements.username.value.trim();
        const password = loginForm.elements.password.value;
        const remember = loginForm.elements.remember.checked;

        /* على Apps Script: نحفظ بيانات الدخول وننتقل للوحة فوراً، ثم تتحقق اللوحة من السيرفر */
        if (window.APP_BASE) {
          try { localStorage.setItem(PENDING_KEY, JSON.stringify({ username: username, password: password, remember: remember })); } catch (error) { /* تجاهل */ }
          window.top.location.replace(window.APP_BASE + "?page=dashboard");
          return;
        }

        /* الدخول عبر السيرفر أولاً حتى يعمل الحساب المقبول من أي جهاز */
        if (HAS_SERVER_API) {
        try {
          const response = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: username, password: password })
          });
          if (response.ok) {
            const account = await response.json();
            if (account && account.ok) {
              if (account.fromServer) {
                const accounts = getAccounts();
                if (!accounts.some(function (item) { return String(item.username).toLowerCase() === username.toLowerCase(); })) {
                  accounts.push({
                    name: account.name, username: account.user || account.username, role: account.role,
                    passwordHash: hashPassword(password), createdAt: new Date().toISOString()
                  });
                  try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); } catch (error) { /* تجاهل */ }
                }
              }
              writeSession({ user: account.user, name: account.name, role: account.role }, remember);
              goTo("dashboard.html", true);
              return;
            }
          }
        } catch (error) { /* السيرفر غير شغال، نكمل بالحسابات المحلية */ }
        }

        const account = getAccounts().find(function (item) {
          return String(item.username).toLowerCase() === username.toLowerCase();
        });

        if (account) {
          if (account.passwordHash !== hashPassword(password)) {
            if (errorBox) errorBox.textContent = "كلمة المرور غير صحيحة، حاول مرة أخرى.";
            if (errorBox) errorBox.hidden = false;
            loginForm.classList.add("shake");
            setTimeout(function () { loginForm.classList.remove("shake"); }, 500);
            return;
          }
          writeSession({ user: account.username, name: account.name, role: account.role }, remember);
          goTo("dashboard.html", true);
        } else if (username === ADMIN_USER && password === ADMIN_PASS) {
          writeSession({ user: username, role: "leader" }, remember);
          goTo("dashboard.html", true);
        } else {
          if (errorBox) errorBox.textContent = "بيانات الدخول غير صحيحة، حاول مرة أخرى.";
          if (errorBox) errorBox.hidden = false;
          loginForm.classList.add("shake");
          setTimeout(function () { loginForm.classList.remove("shake"); }, 500);
        }
      });
      loginForm.addEventListener("input", function () { if (errorBox) errorBox.hidden = true; });
      return;
    }

    /* ---------- لوحة التحكم ---------- */
    const app = document.getElementById("dashboardApp");
    if (!app) return;

    async function bootWithPendingLogin() {
      let session = readSession();
      if (window.APP_BASE) {
        let pending = null;
        try { pending = JSON.parse(localStorage.getItem(PENDING_KEY) || "null"); } catch (error) { /* تجاهل */ }
        if (pending && pending.username && pending.password) {
          try { localStorage.removeItem(PENDING_KEY); } catch (error) { /* تجاهل */ }
          try {
            const response = await fetch("/api/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ username: pending.username, password: pending.password })
            });
            const account = await response.json();
            if (account && account.ok) {
              writeSession({ user: account.user, name: account.name, role: account.role }, !!pending.remember);
              session = readSession();
            }
          } catch (error) { /* السيرفر غير متاح، نكمل بالجلسة المحلية */ }
        }
      }
      if (!session) { goTo("login.html", true); return; }
      bootDashboard(session);
    }

    function bootDashboard(session) {
    const role = LEADER_ROLES.includes(session.role) ? session.role : "scout";
    const isEditor = LEADER_ROLES.includes(role);
    const canSettings = String(session.user).toLowerCase() === ADMIN_USER.toLowerCase() || role === "leader" || role === "deputy";
    const DEVELOPER_LABEL = "مطور الموقع | عصام فهد الصبحي";
    function displayRole() {
      if (String(session.user).toLowerCase() === ADMIN_USER.toLowerCase()) return DEVELOPER_LABEL;
      return ROLE_LABELS[role] || "كشاف";
    }

    const roleLabel = document.getElementById("dashRole");
    if (roleLabel) roleLabel.textContent = displayRole();
    const dashUserName = document.getElementById("dashUserName");
    if (dashUserName && session.name) dashUserName.textContent = session.name;

    if (!isEditor) {
      document.body.classList.add("is-readonly");
      document.querySelectorAll("[data-leader-only]").forEach(function (el) { el.hidden = true; });
    }
    if (!canSettings) {
      document.querySelectorAll('.side-link[data-view="settings"]').forEach(function (el) { el.hidden = true; });
      document.querySelectorAll('.dash-view[data-view="settings"]').forEach(function (el) { el.hidden = true; });
      document.querySelectorAll("#settingsForm input, #settingsForm textarea, #settingsForm select").forEach(function (el) { el.disabled = true; });
    }

    const toast = document.getElementById("dashToast");
    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("is-visible");
      clearTimeout(showToast.timer);
      showToast.timer = setTimeout(function () { toast.classList.remove("is-visible"); }, 3000);
    }

    const userLabel = document.getElementById("dashUserName");
    if (userLabel) userLabel.textContent = session.name || session.user;

    /* ---------- ربط السيرفر ---------- */
    const TOKEN_KEY = "makkah_scouts_trial_server_token";
    const DEFAULT_SERVER_TOKEN = "makkah-scouts-2026-9d4f2b";
    function ensureServerToken() {
      try {
        if (!localStorage.getItem(TOKEN_KEY)) localStorage.setItem(TOKEN_KEY, DEFAULT_SERVER_TOKEN);
      } catch (error) { /* المتصفح قد يمنع التخزين */ }
    }
    function getServerToken() {
      try { return localStorage.getItem(TOKEN_KEY) || DEFAULT_SERVER_TOKEN; } catch (error) { return DEFAULT_SERVER_TOKEN; }
    }
    ensureServerToken();
    function apiHeaders(withJson) {
      const headers = withJson ? { "Content-Type": "application/json" } : {};
      const token = getServerToken();
      if (token) headers.Authorization = "Bearer " + token;
      return headers;
    }
    async function apiRequest(path, options) {
      if (!HAS_SERVER_API) throw new Error("offline");
      const settings = options || {};
      const response = await fetch(path, Object.assign({ headers: apiHeaders(!!settings.body) }, settings));
      let data = {};
      try { data = await response.json(); } catch (error) { /* استجابة غير JSON */ }
      if (!response.ok || !data.ok) throw new Error(data.error || "تعذّر الاتصال بالسيرفر");
      return data;
    }
    const serverTokenInput = document.getElementById("serverToken");
    if (serverTokenInput) {
      serverTokenInput.value = getServerToken();
      serverTokenInput.addEventListener("input", function () {
        try { localStorage.setItem(TOKEN_KEY, serverTokenInput.value.trim()); } catch (error) { /* تجاهل */ }
      });
    }

    const titles = {
      overview: ["نظرة عامة", "مرحباً بعودتك، إليك ملخص نشاط الفرقة."],
      members: ["الأعضاء", "إدارة أسماء الكشافة ووحداتهم وبيانات تواصلهم."],
      news: ["الأخبار", "إضافة وتعديل الأخبار والفعاليات المنشورة في الموقع."],
      events: ["الفعاليات", "جدول المخيمات والرحلات والخدمات القادمة."],
      gallery: ["المعرض", "تنظيم صور الفرقة ومعرض المخيمات والرحلات."],
      settings: ["الإعدادات", "تعديل بيانات المدرسة والفرقة ووسائل التواصل."],
      profile: ["الملف الشخصي", "عدّل اسمك وصورتك التي تظهر لك وللأعضاء في الشات."],
      joinRequests: ["طلبات الانضمام", "مراجعة الطلبات والموافقة وتحديد الرتب."],
      reports: ["التقارير", "إنشاء ومتابعة التقارير الدورية للفرقة."],
      attendance: ["التحضير", "تسجيل حضور الكشافة في الاجتماعات والأنشطة."],
      leadersChat: ["شات المسؤولين", "محادثة خاصة بالقائد ونائبه والعرفاء."],
      scoutsChat: ["شات الكشافة", "محادثة عامة يشارك فيها جميع أعضاء الفرقة."],
      notifications: ["التنبيهات", "إرسال ومتابعة التنبيهات للكشافة."],
      patrols: ["الطلائع", "إدارة الطلائع وقادتها وأعضائها."],
      evaluation: ["التقييم الكشفي", "تقييم مهارات الكشافة وتقدمهم."],
      notes: ["ملاحظات الكشافة", "سجل ملاحظات القادة على الأداء والسلوك."]
    };

    const sideLinks = document.querySelectorAll(".side-link[data-view]");
    const views = document.querySelectorAll(".dash-view");
    const viewTitle = document.getElementById("viewTitle");
    const viewSubtitle = document.getElementById("viewSubtitle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("dashOverlay");
    const menuToggle = document.getElementById("dashMenuToggle");

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove("is-open");
      if (overlay) overlay.classList.remove("is-visible");
    }

    let viewTimer;
    sideLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        const view = link.dataset.view;
        if (link.classList.contains("is-active")) { closeSidebar(); return; }
        const current = document.querySelector(".dash-view.is-active");
        if (current) current.classList.add("is-switching-out");
        clearTimeout(viewTimer);
        viewTimer = setTimeout(function () {
          views.forEach(function (section) {
            section.classList.remove("is-active", "is-switching-out");
          });
          sideLinks.forEach(function (item) { item.classList.toggle("is-active", item === link); });
          const target = document.querySelector('.dash-view[data-view="' + view + '"]');
          if (target) target.classList.add("is-active");
          if (titles[view]) {
            if (viewTitle) viewTitle.textContent = titles[view][0];
            if (viewSubtitle) viewSubtitle.textContent = titles[view][1];
          }
          const content = document.querySelector(".dash-content");
          if (content) content.scrollTo({ top: 0, behavior: "smooth" });
        }, 140);
        closeSidebar();
      });
    });

    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        if (sidebar) sidebar.classList.toggle("is-open");
        if (overlay) overlay.classList.toggle("is-visible");
      });
    }
    if (overlay) overlay.addEventListener("click", closeSidebar);
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeSidebar(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) closeSidebar(); });

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        clearSession();
        goTo("login.html", true);
      });
    }

    /* =======================================================
       وحدات إضافية: تقارير، تحضير، شات، تنبيهات، طلائع، تقييم، ملاحظات
       ======================================================= */
    function esc(value) {
      return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
        return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
      });
    }
    function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
    function today() { return new Date().toISOString().slice(0, 10); }
    function fmtDate(value) {
      if (!value) return "";
      const date = new Date(value);
      if (isNaN(date.getTime())) return value;
      return new Intl.DateTimeFormat("ar-EG-u-nu-latn-ca-gregory", { day: "numeric", month: "long", year: "numeric" }).format(date);
    }
    function nowTime() { return new Intl.DateTimeFormat("ar-EG-u-nu-latn", { hour: "2-digit", minute: "2-digit" }).format(new Date()); }
    function toLatinNumber(value) {
      return String(value).replace(/[\u0660-\u0669]/g, function (digit) { return String(digit.charCodeAt(0) - 0x0660); });
    }

    const TYPE_LABELS = { activity: "نشاط", monthly: "شهري", event: "فعالية", service: "خدمة مجتمع" };
    const NOTE_LABELS = { positive: "إيجابي", develop: "تطويري", general: "عام" };

    /* ---------- بيانات الموقع المشتركة (سيرفر + نسخة محلية) ---------- */
    const SITE_KEY = "makkah_scouts_trial_site";
    let siteData = null;
    let localRevision = 0;
    let commitQueue = Promise.resolve();
    function siteDefaults() {
      return {
        settings: {
          schoolName: "مدرسة مكة الثانوية", groupName: "كشافة مكة الثانوية",
          tagline: "كن مستعداً", phone: "", email: "whave0972@gmail.com",
          address: "مكة المكرمة، المملكة العربية السعودية",
          hours: "الأحد إلى الخميس، من 8:00 صباحاً حتى 2:00 ظهراً",
          about: "", mapUrl: "", instagram: "", x: "", snapchat: ""
        },
        members: [], news: [], events: [], gallery: [], reports: [],
        attendance: {}, chats: { leaders: [], scouts: [] },
        notifications: [], patrols: [], evaluation: [], notes: [], profiles: {}
      };
    }
    function normalizeSiteData(raw) {
      const base = siteDefaults();
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
      const data = Object.assign(base, raw);
      data.settings = Object.assign(base.settings, raw.settings || {});
      ["members", "news", "events", "gallery", "reports", "notifications", "patrols", "evaluation", "notes"].forEach(function (key) {
        if (!Array.isArray(data[key])) data[key] = [];
      });
      data.attendance = data.attendance && typeof data.attendance === "object" ? data.attendance : {};
      data.profiles = data.profiles && typeof data.profiles === "object" && !Array.isArray(data.profiles) ? data.profiles : {};
      data.chats = {
        leaders: Array.isArray(data.chats && data.chats.leaders) ? data.chats.leaders : [],
        scouts: Array.isArray(data.chats && data.chats.scouts) ? data.chats.scouts : []
      };
      return data;
    }
    function localSiteData() {
      try {
        const raw = localStorage.getItem(SITE_KEY);
        return normalizeSiteData(raw ? JSON.parse(raw) : null);
      } catch (error) { return siteDefaults(); }
    }
    function cacheSiteData() {
      try { localStorage.setItem(SITE_KEY, JSON.stringify(siteData)); } catch (error) { /* تجاهل */ }
    }
    async function initSiteData() {
      siteData = localSiteData();
      const revisionAtStart = localRevision;
      try {
        const data = await apiRequest("/api/site-data");
        /* إذا حصل تعديل محلي أثناء جلب البيانات لا نستبدل النسخة الأحدث بنسخة قديمة */
        if (revisionAtStart !== localRevision) return;
        siteData = normalizeSiteData(data.data);
        cacheSiteData();
      } catch (error) { /* السيرفر غير شغال، نستخدم النسخة المحلية */ }
    }
    function commitSiteData(message) {
      localRevision += 1;
      cacheSiteData();
      /* نسخة ثابتة من الحالة وقت الحفظ، وإرسال متسلسل حتى لا تتقدم حفظة على أخرى */
      const snapshot = JSON.stringify(siteData);
      commitQueue = commitQueue.then(function () {
        return apiRequest("/api/site-data", { method: "PUT", body: snapshot });
      }).then(function () {
        if (message) showToast(message + " على السيرفر.");
        return true;
      }).catch(function (error) {
        if (message) {
          const tokenProblem = /رمز السيرفر/.test(error.message || "");
          showToast(tokenProblem
            ? "تعذّر الحفظ: تحقق من رمز السيرفر في الإعدادات."
            : message + " محلياً فقط؛ السيرفر غير متصل.");
        }
        return false;
      });
      return commitQueue;
    }
    function siteList(key) { return siteData && Array.isArray(siteData[key]) ? siteData[key] : []; }
    function memberList() { return siteList("members"); }
    function memberNames() { return memberList().map(function (item) { return item.name; }); }

    /* ---------- الملف الشخصي للمستخدم الحالي ---------- */
    function profileKey(username) { return String(username || "").trim().toLowerCase(); }
    function getProfile(username) {
      const key = profileKey(username);
      return (siteData && siteData.profiles && siteData.profiles[key]) || {};
    }
    function displayName() {
      const profile = getProfile(session.user);
      return profile.name || session.name || session.user;
    }
    function applyProfile() {
      const profile = getProfile(session.user);
      const name = displayName();
      const headerName = document.getElementById("dashUserName");
      if (headerName) headerName.textContent = name;
      const previewName = document.getElementById("profilePreviewName");
      if (previewName) previewName.textContent = name;
      const previewRole = document.getElementById("profilePreviewRole");
      if (previewRole) previewRole.textContent = displayRole();
      const avatarMarkup = function (altText) {
        return profile.photo
          ? '<img src="' + esc(profile.photo) + '" alt="' + esc(altText) + '" />'
          : '<svg class="icon"><use href="#i-users"></use></svg>';
      };
      const headerAvatar = document.getElementById("dashUserAvatar");
      if (headerAvatar) {
        headerAvatar.innerHTML = avatarMarkup("");
        headerAvatar.classList.toggle("has-photo", !!profile.photo);
      }
      const previewAvatar = document.getElementById("profileAvatar");
      if (previewAvatar) {
        previewAvatar.innerHTML = avatarMarkup("صورة الملف الشخصي");
        previewAvatar.classList.toggle("has-photo", !!profile.photo);
      }
      const nameInput = document.getElementById("profileName");
      if (nameInput && !nameInput.value) nameInput.value = name;
      const sizeInput = document.getElementById("profileAvatarSize");
      if (sizeInput) sizeInput.value = ["sm", "md", "lg"].includes(profile.avatarSize) ? profile.avatarSize : "md";
    }

    function bindToggle(buttonId, formId) {
      const button = document.getElementById(buttonId);
      const form = document.getElementById(formId);
      if (!button || !form) return;
      button.addEventListener("click", function () {
        form.hidden = !form.hidden;
        if (!form.hidden) {
          const first = form.querySelector("input, select, textarea");
          if (first) first.focus();
        }
      });
    }

    /* ---------- التقارير ---------- */
    function renderReports() {
      const list = document.getElementById("reportsList");
      if (!list) return;
      const items = siteList("reports");
      if (!items.length) { list.innerHTML = '<p class="empty-note">لا توجد تقارير بعد.</p>'; return; }
      list.innerHTML = items.map(function (item) {
        return '<div class="item-row"><span class="item-icon green"><svg class="icon"><use href="#i-news"></use></svg></span>' +
          '<div class="item-body"><strong>' + esc(item.title) + '</strong><p>' + esc(item.details || "لا توجد تفاصيل") + '</p>' +
          '<small>' + esc(item.type) + ' · ' + esc(fmtDate(item.date)) + ' · ' + esc(item.author || "") + '</small></div>' +
          '<div class="item-meta"><button class="text-btn danger edit-control" type="button" data-del-report="' + esc(item.id) + '">حذف</button></div></div>';
      }).join("");
      list.querySelectorAll("[data-del-report]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.dataset.delReport;
          siteData.reports = siteList("reports").filter(function (item) { return item.id !== id; });
          commitSiteData("تم حذف التقرير");
          renderReports();
        });
      });
    }
    bindToggle("toggleReportForm", "reportForm");
    const reportForm = document.getElementById("reportForm");
    if (reportForm) {
      reportForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = new FormData(reportForm);
        const items = siteList("reports");
        items.unshift({
          id: uid(), title: String(data.get("title") || "").trim(),
          type: TYPE_LABELS[data.get("type")] || "عام", date: data.get("date"),
          details: String(data.get("details") || "").trim(), author: displayRole()
        });
        siteData.reports = items;
        const saved = await commitSiteData("تم حفظ التقرير");
        reportForm.reset(); reportForm.hidden = true; renderReports();
        if (!saved) showToast("تعذّر حفظ التقرير على السيرفر.");
      });
    }

    /* ---------- التحضير ---------- */
    function activityNames() {
      return ["نشاط عام"].concat(siteList("events").map(function (item) { return item.title; }));
    }
    function renderActivityOptions() {
      const select = document.getElementById("attendanceActivity");
      if (!select) return;
      const current = select.value;
      select.innerHTML = activityNames().map(function (name) {
        return '<option value="' + esc(name) + '">' + esc(name) + '</option>';
      }).join("");
      if (activityNames().includes(current)) select.value = current;
    }
    function attendanceActivity() {
      const select = document.getElementById("attendanceActivity");
      return select ? select.value : "نشاط عام";
    }
    function updateAttendanceSummary() {
      const summary = document.getElementById("attendanceSummary");
      if (!summary) return;
      const checked = document.querySelectorAll("#attendanceList input:checked").length;
      summary.textContent = "الحاضرون: " + toLatinNumber(checked) + " من " + toLatinNumber(memberNames().length) + " كشافاً";
    }
    function renderAttendance() {
      const list = document.getElementById("attendanceList");
      if (!list) return;
      const saved = siteData && siteData.attendance ? siteData.attendance : {};
      const present = saved[attendanceActivity()] || [];
      const members = memberList();
      if (!members.length) {
        list.innerHTML = '<p class="empty-note">أضف الكشافة من قسم الأعضاء أولاً لتسجيل التحضير.</p>';
      } else {
        list.innerHTML = members.map(function (member) {
          return '<label class="attendance-row"><input type="checkbox" value="' + esc(member.name) + '"' + (present.includes(member.name) ? " checked" : "") + (isEditor ? "" : " disabled") + '><span>' + esc(member.name) + '</span><small>' + esc(member.unit) + '</small></label>';
        }).join("");
        list.querySelectorAll("input").forEach(function (input) { input.addEventListener("change", updateAttendanceSummary); });
      }
      updateAttendanceSummary();
    }
    const activitySelect = document.getElementById("attendanceActivity");
    if (activitySelect) activitySelect.addEventListener("change", renderAttendance);
    const saveAttendance = document.getElementById("saveAttendance");
    if (saveAttendance) {
      saveAttendance.addEventListener("click", function () {
        if (!siteData) return;
        siteData.attendance[attendanceActivity()] = Array.from(document.querySelectorAll("#attendanceList input:checked")).map(function (input) { return input.value; });
        commitSiteData("تم حفظ التحضير");
      });
    }

    /* ---------- الشاتات ---------- */
    function renderChat(kind) {
      const box = document.getElementById(kind + "Messages");
      if (!box || !siteData) return;
      const messages = siteData.chats[kind] || [];
      const wasNearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
      if (!messages.length) {
        box.innerHTML = '<p class="empty-note">لا توجد رسائل بعد. ابدأ المحادثة بكتابة رسالة.</p>';
        return;
      }
      const currentUser = String(session.user || "").toLowerCase();
      box.innerHTML = messages.map(function (msg) {
        const mine = String(msg.username || msg.author || "").toLowerCase() === currentUser;
        const profile = getProfile(msg.username || msg.author);
        const name = profile.name || msg.author;
        const photo = profile.photo || msg.photo || "";
        const size = ["sm", "md", "lg"].includes(profile.avatarSize) ? profile.avatarSize : "md";
        const avatar = photo ? '<img class="chat-avatar" src="' + esc(photo) + '" alt="" />' : "";
        const body = '<div class="chat-body"><header><strong>' + esc(name) + '</strong><span>' + esc(msg.roleLabel || "") + ' · ' + esc(msg.time) + '</span></header><p>' + esc(msg.text) + '</p></div>';
        return '<div class="chat-msg avatar-' + size + (mine ? " mine" : "") + '">' + avatar + body + '</div>';
      }).join("");
      if (wasNearBottom) box.scrollTop = box.scrollHeight;
    }
    function bindChat(kind) {
      const form = document.getElementById(kind + "ChatForm");
      if (!form) return;
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!siteData) return;
        const input = form.elements.message;
        const text = input.value.trim();
        if (!text) return;
        if (!siteData.chats[kind]) siteData.chats[kind] = [];
        const profile = getProfile(session.user);
        siteData.chats[kind].push({ id: uid(), author: displayName(), username: session.user, roleLabel: displayRole(), photo: profile.photo || "", text: text, time: nowTime(), createdAt: new Date().toISOString() });
        input.value = "";
        commitSiteData("تم إرسال الرسالة");
        renderChat(kind);
      });
    }
    bindChat("leaders"); bindChat("scouts");

    /* ---------- التنبيهات ---------- */
    function renderNotifications() {
      const list = document.getElementById("notificationsList");
      if (!list) return;
      const items = siteList("notifications");
      const unread = items.filter(function (item) { return !item.read; }).length;
      const count = document.getElementById("notifCount");
      if (count) count.textContent = toLatinNumber(unread);
      if (!items.length) { list.innerHTML = '<p class="empty-note">لا توجد تنبيهات حالياً.</p>'; return; }
      list.innerHTML = items.map(function (item) {
        return '<div class="item-row' + (item.read ? " is-read" : "") + '"><span class="item-icon gold"><svg class="icon"><use href="#i-calendar"></use></svg></span>' +
          '<div class="item-body"><strong>' + esc(item.title) + '</strong><p>' + esc(item.body || "") + '</p><small>' + esc(item.target) + ' · ' + esc(fmtDate(item.date)) + '</small></div>' +
          '<div class="item-meta"><button class="text-btn edit-control" type="button" data-read-notif="' + esc(item.id) + '">' + (item.read ? "غير مقروء" : "تحديد كمقروء") + '</button>' +
          '<button class="text-btn danger edit-control" type="button" data-del-notif="' + esc(item.id) + '">حذف</button></div></div>';
      }).join("");
      list.querySelectorAll("[data-read-notif]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const items2 = siteList("notifications").slice();
          const item = items2.find(function (x) { return x.id === btn.dataset.readNotif; });
          if (item) item.read = !item.read;
          siteData.notifications = items2; commitSiteData(); renderNotifications();
        });
      });
      list.querySelectorAll("[data-del-notif]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          siteData.notifications = siteList("notifications").filter(function (x) { return x.id !== btn.dataset.delNotif; });
          commitSiteData(); renderNotifications(); showToast("تم حذف التنبيه.");
        });
      });
    }
    bindToggle("toggleNotificationForm", "notificationForm");
    const notificationForm = document.getElementById("notificationForm");
    if (notificationForm) {
      notificationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(notificationForm);
        const items = siteList("notifications");
        items.unshift({ id: uid(), title: String(data.get("title") || "").trim(), target: data.get("target"), date: data.get("date"), body: String(data.get("body") || "").trim(), read: false });
        siteData.notifications = items;
        commitSiteData();
        notificationForm.reset(); notificationForm.hidden = true; renderNotifications(); showToast("تم نشر التنبيه.");
      });
    }

    /* ---------- الطلائع ---------- */
    function renderPatrols() {
      const grid = document.getElementById("patrolsGrid");
      if (!grid) return;
      const items = siteList("patrols");
      if (!items.length) { grid.innerHTML = '<p class="empty-note">لا توجد طلائع بعد.</p>'; return; }
      grid.innerHTML = items.map(function (item) {
        return '<article class="patrol-card"><h3>' + esc(item.name) + '</h3><p>العريف: ' + esc(item.leader) + '</p>' +
          '<div class="patrol-foot"><span>' + esc(toLatinNumber(item.count)) + ' أعضاء</span><button class="text-btn danger edit-control" type="button" data-del-patrol="' + esc(item.id) + '">حذف</button></div></article>';
      }).join("");
      grid.querySelectorAll("[data-del-patrol]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          siteData.patrols = siteList("patrols").filter(function (x) { return x.id !== btn.dataset.delPatrol; });
          commitSiteData(); renderPatrols(); showToast("تم حذف الطليعة.");
        });
      });
    }
    bindToggle("togglePatrolForm", "patrolForm");
    const patrolForm = document.getElementById("patrolForm");
    if (patrolForm) {
      patrolForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(patrolForm);
        const items = siteList("patrols");
        items.push({ id: uid(), name: String(data.get("name") || "").trim(), leader: String(data.get("leader") || "").trim(), count: Number(data.get("count")) || 1 });
        siteData.patrols = items;
        commitSiteData();
        patrolForm.reset(); patrolForm.hidden = true; renderPatrols(); showToast("تمت إضافة الطليعة.");
      });
    }

    /* ---------- التقييم الكشفي ---------- */
    function levelFor(total) {
      if (total >= 90) return { label: "متميز", cls: "level-excellent" };
      if (total >= 75) return { label: "جيد جداً", cls: "level-good" };
      if (total >= 60) return { label: "جيد", cls: "level-ok" };
      return { label: "يحتاج تطوير", cls: "level-low" };
    }
    function renderEvaluation() {
      const body = document.getElementById("evaluationBody");
      if (!body) return;
      const members = memberList();
      const saved = siteList("evaluation");
      if (!members.length) {
        body.innerHTML = '<tr><td colspan="7" class="empty-note">أضف الكشافة من قسم الأعضاء أولاً لتقييمهم.</td></tr>';
        return;
      }
      body.innerHTML = members.map(function (member, index) {
        const item = saved.find(function (x) { return x.scout === member.name; }) || {};
        const discipline = item.discipline != null ? item.discipline : 0;
        const skills = item.skills != null ? item.skills : 0;
        const participation = item.participation != null ? item.participation : 0;
        const total = Math.round((Number(discipline) + Number(skills) + Number(participation)) / 3);
        const level = levelFor(total);
        return '<tr><td>' + esc(member.name) + '</td><td>' + esc(member.unit) + '</td>' +
          '<td><div class="eval-grid"><input type="number" min="0" max="100" value="' + esc(discipline) + '" data-eval="' + index + '" data-field="discipline" aria-label="الانضباط"' + (isEditor ? "" : " disabled") + '></div></td>' +
          '<td><div class="eval-grid"><input type="number" min="0" max="100" value="' + esc(skills) + '" data-eval="' + index + '" data-field="skills" aria-label="المهارات"' + (isEditor ? "" : " disabled") + '></div></td>' +
          '<td><div class="eval-grid"><input type="number" min="0" max="100" value="' + esc(participation) + '" data-eval="' + index + '" data-field="participation" aria-label="المشاركة"' + (isEditor ? "" : " disabled") + '></div></td>' +
          '<td class="eval-total">' + esc(toLatinNumber(total)) + '</td><td><span class="level-badge ' + level.cls + '">' + esc(level.label) + '</span></td></tr>';
      }).join("");
    }
    const saveEvaluation = document.getElementById("saveEvaluation");
    if (saveEvaluation) {
      saveEvaluation.addEventListener("click", function () {
        const body = document.getElementById("evaluationBody");
        const members = memberList();
        if (!members.length || !siteData) { showToast("لا يوجد كشافة لتقييمهم."); return; }
        const rows = members.map(function (member, index) {
          function value(field) {
            const input = body.querySelector('[data-eval="' + index + '"][data-field="' + field + '"]');
            return Math.min(100, Math.max(0, Number(input ? input.value : 0) || 0));
          }
          const discipline = value("discipline"), skills = value("skills"), participation = value("participation");
          const total = Math.round((discipline + skills + participation) / 3);
          return { scout: member.name, patrol: member.unit, discipline: discipline, skills: skills, participation: participation, total: total, level: levelFor(total).label };
        });
        siteData.evaluation = rows;
        commitSiteData();
        renderEvaluation(); showToast("تم حفظ التقييم الكشفي.");
      });
      document.getElementById("evaluationBody")?.addEventListener("change", function () {
        document.querySelectorAll("#evaluationBody tr").forEach(function (row, index) {
          const inputs = row.querySelectorAll("input");
          const total = Math.round((Number(inputs[0]?.value || 0) + Number(inputs[1]?.value || 0) + Number(inputs[2]?.value || 0)) / 3);
          const td = row.querySelector(".eval-total");
          const badge = row.querySelector(".level-badge");
          if (td) td.textContent = toLatinNumber(total);
          if (badge) { const level = levelFor(total); badge.textContent = level.label; badge.className = "level-badge " + level.cls; }
        });
      });
    }

    /* ---------- ملاحظات الكشافة ---------- */
    function renderNotes() {
      const list = document.getElementById("notesList");
      if (!list) return;
      const items = siteList("notes");
      if (!items.length) { list.innerHTML = '<p class="empty-note">لا توجد ملاحظات بعد.</p>'; return; }
      list.innerHTML = items.map(function (item) {
        return '<div class="item-row"><span class="item-icon blue"><svg class="icon"><use href="#i-users"></use></svg></span>' +
          '<div class="item-body"><strong>' + esc(item.scout) + ' <span class="level-badge level-ok">' + esc(item.type) + '</span></strong><p>' + esc(item.text) + '</p>' +
          '<small>' + esc(fmtDate(item.date)) + ' · ' + esc(item.author || "") + '</small></div>' +
          '<div class="item-meta"><button class="text-btn danger edit-control" type="button" data-del-note="' + esc(item.id) + '">حذف</button></div></div>';
      }).join("");
      list.querySelectorAll("[data-del-note]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          siteData.notes = siteList("notes").filter(function (x) { return x.id !== btn.dataset.delNote; });
          commitSiteData(); renderNotes(); showToast("تم حذف الملاحظة.");
        });
      });
    }
    function renderNoteScouts() {
      const select = document.getElementById("noteScoutSelect");
      if (!select) return;
      const names = memberNames();
      select.innerHTML = names.length
        ? names.map(function (name) { return '<option value="' + esc(name) + '">' + esc(name) + '</option>'; }).join("")
        : '<option value="">لا يوجد كشافة مسجلون</option>';
    }
    bindToggle("toggleNoteForm", "noteForm");
    const noteForm = document.getElementById("noteForm");
    if (noteForm) {
      noteForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(noteForm);
        const items = siteList("notes");
        items.unshift({ id: uid(), scout: data.get("scout"), type: NOTE_LABELS[data.get("type")] || "عام", date: data.get("date"), text: String(data.get("text") || "").trim(), author: displayRole() });
        siteData.notes = items;
        commitSiteData();
        noteForm.reset(); noteForm.hidden = true; renderNotes(); showToast("تم حفظ الملاحظة.");
      });
    }

    /* ---------- إدارة محتوى الموقع من لوحة التحكم ---------- */
    function fillForm(form, values) {
      if (!form || !values) return;
      Object.keys(values).forEach(function (key) {
        const field = form.elements[key];
        if (!field || field.type === "radio") return;
        if (field.type === "checkbox") field.checked = values[key] === true || values[key] === "true";
        else field.value = values[key] == null ? "" : values[key];
      });
    }
    function formData(form) {
      const data = {};
      Array.from(form.elements).forEach(function (field) {
        if (!field.name || field.type === "file") return;
        data[field.name] = field.type === "checkbox" ? field.checked : field.value;
      });
      return data;
    }
    function resetEdit(form, button) {
      form.reset();
      delete form.dataset.editId;
      if (button) button.textContent = button.dataset.originalText || "حفظ";
    }
    function prepareEdit(form, item, button) {
      fillForm(form, item);
      form.dataset.editId = item.id || "";
      if (button) {
        if (!button.dataset.originalText) button.dataset.originalText = button.textContent;
        button.textContent = "تحديث";
      }
      form.hidden = false;
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      const first = form.querySelector("input, select, textarea");
      if (first) first.focus();
    }
    function removeItem(key, id) {
      siteData[key] = siteList(key).filter(function (item) { return item.id !== id; });
      commitSiteData();
    }
    function itemById(key, id) {
      return siteList(key).find(function (item) { return item.id === id; });
    }
    function compressGalleryImage(file, maxSide) {
      return new Promise(function (resolve, reject) {
        if (!file || !/^image\//i.test(file.type || "")) { reject(new Error("الملف المختار ليس صورة")); return; }
        const reader = new FileReader();
        reader.onerror = function () { reject(new Error("تعذّرت قراءة الصورة")); };
        reader.onload = function () {
          const img = new Image();
          img.onerror = function () { reject(new Error("تعذّر فتح الصورة")); };
          img.onload = function () {
            function encode(maxSide, quality) {
              const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
              const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
              const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
              const canvas = document.createElement("canvas");
              canvas.width = width; canvas.height = height;
              const ctx = canvas.getContext("2d");
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, width, height);
              ctx.drawImage(img, 0, 0, width, height);
              return canvas.toDataURL("image/jpeg", quality);
            }
            let dataUrl = encode(maxSide || 1200, maxSide ? 0.78 : 0.72);
            if (dataUrl.length > 900000) dataUrl = encode(Math.min(maxSide || 900, 900), 0.62);
            if (dataUrl.length > 1400000) dataUrl = encode(Math.min(maxSide || 700, 700), 0.55);
            resolve(dataUrl);
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function renderMembers() {
      const body = document.getElementById("membersBody");
      if (!body) return;
      const query = (document.getElementById("memberSearch")?.value || "").trim();
      const items = memberList().filter(function (item) {
        return !query || [item.name, item.unit, item.grade, item.phone, item.email].some(function (value) {
          return String(value || "").includes(query);
        });
      });
      if (!items.length) {
        body.innerHTML = '<tr><td colspan="6" class="empty-note">لا يوجد كشافة مسجلون. أضف كشافاً أو وافق على طلب انضمام.</td></tr>';
        return;
      }
      body.innerHTML = items.map(function (item) {
        const active = (item.status || "نشط") === "نشط";
        return '<tr><td>' + esc(item.name) + '</td><td>' + esc(item.unit) + '</td><td>' + esc(item.grade || "—") + '</td>' +
          '<td dir="ltr">' + esc(item.phone || "—") + '</td><td><span class="badge ' + (active ? "green" : "gold") + '">' + esc(item.status || "نشط") + '</span></td>' +
          '<td class="row-actions"><button class="icon-btn edit-control" type="button" data-edit-member="' + esc(item.id) + '" aria-label="تعديل">✎</button>' +
          '<button class="icon-btn danger edit-control" type="button" data-del-member="' + esc(item.id) + '" aria-label="حذف">✕</button></td></tr>';
      }).join("");
      body.querySelectorAll("[data-edit-member]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const item = itemById("members", btn.dataset.editMember);
          if (item) prepareEdit(document.getElementById("memberForm"), item, document.querySelector('#memberForm button[type="submit"]'));
        });
      });
      body.querySelectorAll("[data-del-member]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!window.confirm("حذف هذا الكشاف من السجل؟")) return;
          removeItem("members", btn.dataset.delMember);
          renderMembers(); renderOverview(); renderNoteScouts(); renderActivityOptions(); renderAttendance(); renderEvaluation();
          showToast("تم حذف الكشاف.");
        });
      });
    }
    bindToggle("toggleMemberForm", "memberForm");
    const memberForm = document.getElementById("memberForm");
    if (memberForm) {
      const memberSearch = document.getElementById("memberSearch");
      if (memberSearch) memberSearch.addEventListener("input", renderMembers);
      memberForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!siteData) return;
        const values = formData(memberForm);
        const id = memberForm.dataset.editId;
        if (id) {
          const item = itemById("members", id);
          if (item) Object.assign(item, values);
        } else {
          siteData.members.unshift(Object.assign({ id: uid(), createdAt: new Date().toISOString() }, values));
        }
        commitSiteData("تم حفظ الكشاف");
        resetEdit(memberForm, memberForm.querySelector('button[type="submit"]'));
        memberForm.hidden = true;
        renderMembers(); renderOverview(); renderNoteScouts(); renderActivityOptions(); renderAttendance(); renderEvaluation();
      });
    }

    function renderAdminNews() {
      const list = document.getElementById("adminNewsList");
      if (!list) return;
      const query = (document.getElementById("newsSearch")?.value || "").trim();
      const colors = ["green", "gold", "blue", "purple"];
      const items = siteList("news").filter(function (item) {
        return !query || [item.title, item.category, item.excerpt].some(function (value) { return String(value || "").includes(query); });
      });
      if (!items.length) { list.innerHTML = '<p class="empty-note">لا توجد أخبار بعد. أضف خبراً من الزر أعلاه.</p>'; return; }
      list.innerHTML = items.map(function (item, index) {
        const published = item.published === true || item.published === "true";
        return '<div class="dash-news-item"><span class="news-thumb-mini ' + colors[index % colors.length] + '"><svg class="icon"><use href="#i-news"></use></svg></span>' +
          '<div><strong>' + esc(item.title) + '</strong><small>' + (published ? "منشور" : "مسودة") + ' · ' + esc(fmtDate(item.date)) + ' · تصنيف: ' + esc(item.category) + '</small></div>' +
          '<div class="row-actions"><button class="icon-btn edit-control" type="button" data-edit-news="' + esc(item.id) + '" aria-label="تعديل">✎</button>' +
          '<button class="icon-btn danger edit-control" type="button" data-del-news="' + esc(item.id) + '" aria-label="حذف">✕</button></div></div>';
      }).join("");
      list.querySelectorAll("[data-edit-news]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const item = itemById("news", btn.dataset.editNews);
          if (item) prepareEdit(document.getElementById("newsForm"), item, document.querySelector('#newsForm button[type="submit"]'));
        });
      });
      list.querySelectorAll("[data-del-news]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          removeItem("news", btn.dataset.delNews); renderAdminNews(); renderOverview(); showToast("تم حذف الخبر.");
        });
      });
    }
    bindToggle("toggleNewsForm", "newsForm");
    const newsForm = document.getElementById("newsForm");
    if (newsForm) {
      const newsSearch = document.getElementById("newsSearch");
      if (newsSearch) newsSearch.addEventListener("input", renderAdminNews);
      newsForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!siteData) return;
        const values = formData(newsForm);
        values.published = values.published === "true";
        const id = newsForm.dataset.editId;
        if (id) {
          const item = itemById("news", id);
          if (item) Object.assign(item, values);
        } else {
          siteData.news.unshift(Object.assign({ id: uid(), createdAt: new Date().toISOString() }, values));
        }
        commitSiteData("تم حفظ الخبر");
        resetEdit(newsForm, newsForm.querySelector('button[type="submit"]'));
        newsForm.hidden = true;
        renderAdminNews(); renderOverview();
      });
    }

    function renderAdminEvents() {
      const grid = document.getElementById("adminEventsGrid");
      if (!grid) return;
      const items = siteList("events").slice().sort(function (a, b) { return String(a.date || "").localeCompare(String(b.date || "")); });
      if (!items.length) { grid.innerHTML = '<p class="empty-note">لا توجد فعاليات بعد. أضف فعالية من الزر أعلاه.</p>'; return; }
      grid.innerHTML = items.map(function (item) {
        return '<article class="event-card"><span class="event-date">' + esc(fmtDate(item.date)) + '</span><h3>' + esc(item.title) + '</h3>' +
          '<p>' + esc(item.description || "لا يوجد وصف") + '</p>' +
          '<div class="event-meta"><span><svg class="icon"><use href="#i-users"></use></svg> ' + esc(toLatinNumber(item.participants || 0)) + ' مشاركاً</span>' +
          '<span><svg class="icon"><use href="#i-shield"></use></svg> ' + esc(item.status || "جاهزة") + '</span></div>' +
          '<p class="card-place"><svg class="icon"><use href="#i-map"></use></svg> ' + esc(item.location || "—") + '</p>' +
          '<div class="card-actions"><button class="text-btn edit-control" type="button" data-edit-event="' + esc(item.id) + '">تعديل</button>' +
          '<button class="text-btn danger edit-control" type="button" data-del-event="' + esc(item.id) + '">حذف</button></div></article>';
      }).join("");
      grid.querySelectorAll("[data-edit-event]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const item = itemById("events", btn.dataset.editEvent);
          if (item) prepareEdit(document.getElementById("eventForm"), item, document.querySelector('#eventForm button[type="submit"]'));
        });
      });
      grid.querySelectorAll("[data-del-event]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          removeItem("events", btn.dataset.delEvent); renderAdminEvents(); renderOverview(); renderActivityOptions(); showToast("تم حذف الفعالية.");
        });
      });
    }
    bindToggle("toggleEventForm", "eventForm");
    const eventForm = document.getElementById("eventForm");
    if (eventForm) {
      eventForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!siteData) return;
        const values = formData(eventForm);
        values.participants = Number(values.participants) || 0;
        const id = eventForm.dataset.editId;
        if (id) {
          const item = itemById("events", id);
          if (item) Object.assign(item, values);
        } else {
          siteData.events.unshift(Object.assign({ id: uid(), createdAt: new Date().toISOString() }, values));
        }
        commitSiteData("تم حفظ الفعالية");
        resetEdit(eventForm, eventForm.querySelector('button[type="submit"]'));
        eventForm.hidden = true;
        renderAdminEvents(); renderOverview(); renderActivityOptions();
      });
    }

    function renderAdminGallery() {
      const grid = document.getElementById("adminGalleryGrid");
      if (!grid) return;
      const items = siteList("gallery");
      if (!items.length) { grid.innerHTML = '<p class="empty-note">لا توجد صور بعد. أضف صورة من الزر أعلاه.</p>'; return; }
      grid.innerHTML = items.map(function (item) {
        const image = item.image ? '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy">' : '<svg class="icon"><use href="#i-image"></use></svg>';
        return '<figure class="admin-tile"><div class="admin-tile-media">' + image + '</div><figcaption>' + esc(item.title) + '</figcaption>' +
          '<div class="card-actions"><button class="text-btn edit-control" type="button" data-edit-gallery="' + esc(item.id) + '">تعديل</button>' +
          '<button class="text-btn danger edit-control" type="button" data-del-gallery="' + esc(item.id) + '">حذف</button></div></figure>';
      }).join("");
      grid.querySelectorAll("[data-edit-gallery]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const item = itemById("gallery", btn.dataset.editGallery);
          if (item) {
            prepareEdit(document.getElementById("galleryForm"), item, document.querySelector('#galleryForm button[type="submit"]'));
            const hint = document.getElementById("galleryImageHint");
            if (hint) hint.textContent = "الصورة الحالية محفوظة. اختر صورة جديدة فقط إذا أردت استبدالها.";
          }
        });
      });
      grid.querySelectorAll("[data-del-gallery]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          removeItem("gallery", btn.dataset.delGallery); renderAdminGallery(); renderOverview(); showToast("تم حذف الصورة.");
        });
      });
    }
    bindToggle("toggleGalleryForm", "galleryForm");
    const galleryForm = document.getElementById("galleryForm");
    if (galleryForm) {
      galleryForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!siteData) return;
        const fileInput = galleryForm.elements.imageFile;
        const file = fileInput && fileInput.files ? fileInput.files[0] : null;
        let imageValue = galleryForm.elements.image ? galleryForm.elements.image.value : "";
        if (file) {
          showToast("جارٍ تحضير الصورة...");
          try { imageValue = await compressGalleryImage(file); }
          catch (error) { showToast(error.message || "تعذّرت قراءة الصورة"); return; }
        }
        if (!imageValue) { showToast("اختر صورة أولاً."); return; }
        const values = formData(galleryForm);
        values.image = imageValue;
        const id = galleryForm.dataset.editId;
        if (id) {
          const item = itemById("gallery", id);
          if (item) Object.assign(item, values);
        } else {
          siteData.gallery.unshift(Object.assign({ id: uid(), createdAt: new Date().toISOString() }, values));
        }
        const saved = await commitSiteData("تم حفظ الصورة");
        resetEdit(galleryForm, galleryForm.querySelector('button[type="submit"]'));
        galleryForm.elements.image.value = "";
        const hint = document.getElementById("galleryImageHint");
        if (hint) hint.textContent = "اختر صورة من ألبوم الكاميرا أو التقط صورة جديدة. تُضغط الصورة تلقائياً قبل الحفظ.";
        galleryForm.hidden = true;
        renderAdminGallery(); renderOverview();
        if (!saved) showToast("تعذّر حفظ الصورة على السيرفر.");
      });
    }

    function renderSettingsForm() {
      const form = document.getElementById("settingsForm");
      if (form && siteData) fillForm(form, siteData.settings);
    }
    const settingsForm = document.getElementById("settingsForm");
    if (settingsForm) {
      settingsForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!siteData) return;
        siteData.settings = Object.assign(siteData.settings, formData(settingsForm));
        commitSiteData("تم حفظ الإعدادات");
      });
    }

    /* تحرير صورة الملف: تكبير + سحب لتحديد مكان القص قبل الحفظ */
    const profileCrop = document.getElementById("profileCrop");
    const cropStage = document.getElementById("cropStage");
    const cropImage = document.getElementById("cropImage");
    const cropZoomInput = document.getElementById("cropZoom");
    const photoInput = document.getElementById("profilePhoto");
    let cropSource = null;
    let cropObjectUrl = "";
    let cropZoom = 1;
    let cropOffset = { x: 0, y: 0 };
    let cropDrag = null;

    function cropMetrics() {
      if (!cropSource || !cropStage) return null;
      const side = cropStage.clientWidth || 210;
      const nw = cropSource.naturalWidth || cropSource.width;
      const nh = cropSource.naturalHeight || cropSource.height;
      if (!side || !nw || !nh) return null;
      const cover = Math.max(side / nw, side / nh);
      const baseW = nw * cover;
      const baseH = nh * cover;
      return { side: side, nw: nw, nh: nh, cover: cover, baseW: baseW, baseH: baseH, zoom: cropZoom };
    }
    function clampCropOffset() {
      const m = cropMetrics();
      if (!m) return;
      const maxX = Math.max(0, (m.baseW * m.zoom - m.side) / 2);
      const maxY = Math.max(0, (m.baseH * m.zoom - m.side) / 2);
      cropOffset.x = Math.min(maxX, Math.max(-maxX, cropOffset.x));
      cropOffset.y = Math.min(maxY, Math.max(-maxY, cropOffset.y));
    }
    function renderCrop() {
      if (!cropImage || !cropSource) return;
      const m = cropMetrics();
      if (!m) return;
      clampCropOffset();
      cropImage.style.width = m.baseW + "px";
      cropImage.style.height = m.baseH + "px";
      cropImage.style.left = "calc(50% + " + cropOffset.x + "px)";
      cropImage.style.top = "calc(50% + " + cropOffset.y + "px)";
      cropImage.style.transform = "translate(-50%, -50%) scale(" + cropZoom + ")";
    }
    function cropToDataUrl() {
      if (!cropSource) return null;
      const m = cropMetrics();
      if (!m) return null;
      clampCropOffset();
      const scale = m.cover * m.zoom;
      const cropSide = m.side / scale;
      const sx = (m.baseW * m.zoom / 2 - m.side / 2 - cropOffset.x) / scale;
      const sy = (m.baseH * m.zoom / 2 - m.side / 2 - cropOffset.y) / scale;
      const sxClamped = Math.min(Math.max(0, sx), Math.max(0, m.nw - cropSide));
      const syClamped = Math.min(Math.max(0, sy), Math.max(0, m.nh - cropSide));
      function encode(size, quality) {
        const canvas = document.createElement("canvas");
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(cropSource, sxClamped, syClamped, cropSide, cropSide, 0, 0, size, size);
        return canvas.toDataURL("image/jpeg", quality);
      }
      let dataUrl = encode(260, 0.8);
      if (dataUrl.length > 900000) dataUrl = encode(210, 0.7);
      return dataUrl;
    }
    function resetCropEditor() {
      if (profileCrop) profileCrop.hidden = true;
      if (photoInput) photoInput.value = "";
      if (cropObjectUrl) { URL.revokeObjectURL(cropObjectUrl); cropObjectUrl = ""; }
      cropSource = null;
      cropZoom = 1;
      cropOffset = { x: 0, y: 0 };
      cropDrag = null;
      if (cropZoomInput) cropZoomInput.value = "100";
      if (cropStage) cropStage.classList.remove("is-dragging");
    }

    if (photoInput) {
      photoInput.addEventListener("change", function () {
        const file = photoInput.files ? photoInput.files[0] : null;
        if (!file || !/^image\//i.test(file.type || "")) {
          resetCropEditor();
          showToast("الملف المختار ليس صورة.");
          return;
        }
        if (cropObjectUrl) URL.revokeObjectURL(cropObjectUrl);
        cropObjectUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onerror = function () { resetCropEditor(); showToast("تعذّرت فتح الصورة"); };
        img.onload = function () {
          cropSource = img;
          cropZoom = 1;
          cropOffset = { x: 0, y: 0 };
          if (cropZoomInput) cropZoomInput.value = "100";
          if (profileCrop) profileCrop.hidden = false;
          renderCrop();
        };
        img.src = cropObjectUrl;
      });
    }
    if (cropZoomInput) {
      cropZoomInput.addEventListener("input", function () {
        cropZoom = Math.min(3, Math.max(1, Number(cropZoomInput.value) / 100 || 1));
        renderCrop();
      });
    }
    if (cropStage) {
      cropStage.addEventListener("pointerdown", function (event) {
        if (!cropSource) return;
        cropDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: cropOffset.x, oy: cropOffset.y };
        try { cropStage.setPointerCapture(event.pointerId); } catch (error) { /* تجاهل */ }
        cropStage.classList.add("is-dragging");
      });
      cropStage.addEventListener("pointermove", function (event) {
        if (!cropDrag || event.pointerId !== cropDrag.id) return;
        cropOffset.x = cropDrag.ox + (event.clientX - cropDrag.x);
        cropOffset.y = cropDrag.oy + (event.clientY - cropDrag.y);
        renderCrop();
      });
      function endCropDrag(event) {
        if (!cropDrag || (event && event.pointerId !== cropDrag.id)) return;
        cropDrag = null;
        cropStage.classList.remove("is-dragging");
      }
      cropStage.addEventListener("pointerup", endCropDrag);
      cropStage.addEventListener("pointercancel", endCropDrag);
    }

    const profileForm = document.getElementById("profileForm");
    if (profileForm) {
      profileForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!siteData) return;
        const nameInput = document.getElementById("profileName");
        const name = String(nameInput && nameInput.value || "").trim();
        if (!name) { showToast("اكتب الاسم المعروض أولاً."); return; }
        const file = photoInput && photoInput.files ? photoInput.files[0] : null;
        const key = profileKey(session.user);
        const profile = Object.assign({}, siteData.profiles[key] || {});
        profile.name = name;
        const sizeInput = document.getElementById("profileAvatarSize");
        profile.avatarSize = ["sm", "md", "lg"].includes(sizeInput && sizeInput.value) ? sizeInput.value : "md";
        if (file) {
          showToast("جارٍ تحضير الصورة...");
          try {
            profile.photo = cropToDataUrl() || await compressGalleryImage(file, 260);
          } catch (error) { showToast(error.message || "تعذّرت قراءة الصورة"); return; }
        }
        siteData.profiles[key] = profile;
        applyProfile();
        renderChat("leaders"); renderChat("scouts");
        resetCropEditor();
        const saved = await commitSiteData("تم حفظ الملف الشخصي");
        if (!saved) showToast("تعذّر حفظ الملف الشخصي على السيرفر.");
      });
    }
    const removePhotoBtn = document.getElementById("removeProfilePhoto");
    if (removePhotoBtn) {
      removePhotoBtn.addEventListener("click", async function () {
        if (!siteData) return;
        const key = profileKey(session.user);
        const profile = Object.assign({}, siteData.profiles[key] || {});
        delete profile.photo;
        siteData.profiles[key] = profile;
        resetCropEditor();
        applyProfile(); renderChat("leaders"); renderChat("scouts");
        await commitSiteData("تم حذف الصورة");
      });
    }

    function renderOverview() {
      if (!siteData) return;
      const members = memberList();
      const leaders = members.filter(function (item) {
        return LEADER_ROLES.some(function (role) { return String(item.role || "").includes(ROLE_LABELS[role]); });
      }).length;
      const todayISO = today();
      const upcoming = siteList("events").filter(function (item) { return !item.date || String(item.date) >= todayISO; })
        .sort(function (a, b) { return String(a.date || "").localeCompare(String(b.date || "")); });
      const published = siteList("news").filter(function (item) { return item.published === true || item.published === "true"; }).length;
      function setText(id, value) { const el = document.getElementById(id); if (el) el.textContent = toLatinNumber(value); }
      setText("statMembers", members.length);
      setText("statLeaders", leaders);
      setText("statEvents", upcoming.length);
      setText("statNews", published);
      const membersNote = document.getElementById("statMembersNote");
      if (membersNote) membersNote.textContent = members.length ? "مسجلين في السجل" : "أضف الكشافة من قسم الأعضاء";
      const eventsNote = document.getElementById("statEventsNote");
      if (eventsNote) eventsNote.textContent = upcoming.length ? "الأقرب: " + fmtDate(upcoming[0].date) : "لا توجد فعاليات قادمة";
      const newsNote = document.getElementById("statNewsNote");
      if (newsNote) newsNote.textContent = published ? "تظهر في الموقع الرئيسي" : "لا توجد أخبار منشورة";

      const upcomingBody = document.getElementById("upcomingEventsBody");
      if (upcomingBody) {
        upcomingBody.innerHTML = upcoming.length ? upcoming.slice(0, 5).map(function (item) {
          return '<tr><td>' + esc(item.title) + '</td><td>' + esc(fmtDate(item.date)) + '</td><td>' + esc(item.location || "—") + '</td>' +
            '<td>' + esc(toLatinNumber(item.participants || 0)) + '</td><td><span class="badge ' + ((item.status || "جاهزة") === "جاهزة" ? "green" : "gold") + '">' + esc(item.status || "جاهزة") + '</span></td></tr>';
        }).join("") : '<tr><td colspan="5" class="empty-note">لا توجد فعاليات قادمة.</td></tr>';
      }

      const activityList = document.getElementById("activityList");
      if (activityList) {
        const activities = [];
        function add(label, icon, color, date) {
          if (!date) return;
          activities.push({ label: label, icon: icon, color: color, date: date });
        }
        members.forEach(function (item) { add("انضم " + item.name + " إلى الفرقة", "i-users", "green", item.createdAt); });
        siteList("news").forEach(function (item) { add("خبر: " + item.title, "i-news", "blue", item.createdAt || item.date); });
        siteList("events").forEach(function (item) { add("فعالية: " + item.title, "i-calendar", "gold", item.createdAt || item.date); });
        siteList("gallery").forEach(function (item) { add("صورة: " + item.title, "i-image", "purple", item.createdAt); });
        siteList("reports").forEach(function (item) { add("تقرير: " + item.title, "i-news", "green", item.createdAt || item.date); });
        activities.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
        activityList.innerHTML = activities.length ? activities.slice(0, 6).map(function (item) {
          return '<li><span class="activity-dot ' + item.color + '"><svg class="icon"><use href="#' + item.icon + '"></use></svg></span><div><strong>' + esc(item.label) + '</strong><small>' + esc(fmtDate(item.date)) + '</small></div></li>';
        }).join("") : '<li class="empty-note">لا توجد نشاطات مسجلة بعد.</li>';
      }
    }

    /* ---------- طلبات الانضمام (من السيرفر) ---------- */
    function renderJoinRequests(silent) {
      const list = document.getElementById("joinRequestsList");
      if (!list) return;
      const count = document.getElementById("joinCount");
      const status = document.getElementById("mailStatus");
      if (!silent) list.innerHTML = '<p class="empty-note">جارٍ تحميل الطلبات...</p>';

      const tokenNote = document.getElementById("serverTokenNote");
      apiRequest("/api/config").then(function (cfg) {
        if (status) {
          status.hidden = false;
          status.textContent = cfg.emailConfigured
            ? "الإيميل مفعّل: تصل إشعارات الطلبات إلى " + (cfg.adminEmail || "بريد القائد") + "، وتصل رسالة القبول إلى مقدم الطلب."
            : "الإرسال عبر Gmail غير مفعّل بعد؛ الرسائل تُحفظ في سجل السيرفر data/mail-outbox.json إلى أن تُضاف كلمة مرور التطبيق.";
        }
        if (cfg.requiresToken && !getServerToken()) {
          if (tokenNote) {
            tokenNote.textContent = "مطلوب للنشر العام: الصق قيمة adminToken من config.json هنا، ثم أعد فتح الطلبات.";
            tokenNote.classList.add("is-required");
          }
          throw new Error("أدخل رمز السيرفر من الإعدادات: رمز السيرفر لعرض الطلبات والموافقة عليها.");
        }
        if (tokenNote) tokenNote.classList.remove("is-required");
        return apiRequest("/api/join-requests");
      }).then(function (data) {
        const items = data.items || [];
        const pending = items.filter(function (item) { return item.status === "pending"; }).length;
        if (count) count.textContent = toLatinNumber(pending);
        if (!items.length) { list.innerHTML = '<p class="empty-note">لا توجد طلبات انضمام بعد.</p>'; return; }

        list.innerHTML = items.map(function (item) {
          const decided = item.status !== "pending";
          const label = item.status === "approved" ? "مقبول" : item.status === "rejected" ? "مرفوض" : "جديد";
          const badge = item.status === "approved" ? "green" : item.status === "rejected" ? "" : "gold";
          const actions = decided
            ? '<p class="join-card-note">' + (item.status === "approved"
                ? "الرتبة المحددة: " + esc(item.rankLabel || ROLE_LABELS[item.rank] || "")
                : "تم رفض الطلب") + '</p>'
            : '<div class="join-card-actions"><label>الرتبة عند القبول<select data-rank-for="' + esc(item.id) + '">' +
              Object.keys(ROLE_LABELS).map(function (key) {
                return '<option value="' + key + '"' + (key === (item.requestedRank || "scout") ? " selected" : "") + '>' + ROLE_LABELS[key] + '</option>';
              }).join("") +
              '</select></label>' +
              '<button class="btn btn-gold btn-sm edit-control" type="button" data-approve="' + esc(item.id) + '"><svg class="icon"><use href="#i-check"></use></svg> موافقة</button>' +
              '<button class="btn btn-ghost btn-sm edit-control" type="button" data-reject="' + esc(item.id) + '">رفض</button></div>';

          return '<article class="join-card">' +
            '<div class="join-card-head"><strong>' + esc(item.name) + '</strong><span class="badge ' + badge + '">' + label + '</span></div>' +
            '<div class="join-card-meta">' +
              '<span>الصف: ' + esc(item.grade) + '</span><span>الجوال: ' + esc(item.phone) + '</span><span>البريد: ' + esc(item.email) + '</span>' +
              '<span>الوحدة: ' + esc(item.unitLabel || item.unit) + '</span><span>اسم المستخدم: ' + esc(item.username) + '</span><span>التاريخ: ' + esc(fmtDate(item.createdAt)) + '</span>' +
            '</div>' +
            (item.message ? '<p class="join-card-note">' + esc(item.message) + '</p>' : '') + actions + '</article>';
        }).join("");

        list.querySelectorAll("[data-approve]").forEach(function (button) {
          button.addEventListener("click", function () {
            const select = list.querySelector('[data-rank-for="' + button.dataset.approve + '"]');
            decideRequest(button.dataset.approve, "approve", select ? select.value : "scout");
          });
        });
        list.querySelectorAll("[data-reject]").forEach(function (button) {
          button.addEventListener("click", function () { decideRequest(button.dataset.reject, "reject", ""); });
        });
      }).catch(function (error) {
        const tokenProblem = /رمز السيرفر/.test(error.message || "");
        list.innerHTML = '<p class="empty-note">' + (tokenProblem
          ? 'أدخل رمز السيرفر من الإعدادات: رمز السيرفر، ثم اضغط تحديث.'
          : 'تعذّر الاتصال بالسيرفر. شغّل <code>node server.js</code> ثم اضغط تحديث.') + '</p>';
        showToast(error.message || "تعذّر تحميل الطلبات");
      });
    }
    function decideRequest(id, action, rank) {
      apiRequest("/api/join-requests/" + encodeURIComponent(id) + "/" + action, {
        method: "POST",
        body: JSON.stringify({ rank: rank })
      }).then(function (data) {
        showToast(data.emailSent ? "تم حفظ القرار وإرسال الإيميل." : "تم حفظ القرار، وإشعار الإيميل محفوظ في سجل السيرفر.");
        renderJoinRequests();
      }).catch(function (error) { showToast(error.message || "تعذّر حفظ القرار"); });
    }
    const refreshJoinRequests = document.getElementById("refreshJoinRequests");
    if (refreshJoinRequests) refreshJoinRequests.addEventListener("click", renderJoinRequests);

    /* ---------- أزرار الإجراءات السريعة ---------- */
    document.querySelectorAll("[data-go]").forEach(function (button) {
      button.addEventListener("click", function () {
        const target = document.querySelector('.side-link[data-view="' + button.dataset.go + '"]');
        if (target) target.click();
      });
    });

    /* ---------- التهيئة الأولى ---------- */
    initSiteData().then(function () {
      applyProfile();
      renderOverview();
      renderMembers();
      renderAdminNews();
      renderAdminEvents();
      renderAdminGallery();
      renderSettingsForm();
      renderReports();
      renderActivityOptions();
      renderAttendance();
      renderChat("leaders");
      renderChat("scouts");
      renderNotifications();
      renderPatrols();
      renderEvaluation();
      renderNoteScouts();
      renderNotes();
      if (isEditor) renderJoinRequests();
    });

    /* تحديث دوري من السيرفر حتى تظهر رسائل الشات والتقارير عند الطرف الآخر دون إعادة تحميل */
    async function syncSiteData() {
      if (!siteData || document.hidden) return;
      const revisionAtStart = localRevision;
      try {
        const data = await apiRequest("/api/site-data");
        if (revisionAtStart !== localRevision) return;
        const incoming = normalizeSiteData(data.data);
        if (JSON.stringify(incoming) === JSON.stringify(siteData)) return;
        siteData = incoming;
        cacheSiteData();
        applyProfile();
        renderOverview();
        renderReports();
        renderChat("leaders");
        renderChat("scouts");
        renderNotifications();
        if (isEditor) renderJoinRequests(true);
      } catch (error) { /* السيرفر غير متصل؛ نحتفظ بالنسخة المحلية */ }
    }
    setInterval(syncSiteData, 4000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) syncSiteData();
    });
    }
    bootWithPendingLogin();
  });
})();
