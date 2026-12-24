"use strict";

// ============================================================
//  Общие данные и утилиты для всех страниц сайта.
//  Загружается после config.js, до страничного скрипта.
// ============================================================

window.NatureData = (() => {
  // Иконки типов — здесь, подписи — в словаре переводов (js/i18n.js),
  // потому что они зависят от текущего языка.
  const TYPE_META = {
    waterfall: { icon: "💧" },
    peak: { icon: "⛰️" },
    lake: { icon: "🌊" },
    canyon: { icon: "🏜️" },
    forest: { icon: "🌲" },
    cave: { icon: "🕳️" },
    beach: { icon: "🏖️" },
    meadow: { icon: "🌼" },
    river: { icon: "🏞️" },
    valley: { icon: "🏞️" },
    bog: { icon: "🌿" },
    cliff: { icon: "🪨" },
    park: { icon: "🌳" },
    coast: { icon: "🌊" },
    trail: { icon: "🥾" },
  };

  function typeLabel(type) {
    const label = window.NatureI18n.t(`types.${type}`);
    return label === `types.${type}` ? type : label;
  }

  const DIFFICULTY_ORDER = { easy: 1, medium: 2, hard: 3 };

  // Точка пользователя хранится в localStorage, чтобы страницы
  // (карта, список, карточка места) видели одну и ту же точку.
  const STORAGE_KEY = "nature-user-point";

  function getStoredUserPoint() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setStoredUserPoint(point) {
    try {
      if (point) localStorage.setItem(STORAGE_KEY, JSON.stringify(point));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* localStorage недоступен — работаем только в памяти страницы */
    }
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  function formatTravelTime(distanceKm) {
    const hours = distanceKm / window.APP_CONFIG.travel.avgSpeedKmh;
    if (hours < 1) return `≈ ${Math.max(1, Math.round(hours * 60))} ${window.NatureI18n.t("common.min")}`;
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    const unitH = window.NatureI18n.t("common.h");
    const unitMin = window.NatureI18n.t("common.min");
    return m === 0 ? `≈ ${h} ${unitH}` : `≈ ${h} ${unitH} ${m} ${unitMin}`;
  }

  function distanceFromUser(place, userPoint) {
    // Расстояние считается только при явно установленной точке
    // пользователя; без точки возвращается null, и блок
    // «От вашей точки» в карточке не показывается.
    if (!userPoint
      || typeof userPoint.lat !== "number" || typeof userPoint.lng !== "number"
      || !Number.isFinite(userPoint.lat) || !Number.isFinite(userPoint.lng)) {
      return null;
    }
    return haversineKm(userPoint.lat, userPoint.lng, place.lat, place.lng);
  }

  async function loadPlaces() {
    const response = await fetch("data/places.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  // Фильтрация + сортировка. Критерии — plain-объект:
  // { query, type, season, difficulty, maxTrailKm, maxDistanceKm,
  //   onlyWithTrail, sort }
  // maxTrailKm === 15 и maxDistanceKm === 500 означают
  // «без ограничений» (максимум слайдера).
  function filterPlaces(places, criteria, userPoint) {
    const filtered = places.filter((place) => {
      if (criteria.query) {
        // Поиск по локализованным (текущий язык) имени, региону и типу.
        const haystack = `${window.NatureI18n.localize(place.name)} ${window.NatureI18n.localize(place.region)} ${typeLabel(place.type)}`.toLowerCase();
        if (!haystack.includes(criteria.query)) return false;
      }
      if (criteria.type !== "all" && place.type !== criteria.type) return false;
      if (criteria.season !== "all" && !(place.bestSeasons ?? []).includes(criteria.season)) return false;
      if (criteria.difficulty !== "any" && place.difficulty) {
        if ((DIFFICULTY_ORDER[place.difficulty] ?? 0) > (DIFFICULTY_ORDER[criteria.difficulty] ?? 0)) return false;
      }
      if (criteria.maxTrailKm < 15) {
        if (place.trailLengthKm == null || place.trailLengthKm > criteria.maxTrailKm) return false;
      }
      if (criteria.onlyWithTrail && place.trailLengthKm == null) return false;
      if (userPoint && criteria.maxDistanceKm < 500) {
        const km = distanceFromUser(place, userPoint);
        if (km == null || km > criteria.maxDistanceKm) return false;
      }
      return true;
    });

    const by = {
      name: (a, b) => window.NatureI18n.localize(a.name).localeCompare(
        window.NatureI18n.localize(b.name), window.NatureI18n.current
      ),
      rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
      trail: (a, b) => (a.trailLengthKm ?? Infinity) - (b.trailLengthKm ?? Infinity),
      distance: (a, b) => (distanceFromUser(a, userPoint) ?? Infinity) - (distanceFromUser(b, userPoint) ?? Infinity),
    };
    return filtered.sort(by[criteria.sort] ?? by.name);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  return {
    TYPE_META,
    typeLabel,
    DIFFICULTY_ORDER,
    getStoredUserPoint,
    setStoredUserPoint,
    haversineKm,
    formatTravelTime,
    distanceFromUser,
    loadPlaces,
    filterPlaces,
    escapeHtml,
  };
})();
