"use strict";

// ============================================================
//  Страница карты: маркеры, фильтры, точка пользователя,
//  карточка места.
//  Список всех мест — на places.html.
// ============================================================

const CONFIG = window.APP_CONFIG;
const { TYPE_META, typeLabel, filterPlaces, loadPlaces, escapeHtml,
        getStoredUserPoint, setStoredUserPoint } = window.NatureData;
const { placeCardHTML } = window.NatureCard;
const { t, localize, applyStaticTranslations, buildLanguageSwitcher } = window.NatureI18n;

const state = {
  places: [],
  filtered: [],
  userPoint: getStoredUserPoint(),
  pickMode: false,
  activePlaceId: null,
};

let map;
let markerLayer;
let userMarker = null;

const $ = (id) => document.getElementById(id);

function showToast(text) {
  const toast = $("toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => (toast.hidden = true), 3000);
}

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
  $("site-title").textContent = localize(CONFIG.site.title);
  $("site-subtitle").textContent = localize(CONFIG.site.subtitle);
}

function buildFilterSelects() {
  const dict = window.I18N[window.NatureI18n.current];
  $("filter-season").innerHTML =
    `<option value="all">${escapeHtml(t("filters.allSeasons"))}</option>` +
    Object.entries(dict.seasons)
      .map(([key, label]) => `<option value="${key}">${escapeHtml(label)}</option>`)
      .join("");
  $("filter-difficulty").innerHTML =
    `<option value="any">${escapeHtml(t("filters.any"))}</option>` +
    Object.entries(dict.difficulties)
      .map(([key, label]) => `<option value="${key}">${escapeHtml(label)} ${escapeHtml(t("filters.orEasier"))}</option>`)
      .join("");
}

function initMap() {
  map = L.map("map").setView(CONFIG.map.center, CONFIG.map.zoom);
  L.tileLayer(CONFIG.map.tileUrl, { attribution: CONFIG.map.tileAttribution }).addTo(map);
  markerLayer = L.layerGroup().addTo(map);

  // Клик по карте — только в режиме выбора точки пользователя.
  map.on("click", (e) => {
    if (state.pickMode) setUserPoint(e.latlng.lat, e.latlng.lng, "click");
  });

  if (state.userPoint) restoreUserMarker(state.userPoint);
}

