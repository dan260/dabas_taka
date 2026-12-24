"use strict";

// ============================================================
//  Страница «Все места»: сетка карточек со всеми фильтрами.
//  Клик по карточке — отдельная страница места (place.html?id=).
// ============================================================

const CONFIG = window.APP_CONFIG;
const { TYPE_META, typeLabel, filterPlaces, distanceFromUser, formatTravelTime, loadPlaces,
        escapeHtml, getStoredUserPoint } = window.NatureData;
const { t, localize, applyStaticTranslations, buildLanguageSwitcher } = window.NatureI18n;

const state = {
  places: [],
  userPoint: getStoredUserPoint(),
};

const $ = (id) => document.getElementById(id);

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
  document.title = `${localize(CONFIG.site.title)} — ${t("nav.allPlaces")}`;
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

function renderGrid() {
  const filtered = filterPlaces(state.places, readFilters(), state.userPoint);
  $("list-empty").hidden = filtered.length > 0;

  $("places-grid").innerHTML = filtered
    .map((place) => {
      const meta = TYPE_META[place.type] ?? { icon: "🏞️" };
      const thumb = place.image
        ? `<img src="${escapeHtml(place.image)}" alt="">`
        : `<span>${meta.icon}</span>`;
      const badges = [];
      if (place.rating != null) badges.push(`★ ${place.rating.toFixed(1)}`);
      if (place.trailLengthKm != null) badges.push(`🚶 ${place.trailLengthKm} ${t("common.km")}`);
      if (place.difficulty) badges.push(escapeHtml(t(`difficulties.${place.difficulty}`)));
      const km = distanceFromUser(place, state.userPoint);
      if (km != null) badges.push(`<span class="badge badge-distance">📍 ${km.toFixed(1)} ${t("common.km")} · ${formatTravelTime(km)}</span>`);

      return `
        <a class="catalog-card" href="place.html?id=${encodeURIComponent(place.id)}">
          <div class="thumb">${thumb}</div>
          <h3>${escapeHtml(localize(place.name))}</h3>
          <div class="place-meta">${escapeHtml(typeLabel(place.type))} · ${escapeHtml(localize(place.region ?? ""))}</div>
          <div class="place-meta">${badges.join(" ")}</div>
          <div class="place-meta">📍 ${place.lat.toFixed(4)}, ${place.lng.toFixed(4)}${place.bookPage ? ` · ${escapeHtml(t("card.bookPage", { pages: place.bookPage }))}` : ""}</div>
          <span class="catalog-card-link">${escapeHtml(t("list.openPlace"))}</span>
        </a>`;
    })
    .join("");
}

async function loadData() {
  try {
    state.places = await loadPlaces();
  } catch (err) {
    $("list-error").hidden = false;
    $("list-error").textContent = t("list.error");
    console.error(err);
    return;
  }

  const types = [...new Set(state.places.map((p) => p.type))].sort(
    (a, b) => typeLabel(a).localeCompare(typeLabel(b), window.NatureI18n.current)
  );
  $("filter-type").innerHTML =
    `<option value="all">${escapeHtml(t("filters.allTypes"))}</option>` +
    types.map((tp) => `<option value="${tp}">${escapeHtml(typeLabel(tp))}</option>`).join("");

  if (state.userPoint) {
    $("field-distance").classList.remove("disabled");
    $("sort-distance-option").disabled = false;
    $("distance-hint").textContent = t("filters.distanceHintWithPoint");
  }
  renderGrid();
}

function bindEvents() {
  for (const id of ["filter-search", "filter-type", "filter-season", "filter-difficulty", "filter-sort"]) {
    $(id).addEventListener("input", renderGrid);
    $(id).addEventListener("change", renderGrid);
  }
  $("filter-trail").addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    $("filter-trail-output").textContent = v >= 15 ? t("filters.unlimited") : t("filters.upToKm", { value: v });
    renderGrid();
  });
  $("filter-distance").addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    $("filter-distance-output").textContent = v >= 500 ? t("filters.unlimited") : t("filters.upToKm", { value: v });
    renderGrid();
  });
  $("filter-only-trail").addEventListener("change", renderGrid);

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
    renderGrid();
  });
}

applyConfig();
buildFilterSelects();
applyStaticTranslations();
buildLanguageSwitcher($("lang-switcher"));
bindEvents();
$("filter-trail-output").textContent = t("filters.unlimited");
$("filter-distance-output").textContent = t("filters.unlimited");
loadData();
