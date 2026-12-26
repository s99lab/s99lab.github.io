/* s99Lab / A_L_I_S_E: consent-gated GA4. No Google requests before opt-in. */
(function () {
  "use strict";
  const ID = "G-5BFL1HSCXB";
  const KEY = "s99lab_ga4_consent_v1";
  const policy = "/privacy.html";
  const ja = (document.documentElement.lang || "ja").toLowerCase().startsWith("ja");
  const messages = ja ? {
    title:"アクセス解析について",
    detail:"閲覧地域や読まれたページを改善目的で集計します。同意するまでGoogle Analyticsを読み込みません。",
    accept:"同意して計測", reject:"同意しない", policy:"プライバシー・計測設定",
    stateOn:"現在：アクセス解析に同意しています。", stateOff:"現在：アクセス解析は無効です。"
  } : {
    title:"Optional analytics",
    detail:"We use Google Analytics to understand approximate visitor locations and page use. No Google Analytics code loads before you opt in.",
    accept:"Allow analytics", reject:"Decline", policy:"Privacy & analytics settings",
    stateOn:"Analytics: enabled with your consent.", stateOff:"Analytics: disabled."
  };
  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (_) { return null; }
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
  function decision(value) {
    saveChoice(value);
    const banner = document.getElementById("s99lab-analytics-consent");
    if (banner) banner.remove();
    if (value === "granted") enableAnalytics();
    else if (window.__s99labGA4Loaded) {
      window.gtag("consent", "update", {
        analytics_storage:"denied", ad_storage:"denied",
        ad_user_data:"denied", ad_personalization:"denied"
      });
      clearAnalyticsCookies();
      location.reload();
    }
    updateState();
  }
  function updateState() {
    const state = document.getElementById("s99lab-analytics-state");
    if (state) state.textContent = readChoice() === "granted" ? messages.stateOn : messages.stateOff;
  }
  function makeBanner() {
    if (document.getElementById("s99lab-analytics-consent")) return;
    const banner = document.createElement("aside");
    banner.id = "s99lab-analytics-consent";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", messages.title);
    banner.style.cssText = "position:fixed;inset:auto 12px 12px auto;z-index:2147480000;box-sizing:border-box;max-width:min(460px,calc(100vw - 24px));padding:16px 18px;border:1px solid #d5d9df;border-radius:10px;background:#fff;color:#192b36;box-shadow:0 6px 26px #15202b22;font:14px/1.5 system-ui,-apple-system,sans-serif";
    const title = document.createElement("strong");
    title.textContent = messages.title;
    const desc = document.createElement("p");
    desc.style.margin = "6px 0 12px";
    desc.textContent = messages.detail;
    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap";
    const yes = document.createElement("button");
    yes.type = "button"; yes.textContent = messages.accept;
    yes.style.cssText = "background:#193d54;color:#fff;border:1px solid #193d54;border-radius:6px;padding:7px 10px;cursor:pointer;font:inherit";
    yes.addEventListener("click", () => decision("granted"));
    const no = document.createElement("button");
    no.type = "button"; no.textContent = messages.reject;
    no.style.cssText = "background:#fff;color:#193d54;border:1px solid #a8b3bd;border-radius:6px;padding:7px 10px;cursor:pointer;font:inherit";
    no.addEventListener("click", () => decision("denied"));
    const info = document.createElement("a");
    info.href = policy; info.textContent = messages.policy;
    info.style.cssText = "font-size:12px;color:#184f71";
    actions.append(yes,no,info);
    banner.append(title,desc,actions);
    document.body.appendChild(banner);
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
    updateState();
    const choice = readChoice();
    if (choice === "granted") enableAnalytics();
    else if (choice !== "denied") makeBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once:true });
  else init();
})();