function restoreUserMarker(point) {
  userMarker = L.marker([point.lat, point.lng], {
    draggable: true,
    icon: L.divIcon({
      className: "",
      html: `<div class="user-marker"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    }),
  }).addTo(map);
  userMarker.on("dragend", () => {
    const ll = userMarker.getLatLng();
    setUserPoint(ll.lat, ll.lng, "drag");
  });
}

async function loadData() {
  try {
    state.places = await loadPlaces();
  } catch (err) {
    showToast(t("toasts.loadError"));
    console.error(err);
    return;
  }

  const types = [...new Set(state.places.map((p) => p.type))].sort(
    (a, b) => typeLabel(a).localeCompare(typeLabel(b), window.NatureI18n.current)
  );
  $("filter-type").innerHTML =
    `<option value="all">${escapeHtml(t("filters.allTypes"))}</option>` +
    types.map((tp) => `<option value="${tp}">${escapeHtml(typeLabel(tp))}</option>`).join("");

  $("places-count").textContent = t("map.totalPlaces", { count: state.places.length });

  if (state.userPoint) syncDistanceControls();
  applyFilters();

  const hashId = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (hashId) {
    const place = state.places.find((p) => p.id === hashId);
    if (place) openDetail(place, { fly: true });
  }
}

function readFilters() {
  return {
    query: $("filter-search").value.trim().toLowerCase(),
    type: $("filter-type").value,
    season: $("filter-season").value,
    difficulty: $("filter-difficulty").value,
    maxTrailKm: parseFloat($("filter-trail").value),
    maxDistanceKm: parseFloat($("filter-distance").value),
    onlyWithTrail: $("filter-only-trail").checked,
    sort: $("filter-sort").value,
  };
}

function applyFilters() {
  state.filtered = filterPlaces(state.places, readFilters(), state.userPoint);
  renderMarkers();
}

// Маркер открытого места подсвечивается и становится крупнее,
// остальные — обычным размером.
let markersById = new Map();

function updateMarkerSelection() {
  for (const [id, marker] of markersById) {
    const el = marker.getElement()?.querySelector(".place-marker");
    if (el) el.classList.toggle("is-selected", id === state.activePlaceId);
  }
}

function renderMarkers() {
  markerLayer.clearLayers();
  markersById.clear();
  for (const place of state.filtered) {
    const meta = TYPE_META[place.type] ?? { icon: "🏞️" };
    const marker = L.marker([place.lat, place.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="place-marker"><span>${meta.icon}</span></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 30],
      }),
    });
    marker.on("click", () => openDetail(place, { fly: false }));
    marker.addTo(markerLayer);
    markersById.set(place.id, marker);
  }
  updateMarkerSelection();
}

// ---------- Карточка места ----------

function openDetail(place, { fly } = {}) {
  state.activePlaceId = place.id;
  $("detail-content").innerHTML = placeCardHTML(place, {
    userPoint: state.userPoint,
    showPlacePageLink: true,
  });
  $("detail-panel").hidden = false;
  updateMarkerSelection();

  if (fly) map.flyTo([place.lat, place.lng], Math.max(map.getZoom(), 11));
}

function closeDetail() {
  $("detail-panel").hidden = true;
  state.activePlaceId = null;
  updateMarkerSelection();
}

// Перерисовка уже открытой карточки, когда точка пользователя
// установлена, перемещена или сброшена — чтобы блок «От вашей
// точки» всегда соответствовал актуальной точке.
function refreshOpenDetail() {
  if (!state.activePlaceId || $("detail-panel").hidden) return;
  const place = state.places.find((p) => p.id === state.activePlaceId);
  if (place) {
    $("detail-content").innerHTML = placeCardHTML(place, {
      userPoint: state.userPoint,
      showPlacePageLink: true,
    });
  }
}

// ---------- Точка пользователя ----------

function setUserPoint(lat, lng, source) {
  state.userPoint = { lat, lng };
  setStoredUserPoint(state.userPoint); // страницы списка и места увидят ту же точку

  if (userMarker) map.removeLayer(userMarker);
  restoreUserMarker(state.userPoint);
  setPickMode(false);
  syncDistanceControls();
  updateUserPointStatus();
  applyFilters();
  refreshOpenDetail();
  if (source !== "drag") showToast(source === "geolocation" ? t("toasts.geoSuccess") : t("toasts.pointSet"));
}

function clearUserPoint() {
  state.userPoint = null;
  setStoredUserPoint(null);
  if (userMarker) { map.removeLayer(userMarker); userMarker = null; }
  syncDistanceControls();
  updateUserPointStatus();
  applyFilters();
  refreshOpenDetail();
}

function syncDistanceControls() {
  $("btn-clear-point").hidden = !state.userPoint;
  $("field-distance").classList.toggle("disabled", !state.userPoint);
  $("sort-distance-option").disabled = !state.userPoint;
  if (!state.userPoint && $("filter-sort").value === "distance") $("filter-sort").value = "name";
}

function updateUserPointStatus() {
  $("user-point-status").textContent = state.userPoint
    ? t("userPoint.pointStatus", { lat: state.userPoint.lat.toFixed(4), lng: state.userPoint.lng.toFixed(4) })
    : t("userPoint.notSet");
}

function setPickMode(on) {
  state.pickMode = on;
  $("btn-pick-point").classList.toggle("active", on);
  $("btn-pick-point").textContent = on ? t("userPoint.cancelPick") : t("userPoint.pick");
  $("pick-mode-hint").hidden = !on;
  map.getContainer().style.cursor = on ? "crosshair" : "";
}

// ---------- Привязка событий ----------

function bindEvents() {
  $("btn-geolocation").addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast(t("toasts.geoUnsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserPoint(pos.coords.latitude, pos.coords.longitude, "geolocation"),
      () => showToast(t("toasts.geoFail")),
      { enableHighAccuracy: true }
    );
  });

  $("btn-pick-point").addEventListener("click", () => setPickMode(!state.pickMode));
  $("btn-clear-point").addEventListener("click", clearUserPoint);
  $("detail-close").addEventListener("click", closeDetail);

  for (const id of ["filter-search", "filter-type", "filter-season", "filter-difficulty", "filter-sort"]) {
    $(id).addEventListener("input", applyFilters);
    $(id).addEventListener("change", applyFilters);
  }
  $("filter-trail").addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    $("filter-trail-output").textContent = v >= 15 ? t("filters.unlimited") : t("filters.upToKm", { value: v });
    applyFilters();
  });
  $("filter-distance").addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    $("filter-distance-output").textContent = v >= 500 ? t("filters.unlimited") : t("filters.upToKm", { value: v });
    applyFilters();
  });
  $("filter-only-trail").addEventListener("change", applyFilters);

  $("btn-reset-filters").addEventListener("click", () => {
    $("filter-search").value = "";
    $("filter-type").value = "all";
    $("filter-season").value = "all";
    $("filter-difficulty").value = "any";
    $("filter-trail").value = "15";
    $("filter-trail-output").textContent = t("filters.unlimited");
    $("filter-distance").value = "500";
    $("filter-distance-output").textContent = t("filters.unlimited");
    $("filter-only-trail").checked = false;
    $("filter-sort").value = "name";
    applyFilters();
  });
}

applyConfig();
buildFilterSelects();
applyStaticTranslations();
buildLanguageSwitcher($("lang-switcher"));
initMap();
bindEvents();
updateUserPointStatus();
$("filter-trail-output").textContent = t("filters.unlimited");
$("filter-distance-output").textContent = t("filters.unlimited");
if (state.userPoint) syncDistanceControls();
loadData();
