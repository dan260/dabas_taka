"use strict";

// ============================================================
//  Рендер карточки места.
//  Используется страницей карты (панель) и страницей места.
//  Все подписи — из словаря переводов (js/i18n.js), текстовые
//  поля места локализуются через NatureI18n.localize().
//  Маршруты троп пока не показываются: в карточке только
//  характеристики тропы (длина, набор высоты, время).
// ============================================================

window.NatureCard = (() => {
  const { TYPE_META, typeLabel, distanceFromUser, formatTravelTime, escapeHtml } = window.NatureData;
  const { t, localize } = window.NatureI18n;
  const CONFIG = window.APP_CONFIG;

  function placeCardHTML(place, { userPoint = null, showPlacePageLink = false } = {}) {
    const meta = TYPE_META[place.type] ?? { icon: "🏞️" };
    const km = distanceFromUser(place, userPoint);

    const distanceBlock = km != null
      ? `<div class="detail-section"><h3>${escapeHtml(t("card.fromYourPoint"))}</h3>
           <p>${escapeHtml(t("card.byStraightLine", {
             km: km.toFixed(1),
             time: formatTravelTime(km),
             speed: CONFIG.travel.avgSpeedKmh,
           }))}</p></div>`
      : "";

    const coordsBlock = `<div class="detail-section"><h3>${escapeHtml(t("card.coordinates"))}</h3>
      <p>${place.lat.toFixed(4)}, ${place.lng.toFixed(4)}</p></div>`;

    const bookBlock = place.bookPage
      ? `<div class="detail-section"><h3>${escapeHtml(t("card.book"))}</h3>
           <p>${escapeHtml(t("card.bookPage", { pages: place.bookPage }))}</p></div>`
      : "";

    let trailBlock;
    if (place.trailLengthKm != null) {
      trailBlock = `<div class="detail-section"><h3>${escapeHtml(t("card.trail"))}</h3>
        ${place.trailLengthKm != null ? `<p>${escapeHtml(t("card.length", { value: place.trailLengthKm }))}</p>` : ""}
        ${place.elevationGainM != null ? `<p>${escapeHtml(t("card.elevationGain", { value: place.elevationGainM }))}</p>` : ""}
        ${place.durationHours != null ? `<p>${escapeHtml(t("card.approxTime", { value: place.durationHours }))}</p>` : ""}
      </div>`;
    } else {
      trailBlock = `<div class="detail-section"><h3>${escapeHtml(t("card.trail"))}</h3>
        <p class="route-note">${escapeHtml(t("card.noTrail"))}</p></div>`;
    }

    const placeLink = showPlacePageLink
      ? `<div class="detail-section"><a class="btn btn-primary" href="place.html?id=${encodeURIComponent(place.id)}">${escapeHtml(t("card.openPlacePage"))}</a></div>`
      : "";

    const seasonBadges = (place.bestSeasons ?? [])
      .map((s) => `<span class="badge">${escapeHtml(t(`seasons.${s}`) === `seasons.${s}` ? s : t(`seasons.${s}`))}</span>`)
      .join("");

    return `
      <div class="detail-hero">${place.image ? `<img src="${escapeHtml(place.image)}" alt="">` : `<span>${meta.icon}</span>`}</div>
      <h2>${escapeHtml(localize(place.name))}</h2>
      <p class="detail-region">${escapeHtml(typeLabel(place.type))} · ${escapeHtml(localize(place.region ?? ""))}</p>
      <p class="detail-description">${escapeHtml(localize(place.description ?? ""))}</p>
      <div class="meta-grid">
        ${place.rating != null ? `<div><div class="label">${escapeHtml(t("card.rating"))}</div>★ ${place.rating.toFixed(1)}</div>` : ""}
        ${place.difficulty ? `<div><div class="label">${escapeHtml(t("card.difficulty"))}</div>${escapeHtml(t(`difficulties.${place.difficulty}`))}</div>` : ""}
        ${place.trailLengthKm != null ? `<div><div class="label">${escapeHtml(t("card.trailLength"))}</div>${escapeHtml(t("card.trailLengthValue", { value: place.trailLengthKm }))}</div>` : ""}
        ${place.elevationGainM != null ? `<div><div class="label">${escapeHtml(t("card.elevation"))}</div>${escapeHtml(t("card.elevationValue", { value: place.elevationGainM }))}</div>` : ""}
        ${place.durationHours != null ? `<div><div class="label">${escapeHtml(t("card.timeOnTrail"))}</div>${escapeHtml(t("card.approxTimeValue", { value: place.durationHours }))}</div>` : ""}
      </div>
      ${seasonBadges ? `<div><strong>${escapeHtml(t("card.bestSeason"))}</strong></div><div class="season-badges">${seasonBadges}</div>` : ""}
      ${distanceBlock}
      ${trailBlock}
      ${coordsBlock}
      ${bookBlock}
      ${placeLink}`;
  }

  return { placeCardHTML };
})();
