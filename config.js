

window.APP_CONFIG = {

  languages: [
    { code: "lv", label: "Latviešu" },
    { code: "en", label: "English" },
    { code: "ru", label: "Русский" },
  ],
  defaultLanguage: "en",

  site: {
    title: {
      lv: "Dabas takas Latvijā",
      en: "Nature Trails of Latvia",
      ru: "Природные тропы Латвии",
    },
    subtitle: {
      lv: "Latvijas 100 skaistākās pastaigu takas un citi dabas brīnumi",
      en: "Latvia's 100 most beautiful walking trails and other natural wonders",
      ru: "100 красивейших пешеходных троп Латвии и другие природные чудеса",
    },
    countryName: "Latvia",
  },

  map: {
    center: [56.9, 24.6],
    zoom: 7,
    tileUrl: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    tileAttribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },

  travel: {
    avgSpeedKmh: 50, 
  },

  theme: {
    primary: "#2e7d4f", 
    primaryDark: "#1f5c39",
    accent: "#e8a33d", 
    background: "#f6f4ee",
    surface: "#ffffff",
    text: "#23281f",
    muted: "#6f7a6a",
    border: "#ddd8c8",
  },

};
