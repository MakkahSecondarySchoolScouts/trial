/* =========================================================
   مساعد كشافة مكة الذكي - واجهة المحادثة (نسخة تجريبية)
   لا يحتوي على أي مفاتيح API. التواصل يتم عبر Backend آمن.
   ========================================================= */
(function () {
  "use strict";

  var AI_ENDPOINT = window.MAKKAH_AI_ENDPOINT || "https://script.google.com/macros/s/AKfycbx-RNK-mtNVD6_k_ZEv9hOqZjeaVFlHAR14Wdt8XJCqpOKW8UqCTSt6baaf9BfT9Wxv/exec";
  var MAX_HISTORY = 12;
  var SESSION_ID = (function () {
    try {
      var key = "makkah_ai_session";
      var id = sessionStorage.getItem(key);
      if (!id) {
        id = "s-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem(key, id);
      }
      return id;
    } catch (e) {
      return "s-" + Math.random().toString(36).slice(2);
    }
  })();

  function apiUrl(path) {
    return AI_ENDPOINT + (AI_ENDPOINT.indexOf("?") === -1 ? "?" : "&") + "api=" + encodeURIComponent(path);
  }

  var SUGGESTIONS = [
    "ما هي كشافة مكة الثانوية؟",
    "كيف أنضم للفرقة؟",
    "ما هي الوحدات الكشفية؟",
    "ما البرامج والأنشطة؟",
    "كيف أتواصل مع الفرقة؟"
  ];

  var WELCOME = "أهلاً بك 👋 أنا مساعد كشافة مكة الثانوية الذكي.\nيمكنني مساعدتك في التعرف على الفرقة، الوحدات، البرامج، وطريقة الانضمام. كيف أقدر أخدمك؟";

  var state = {
    open: false,
    busy: false,
    messages: [],
    greeted: false,
    statusChecked: false
  };

  function el(tag, cls, attrs) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    return node;
  }

  function timeNow() {
    try {
      return new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit", hour12: true });
    } catch (e) {
      var d = new Date();
      var h = d.getHours();
      var m = String(d.getMinutes()).padStart(2, "0");
      var ap = h >= 12 ? "م" : "ص";
      h = h % 12 || 12;
      return h + ":" + m + " " + ap;
    }
  }

  function buildUI() {
    var fab = el("button", "ai-fab", {
      type: "button",
      "aria-label": "فتح مساعد كشافة مكة الذكي",
      "aria-expanded": "false",
      "aria-controls": "aiPanel"
    });
    fab.innerHTML =
      '<span class="ai-fab-pulse" aria-hidden="true"></span>' +
      '<svg class="ai-fab-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/><path d="M7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/></svg>' +
      '<svg class="ai-fab-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';

    var panel = el("section", "ai-panel", {
      id: "aiPanel",
      role: "dialog",
      "aria-label": "مساعد كشافة مكة الذكي",
      "aria-hidden": "true"
    });

    panel.innerHTML =
      '<div class="ai-head">' +
        '<div class="ai-head-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2l1.9 4.6L18.5 8.5l-4.6 1.9L12 15l-1.9-4.6L5.5 8.5l4.6-1.9L12 2zm7 10l1 2.4 2.4 1-2.4 1L19 19l-1-2.6-2.4-1 2.4-1L19 12zM5 13l1.3 3.2L9.5 17.5l-3.2 1.3L5 22l-1.3-3.2L.5 17.5l3.2-1.3L5 13z"/></svg></div>' +
        '<div class="ai-head-info">' +
          '<div class="ai-head-title">مساعد كشافة مكة الذكي</div>' +
          '<div class="ai-head-status">متصل للمساعدة</div>' +
        '</div>' +
        '<div class="ai-head-actions">' +
          '<button type="button" class="ai-icon-btn ai-new-chat" aria-label="محادثة جديدة" title="محادثة جديدة"><svg viewBox="0 0 24 24"><path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></button>' +
          '<button type="button" class="ai-icon-btn ai-close" aria-label="إغلاق المحادثة" title="إغلاق"><svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>' +
        '</div>' +
      '</div>' +
      '<div class="ai-messages" id="aiMessages" aria-live="polite"></div>' +
      '<div class="ai-suggestions" id="aiSuggestions"></div>' +
      '<form class="ai-composer" id="aiForm" autocomplete="off">' +
        '<textarea class="ai-input" id="aiInput" rows="1" placeholder="اكتب سؤالك هنا..." aria-label="اكتب سؤالك" maxlength="800"></textarea>' +
        '<button type="submit" class="ai-send" id="aiSend" aria-label="إرسال"><svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></button>' +
      '</form>' +
      '<div class="ai-footnote">المساعد يقدّم معلومات عامة عن الفرقة فقط، وقد يخطئ أحياناً.</div>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    return {
      fab: fab,
      panel: panel,
      messages: panel.querySelector("#aiMessages"),
      suggestions: panel.querySelector("#aiSuggestions"),
      form: panel.querySelector("#aiForm"),
      input: panel.querySelector("#aiInput"),
      send: panel.querySelector("#aiSend"),
      newChat: panel.querySelector(".ai-new-chat"),
      close: panel.querySelector(".ai-close")
    };
  }

  function scrollToBottom(ui) {
    requestAnimationFrame(function () {
      ui.messages.scrollTop = ui.messages.scrollHeight;
    });
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatReply(text) {
    var safe = escapeHtml(text || "");
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
    return safe;
  }

  function addMessage(ui, role, text, opts) {
    opts = opts || {};
    var wrap = el("div", "ai-msg " + (role === "user" ? "is-user" : "is-bot"));
    var avatar = el("div", "ai-msg-avatar");
    avatar.setAttribute("aria-hidden", "true");
    if (role === "user") {
      avatar.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>';
    } else {
      avatar.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2l1.9 4.6L18.5 8.5l-4.6 1.9L12 15l-1.9-4.6L5.5 8.5l4.6-1.9L12 2z"/></svg>';
    }
    var body = el("div", "ai-msg-body");
    var bubble = el("div", "ai-bubble");
    if (opts.typing) {
      bubble.innerHTML = '<div class="ai-typing" aria-label="المساعد يكتب"><span></span><span></span><span></span></div>';
    } else if (role === "user") {
      bubble.textContent = text;
    } else {
      bubble.innerHTML = formatReply(text);
    }
    body.appendChild(bubble);
    if (!opts.typing) {
      var meta = el("div", "ai-msg-time", { text: timeNow() });
      body.appendChild(meta);
    }
    wrap.appendChild(avatar);
    wrap.appendChild(body);
    ui.messages.appendChild(wrap);
    scrollToBottom(ui);
    return wrap;
  }

  function renderSuggestions(ui, items) {
    ui.suggestions.innerHTML = "";
    (items || []).forEach(function (q) {
      var btn = el("button", "ai-chip", { type: "button", text: q });
      btn.addEventListener("click", function () {
        if (state.busy) return;
        ui.input.value = q;
        submitMessage(ui);
      });
      ui.suggestions.appendChild(btn);
    });
  }

  function setBusy(ui, busy) {
    state.busy = busy;
    ui.send.disabled = busy;
    ui.input.disabled = busy;
    ui.suggestions.querySelectorAll("button").forEach(function (b) { b.disabled = busy; });
  }

  async function refreshStatus(ui) {
    if (!AI_ENDPOINT || state.statusChecked) return;
    state.statusChecked = true;
    var status = ui.panel.querySelector(".ai-head-status");
    if (!status) return;
    try {
      var res = await fetch(apiUrl("/api/ai/status"));
      var data = await res.json();
      if (data && data.ok && data.configured) {
        status.textContent = "متصل للمساعدة";
        status.classList.remove("is-offline");
      } else {
        status.textContent = "قيد التفعيل";
        status.classList.add("is-offline");
        status.title = "سيتم تفعيل المساعد بعد إضافة مفتاح Gemini في الخادم";
      }
    } catch (e) {
      status.textContent = "غير متصل";
      status.classList.add("is-offline");
    }
  }

  function openPanel(ui) {
    state.open = true;
    ui.panel.classList.add("is-open");
    ui.panel.setAttribute("aria-hidden", "false");
    ui.fab.setAttribute("aria-expanded", "true");
    ui.fab.setAttribute("aria-label", "إغلاق مساعد كشافة مكة الذكي");
    if (!state.greeted) {
      state.greeted = true;
      addMessage(ui, "bot", WELCOME);
      renderSuggestions(ui, SUGGESTIONS);
    }
    refreshStatus(ui);
    setTimeout(function () { ui.input.focus(); }, 180);
  }

  function closePanel(ui) {
    state.open = false;
    ui.panel.classList.remove("is-open");
    ui.panel.setAttribute("aria-hidden", "true");
    ui.fab.setAttribute("aria-expanded", "false");
    ui.fab.setAttribute("aria-label", "فتح مساعد كشافة مكة الذكي");
  }

  function resetChat(ui) {
    state.messages = [];
    state.greeted = true;
    ui.messages.innerHTML = "";
    renderSuggestions(ui, SUGGESTIONS);
    addMessage(ui, "bot", WELCOME);
    ui.input.value = "";
    ui.input.style.height = "auto";
    ui.input.focus();
  }

  async function callBackend(message, history) {
    if (!AI_ENDPOINT) {
      return {
        ok: false,
        error: "لم يتم ربط المساعد بالخادم بعد. هذه نسخة تجريبية، وسيتم تفعيل الذكاء الاصطناعي فور إعداد مفتاح API في الخادم الآمن."
      };
    }
    var payload = JSON.stringify({
      message: message,
      sessionId: SESSION_ID,
      history: history.slice(-MAX_HISTORY).map(function (m) {
        return { role: m.role === "user" ? "user" : "model", content: m.content };
      })
    });
    var res = await fetch(apiUrl("/api/ai"), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: payload
    });
    var data = {};
    try { data = await res.json(); } catch (e) { data = {}; }
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || "تعذر الوصول إلى المساعد حالياً. يرجى المحاولة بعد قليل." };
    }
    return { ok: true, reply: data.reply || "" };
  }

  async function submitMessage(ui) {
    var text = String(ui.input.value || "").trim();
    if (!text || state.busy) return;

    ui.input.value = "";
    ui.input.style.height = "auto";
    renderSuggestions(ui, []);
    addMessage(ui, "user", text);
    state.messages.push({ role: "user", content: text });

    setBusy(ui, true);
    var typingNode = addMessage(ui, "bot", "", { typing: true });

    try {
      var result = await callBackend(text, state.messages.slice(0, -1));
      typingNode.remove();
      var reply;
      if (result.ok) {
        reply = String(result.reply || "").trim() || "عذراً، لم أتمكن من صياغة رد مناسب حالياً. يمكنك التواصل مع الفرقة عبر البريد: whave0972@gmail.com";
      } else {
        reply = result.error || "عذراً، حدث خلل مؤقت. يمكنك المحاولة مرة أخرى أو التواصل مع الفرقة عبر البريد: whave0972@gmail.com";
      }
      addMessage(ui, "bot", reply);
      state.messages.push({ role: "assistant", content: reply });
    } catch (err) {
      typingNode.remove();
      var fallback = "عذراً، لم أتمكن من الاتصال بالمساعد الآن. تحقق من الاتصال بالإنترنت أو تواصل مع الفرقة عبر البريد: whave0972@gmail.com";
      addMessage(ui, "bot", fallback);
      state.messages.push({ role: "assistant", content: fallback });
    } finally {
      setBusy(ui, false);
      ui.input.focus();
    }
  }

  function bindEvents(ui) {
    ui.fab.addEventListener("click", function () {
      if (ui.panel.classList.contains("is-open")) closePanel(ui); else openPanel(ui);
    });
    ui.close.addEventListener("click", function () { closePanel(ui); });
    ui.newChat.addEventListener("click", function () { resetChat(ui); });

    ui.form.addEventListener("submit", function (e) {
      e.preventDefault();
      submitMessage(ui);
    });

    ui.input.addEventListener("input", function () {
      this.style.height = "auto";
      this.style.height = Math.min(this.scrollHeight, 120) + "px";
    });

    ui.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitMessage(ui);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.open) {
        closePanel(ui);
        ui.fab.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (!state.open) return;
      if (ui.panel.contains(e.target) || ui.fab.contains(e.target)) return;
      // Don't close on outside click - can be annoying; keep it open. (optional)
    });
  }

  function init() {
    if (document.querySelector(".ai-fab")) return;
    var ui = buildUI();
    bindEvents(ui);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
