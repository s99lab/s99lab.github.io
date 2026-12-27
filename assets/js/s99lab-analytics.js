/* Shared GA4 with persistent opt-out. */
(function () {
  "use strict";
  const ID = "G-5BFL1HSCXB";
  const KEY = "s99lab_ga4_consent_v1";
  const policy = "/privacy.html";
  const ja = (document.documentElement.lang || "ja").toLowerCase().startsWith("ja");
  const messages = ja ? {
    policy:"プライバシー", stateOn:"現在：アクセス解析は有効です。", stateOff:"現在：アクセス解析は無効です。"
  } : {
    policy:"Privacy", stateOn:"Analytics: enabled.", stateOff:"Analytics: disabled."
  };
  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (_) { return "denied"; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (_) { /* unavailable storage: current page only */ }
  }
  function clearAnalyticsCookies() {
    const names = document.cookie.split(";").map(v => v.trim().split("=")[0]).filter(v => /^_ga(?:_|$)/.test(v));
    for (const name of names) {
      const enc = encodeURIComponent(name);
      document.cookie = enc + "=; Max-Age=0; path=/; SameSite=Lax";
      document.cookie = enc + "=; Max-Age=0; path=/; domain=" + location.hostname + "; SameSite=Lax";
      document.cookie = enc + "=; Max-Age=0; path=/; domain=." + location.hostname + "; SameSite=Lax";
    }
  }
  function enableAnalytics() {
    if (window.__s99labGA4Loaded) return;
    window.__s99labGA4Loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage:"denied", ad_storage:"denied",
      ad_user_data:"denied", ad_personalization:"denied"
    });
    window.gtag("consent", "update", {
      analytics_storage:"granted", ad_storage:"denied",
      ad_user_data:"denied", ad_personalization:"denied"
    });
    window.gtag("js", new Date());
    window.gtag("config", ID, { send_page_view:true, allow_google_signals:false, allow_ad_personalization_signals:false });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(tag);
  }
  function applyChoice(value) {
    const enabled = value !== "denied";
    window["ga-disable-" + ID] = !enabled;
    if (!enabled) {
      if (window.__s99labGA4Loaded) window.gtag("consent", "update", {
        analytics_storage:"denied", ad_storage:"denied",
        ad_user_data:"denied", ad_personalization:"denied"
      });
      clearAnalyticsCookies();
    } else if (!window.__s99labGA4Loaded) {
      enableAnalytics();
    } else {
      window.gtag("consent", "update", { analytics_storage:"granted" });
    }
    const state = document.getElementById("s99lab-analytics-state");
    if (state) state.textContent = enabled ? messages.stateOn : messages.stateOff;
  }
  function decision(value) {
    saveChoice(value);
    applyChoice(value);
  }
  function addPolicyLink() {
    const footer = document.querySelector("footer");
    if (!footer || footer.querySelector("[data-s99lab-privacy]")) return;
    const p = document.createElement("span");
    p.setAttribute("data-s99lab-privacy", "");
    p.style.cssText = "display:inline-block;margin:0 8px;font:12px/1.7 system-ui,sans-serif";
    const a = document.createElement("a"); a.href = policy; a.textContent = messages.policy;
    p.appendChild(a); footer.appendChild(p);
  }
  function init() {
    addPolicyLink();
    const allow = document.getElementById("s99lab-allow-analytics");
    const deny = document.getElementById("s99lab-disable-analytics");
    if (allow) allow.addEventListener("click", () => decision("granted"));
    if (deny) deny.addEventListener("click", () => decision("denied"));
    applyChoice(readChoice());
    window.addEventListener("storage", event => {
      if (event.key === KEY) applyChoice(readChoice());
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once:true });
  else init();
})();
