"use strict";

// ============================================================
//  Переводы интерфейса.
//  Ключ верхнего уровня — код языка. Чтобы добавить язык,
//  достаточно добавить сюда его словарь и запись в
//  config.languages, а в data/places.json — переводы полей.
// ============================================================

window.I18N = {
  en: {
    nav: { map: "Map", allPlaces: "All places" },
    userPoint: {
      title: "📍 Your point",
      hint: "Set a point to see the distance and estimated travel time to each place.",
      geolocation: "My geolocation",
      pick: "Set on the map",
      cancelPick: "Cancel selection",
      clear: "Reset",
      notSet: "Point is not set",
      pointStatus: "Point: {lat}, {lng}",
      pickHint: "Selection mode: click on the map to set a point. Press the button again to cancel.",
    },
    filters: {
      title: "🔍 Filters",
      search: "Search by name",
      searchPlaceholder: "e.g. lake…",
      type: "Place type",
      allTypes: "All types",
      season: "Best season",
      allSeasons: "All seasons",
      difficulty: "Trail difficulty — no higher than",
      any: "Any",
      orEasier: "or easier",
      trailLength: "Trail length: ",
      distanceFromPoint: "Distance from your point: ",
      unlimited: "no limit",
      upToKm: "up to {value} km",
      onlyWithTrail: "Only places with a trail",
      sort: "Sort",
      sortName: "By name",
      sortRating: "By rating",
      sortTrail: "By trail length (shortest first)",
      sortDistance: "By distance from the point",
      reset: "Reset filters",
      hintList: "All places are on the separate “All places” page.",
      distanceHintNoPoint: "Distance from the point will appear once you set a point on the “Map” page.",
      distanceHintWithPoint: "Distance is measured from your point set on the “Map” page.",
    },
    toasts: {
      loadError: "Could not load data/places.json — open the site via a local server or GitHub Pages",
      geoSuccess: "Your geolocation has been determined",
      geoFail: "Could not determine geolocation — allow access or set the point manually",
      geoUnsupported: "The browser does not support geolocation",
      pointSet: "Point set",
    },
    map: { totalPlaces: "Total places: {count}" },
    list: {
      empty: "Nothing found. Try relaxing the filters.",
      error: "Could not load data/places.json — open the site via a local server or GitHub Pages.",
      openPlace: "Open place →",
    },
    card: {
      fromYourPoint: "📍 From your point",
      byStraightLine: "{km} km in a straight line · {time} (estimate at {speed} km/h)",
      trail: "🥾 Trail",
      length: "Length: {value} km",
      elevationGain: "Elevation gain: {value} m",
      approxTime: "Approximate time: {value} h",
      noTrail: "There is no trail — the place is directly accessible, with no mandatory route.",
      bestSeason: "Best time to visit:",
      rating: "Rating",
      difficulty: "Difficulty",
      trailLength: "Trail length",
      elevation: "Elevation gain",
      timeOnTrail: "Time on the trail",
      openPlacePage: "Open the place page",
      trailLengthValue: "{value} km",
      elevationValue: "{value} m",
      approxTimeValue: "≈ {value} h",
      coordinates: "Coordinates",
      book: "In the book",
      bookPage: "“100 pastaigu takas”, pp. {pages}",
    },
    route: { start: "Start", finish: "Finish" },
    placePage: {
      backAll: "← All places",
      notFound: "Place not found. Go back to the list of all places.",
      error: "Could not load data. Open the site via a local server or GitHub Pages.",
      showOnMap: "Show on the map",
    },
    common: { km: "km", min: "min", h: "h" },
    types: {
      waterfall: "Waterfall", peak: "Peak", lake: "Lake", canyon: "Canyon",
      forest: "Forest", cave: "Cave", beach: "Beach", meadow: "Meadow",
      river: "River", valley: "Valley",
      bog: "Bog", cliff: "Cliff", park: "Park", coast: "Coast", trail: "Trail",
    },
    seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
    difficulties: { easy: "Easy", medium: "Medium", hard: "Hard" },
  },

  ru: {
    nav: { map: "Карта", allPlaces: "Все места" },
    userPoint: {
      title: "📍 Ваша точка",
      hint: "Поставьте точку, чтобы видеть расстояние и примерное время в пути до каждого места.",
      geolocation: "Моя геолокация",
      pick: "Поставить на карте",
      cancelPick: "Отменить выбор",
      clear: "Сбросить",
      notSet: "Точка не установлена",
      pointStatus: "Точка: {lat}, {lng}",
      pickHint: "Режим выбора: кликните по карте, чтобы поставить точку. Нажмите кнопку ещё раз, чтобы отменить.",
    },
    filters: {
      title: "🔍 Фильтры",
      search: "Поиск по названию",
      searchPlaceholder: "Например: озеро…",
      type: "Тип места",
      allTypes: "Все типы",
      season: "Лучший сезон",
      allSeasons: "Все сезоны",
      difficulty: "Сложность тропы — не выше",
      any: "Любая",
      orEasier: "и проще",
      trailLength: "Длина тропы: ",
      distanceFromPoint: "Расстояние от вашей точки: ",
      unlimited: "без ограничений",
      upToKm: "до {value} км",
      onlyWithTrail: "Только места с тропой",
      sort: "Сортировка",
      sortName: "По названию",
      sortRating: "По рейтингу",
      sortTrail: "По длине тропы (короткие сначала)",
      sortDistance: "По расстоянию от точки",
      reset: "Сбросить фильтры",
      hintList: "Список всех мест — на отдельной странице «Все места».",
      distanceHintNoPoint: "Расстояние от точки появится, если вы поставите точку на странице «Карта».",
      distanceHintWithPoint: "Расстояние считается от вашей точки, установленной на странице «Карта».",
    },
    toasts: {
      loadError: "Не удалось загрузить data/places.json — откройте сайт через локальный сервер или GitHub Pages",
      geoSuccess: "Ваша геолокация определена",
      geoFail: "Не удалось определить геолокацию — разрешите доступ или поставьте точку вручную",
      geoUnsupported: "Браузер не поддерживает геолокацию",
      pointSet: "Точка установлена",
    },
    map: { totalPlaces: "Всего мест: {count}" },
    list: {
      empty: "Ничего не найдено. Попробуйте ослабить фильтры.",
      error: "Не удалось загрузить data/places.json — откройте сайт через локальный сервер или GitHub Pages.",
      openPlace: "Открыть место →",
    },
    card: {
      fromYourPoint: "📍 От вашей точки",
      byStraightLine: "{km} км по прямой · {time} (оценка по скорости {speed} км/ч)",
      trail: "🥾 Тропа",
      length: "Длина: {value} км",
      elevationGain: "Набор высоты: {value} м",
      approxTime: "Примерное время: {value} ч",
      noTrail: "Тропы нет — место доступно напрямую, без обязательного маршрута.",
      bestSeason: "Лучшее время для посещения:",
      rating: "Рейтинг",
      difficulty: "Сложность",
      trailLength: "Длина тропы",
      elevation: "Набор высоты",
      timeOnTrail: "Время по тропе",
      openPlacePage: "Открыть страницу места",
      trailLengthValue: "{value} км",
      elevationValue: "{value} м",
      approxTimeValue: "≈ {value} ч",
      coordinates: "Координаты",
      book: "В книге",
      bookPage: "«100 pastaigu takas», стр. {pages}",
    },
    route: { start: "Старт", finish: "Финиш" },
    placePage: {
      backAll: "← Все места",
      notFound: "Место не найдено. Вернуться к списку всех мест.",
      error: "Не удалось загрузить данные. Откройте сайт через локальный сервер или GitHub Pages.",
      showOnMap: "Показать на карте",
    },
    common: { km: "км", min: "мин", h: "ч" },
    types: {
      waterfall: "Водопад", peak: "Вершина", lake: "Озеро", canyon: "Каньон",
      forest: "Лес", cave: "Пещера", beach: "Пляж", meadow: "Луг / поляна",
      river: "Река", valley: "Долина",
      bog: "Болото", cliff: "Скала", park: "Парк", coast: "Берег", trail: "Тропа",
    },
    seasons: { spring: "Весна", summer: "Лето", autumn: "Осень", winter: "Зима" },
    difficulties: { easy: "Лёгкая", medium: "Средняя", hard: "Сложная" },
  },

  lv: {
    nav: { map: "Karte", allPlaces: "Visi objekti" },
    userPoint: {
      title: "📍 Jūsu punkts",
      hint: "Iestādiet punktu, lai redzētu attālumu un aptuvenu ceļošanas laiku līdz katram objektam.",
      geolocation: "Mana ģeolokācija",
      pick: "Iestādīt kartē",
      cancelPick: "Atcelt izvēli",
      clear: "Atiestāt",
      notSet: "Punkts nav iestatīts",
      pointStatus: "Punkts: {lat}, {lng}",
      pickHint: "Izvēles režīms: noklikšķiniet kartē, lai iestādītu punktu. Nospiediet pogu vēlreiz, lai atceltu.",
    },
    filters: {
      title: "🔍 Filtri",
      search: "Meklēt pēc nosaukuma",
      searchPlaceholder: "piemēram, ezers…",
      type: "Objekta tips",
      allTypes: "Visi tipi",
      season: "Labākais sezona",
      allSeasons: "Visas sezonas",
      difficulty: "Takas grūtība — ne augstāka par",
      any: "Jebkuru",
      orEasier: "vai vieglāku",
      trailLength: "Takas garums: ",
      distanceFromPoint: "Attālums no jūsu punkta: ",
      unlimited: "bez ierobežojuma",
      upToKm: "līdz {value} km",
      onlyWithTrail: "Tikai objekti ar taku",
      sort: "Kārtot",
      sortName: "Pēc nosaukuma",
      sortRating: "Pēc vērtējuma",
      sortTrail: "Pēc takas garuma (īsākās pirmās)",
      sortDistance: "Pēc attāluma no punkta",
      reset: "Atiestāt filtrus",
      hintList: "Visi objekti atrodas atsevišķajā lapā „Visi objekti”.",
      distanceHintNoPoint: "Attālums no punkta parādīsies, kad iestatīsit punktu lapā „Karte”.",
      distanceHintWithPoint: "Attālums tiek mērīts no jūsu punkta, kas iestatīts lapā „Karte”.",
    },
    toasts: {
      loadError: "Neizdevās ielādēt data/places.json — atveriet vietni caur vietējo serveri vai GitHub Pages",
      geoSuccess: "Jūsu ģeolokācija ir noteikta",
      geoFail: "Neizdevās noteikt ģeolokāciju — atļaujiet piekļuvi vai iestādiet punktu manuāli",
      geoUnsupported: "Pārlūks neatbalsta ģeolokāciju",
      pointSet: "Punkts iestatīts",
    },
    map: { totalPlaces: "Kopā objektu: {count}" },
    list: {
      empty: "Neatradās nekas. Mēģiniet atslābināt filtrus.",
      error: "Neizdevās ielādēt data/places.json — atveriet vietni caur vietējo serveri vai GitHub Pages.",
      openPlace: "Atvērt objektu →",
    },
    card: {
      fromYourPoint: "📍 No jūsu punkta",
      byStraightLine: "{km} km pa tiešu līniju · {time} (aptuveni ar ātrumu {speed} km/h)",
      trail: "🥾 Taka",
      length: "Garums: {value} km",
      elevationGain: "Augstuma pieaugums: {value} m",
      approxTime: "Aptuvenais laiks: {value} st.",
      noTrail: "Takas nav — objekts ir pieejams tieši, bez obligāta maršruta.",
      bestSeason: "Labākais laiks apmeklējumam:",
      rating: "Vērtējums",
      difficulty: "Grūtība",
      trailLength: "Takas garums",
      elevation: "Augstuma pieaugums",
      timeOnTrail: "Laiks takā",
      openPlacePage: "Atvērt objekta lapu",
      trailLengthValue: "{value} km",
      elevationValue: "{value} m",
      approxTimeValue: "≈ {value} st.",
      coordinates: "Koordinātas",
      book: "Grāmatā",
      bookPage: "„100 pastaigu takas”, lpp. {pages}",
    },
    route: { start: "Starts", finish: "Finišs" },
    placePage: {
      backAll: "← Visi objekti",
      notFound: "Objekts nav atrasts. Atgriezieties visu objektu sarakstā.",
      error: "Neizdevās ielādēt datus. Atveriet vietni caur vietējo serveri vai GitHub Pages.",
      showOnMap: "Rādīt kartē",
    },
    common: { km: "km", min: "min", h: "st." },
    types: {
      waterfall: "Ūdenskritums", peak: "Paugurs", lake: "Ezers", canyon: "Kanyonss",
      forest: "Mežs", cave: "Ala", beach: "Pludmale", meadow: "Pļava",
      river: "Upe", valley: "Ieleja",
      bog: "Purvs", cliff: "Klints", park: "Parks", coast: "Krasts", trail: "Taka",
    },
    seasons: { spring: "Pavasaris", summer: "Vasara", autumn: "Rudens", winter: "Ziema" },
    difficulties: { easy: "Viegla", medium: "Vidēja", hard: "Grūta" },
  },
};

