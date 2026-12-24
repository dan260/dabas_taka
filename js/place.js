"use strict";

// ============================================================
//  Отдельная страница места: place.html?id=<id>
//  Карточка строится общим модулем js/place-card.js.
// ============================================================

const CONFIG = window.APP_CONFIG;
const { loadPlaces, getStoredUserPoint } = window.NatureData;
const { placeCardHTML } = window.NatureCard;
const { t, localize, applyStaticTranslations, buildLanguageSwitcher } = window.NatureI18n;

function applyConfig() {
  const root = document.documentElement.style;
  const th = CONFIG.theme;
  root.setProperty("--primary", th.primary);
  root.setProperty("--primary-dark", th.primaryDark);
  root.setProperty("--accent", th.accent);
  root.setProperty("--background", th.background);
  root.setProperty("--surface", th.surface);
  root.setProperty("--text", th.text);
  root.setProperty("--muted", th.muted);
  root.setProperty("--border", th.border);

  document.documentElement.lang = window.NatureI18n.current;
  document.title = localize(CONFIG.site.title);
  document.getElementById("site-title").textContent = localize(CONFIG.site.title);
  document.getElementById("site-subtitle").textContent = localize(CONFIG.site.subtitle);
}

async function load() {
  const id = new URLSearchParams(location.search).get("id");
  let places;
  try {
    places = await loadPlaces();
  } catch (err) {
    document.getElementById("place-error").hidden = false;
    document.getElementById("place-error").textContent = t("placePage.error");
    console.error(err);
    return;
  }

  const place = id ? places.find((p) => p.id === id) : null;
  if (!place) {
    document.getElementById("place-not-found").hidden = false;
    document.getElementById("place-not-found").textContent = t("placePage.notFound");
    return;
  }

  document.title = `${localize(place.name)} — ${localize(CONFIG.site.title)}`;
  const content = document.getElementById("place-content");
  content.innerHTML = placeCardHTML(place, { userPoint: getStoredUserPoint() });

  // Кнопка «Показать на карте»: карта откроет карточку по #<id>.
  const actions = document.createElement("div");
  actions.className = "detail-section";
  actions.innerHTML = `<a class="btn btn-primary" href="index.html#${encodeURIComponent(place.id)}">${escapeHtmlText(t("placePage.showOnMap"))}</a>`;
  content.appendChild(actions);
}

function escapeHtmlText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

applyConfig();
applyStaticTranslations();
buildLanguageSwitcher(document.getElementById("lang-switcher"));
load();