// ============================================================
//  Движок i18n: выбор языка, переводы, локализация полей данных.
// ============================================================

window.NatureI18n = (() => {
  const CONFIG = window.APP_CONFIG;
  const STORAGE_KEY = "nature-lang";

  function supportedCodes() {
    return (CONFIG.languages || []).map((l) => l.code);
  }

  // Порядок определения: сохранённый выбор → ?lang= → язык
  // браузера (если он поддерживается) → defaultLanguage из конфига.
  function getLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && supportedCodes().includes(saved)) return saved;
    } catch { /* localStorage недоступен */ }
    const param = new URLSearchParams(location.search).get("lang");
    if (param && supportedCodes().includes(param)) return param;
    const browser = (navigator.language || "").slice(0, 2).toLowerCase();
    if (supportedCodes().includes(browser)) return browser;
    return CONFIG.defaultLanguage || supportedCodes()[0] || "en";
  }

  const current = getLanguage();

  function lookup(dict, key) {
    return key.split(".").reduce((obj, part) => obj?.[part], dict);
  }

  function t(key, params = {}) {
    let value = lookup(window.I18N[current], key);
    if (value == null && current !== CONFIG.defaultLanguage) {
      value = lookup(window.I18N[CONFIG.defaultLanguage], key);
    }
    if (value == null) return key;
    if (typeof value === "string" && params) {
      for (const [name, replacement] of Object.entries(params)) {
        value = value.replaceAll(`{${name}}`, replacement);
      }
    }
    return value;
  }

  // Локализованное поле данных: объект {en: "…", ru: "…"} или строка.
  // Если перевода на текущий язык нет — фолбэк на defaultLanguage,
  // затем на первое доступное значение.
  function localize(value, lang = current) {
    if (value == null) return value;
    if (typeof value === "string") return value;
    if (typeof value === "object") {
      return value[lang] ?? value[CONFIG.defaultLanguage] ?? Object.values(value)[0] ?? "";
    }
    return value;
  }

  function setLanguage(code) {
    if (!supportedCodes().includes(code)) return;
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* ignore */ }
    location.reload();
  }

  // Статичные надписи в HTML: <span data-i18n="filters.title">…
  // и плейсхолдеры: <input data-i18n-placeholder="filters.searchPlaceholder">.
  function applyStaticTranslations(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
  }

  function buildLanguageSwitcher(selectEl) {
    if (!selectEl) return;
    selectEl.innerHTML = CONFIG.languages
      .map((l) => `<option value="${l.code}" ${l.code === current ? "selected" : ""}>${l.label}</option>`)
      .join("");
    selectEl.addEventListener("change", (e) => setLanguage(e.target.value));
  }

  return { getLanguage, current, t, localize, setLanguage, applyStaticTranslations, buildLanguageSwitcher, supportedCodes };
})();
