/*
 * Hyc! — landing config.
 * TO JEDYNE MIEJSCE na linki do sklepów. Zmieniasz je tu, a potem podbijasz
 * `config.js?v=` w index.html i pobierz.html.
 * Puste ("") działa tylko lokalnie: baton pokazuje „Wkrótce" i jest nieklikalny, a QR
 * się nie pokazuje. Deploy z pustym appStore albo playStore kończy się błędem, bo
 * wstawia oba adresy do HTML jako statyczne href.
 * QR prowadzi na stały adres pobierz.html?qr=1, skąd ten plik kieruje
 * do sklepu pasującego do urządzenia.
 */
window.HYC_CONFIG = {
  // App Store (iPhone, iPad).
  appStore: "https://apps.apple.com/pl/app/hyc-mapy-dla-w%C4%99drowc%C3%B3w/id6793204849",

  // Google Play (Android).
  playStore: "https://play.google.com/store/apps/details?hl=pl&id=pl.hycdobudy.hyc_do_budy",

  // Reklama Meta Ep1 (utm_campaign=ep1_20s): te same sklepy ze znacznikiem kampanii.
  // Link App Store z App Store Connect, Analytics, Campaigns. Usunąć po 31.12.2026.
  appStoreEp1: "https://apps.apple.com/app/apple-store/id6793204849?pt=129044143&ct=meta_ep1_20s&mt=8",
  playStoreEp1: "https://play.google.com/store/apps/details?hl=pl&id=pl.hycdobudy.hyc_do_budy&referrer=utm_source%3Dmeta%26utm_campaign%3Dep1_20s",
};

// Stoi tutaj, a nie w main.js: pobierz.html ładuje ten plik w <head> przed fontem
// i stylami, więc przekierowanie do sklepu na nie nie czeka.
(function () {
  var cfg = window.HYC_CONFIG;
  var query = new URLSearchParams(location.search);
  if (query.get("utm_campaign") === "ep1_20s") {
    cfg.appStore = cfg.appStoreEp1;
    cfg.playStore = cfg.playStoreEp1;
  }
  if (!query.has("qr")) { return; }
  // iPadOS 13+ przedstawia się jako Mac, odróżnia go dopiero ekran dotykowy.
  var ua = navigator.userAgent || "";
  var isAppleMobile = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var storeUrl = isAppleMobile ? cfg.appStore : /Android/i.test(ua) ? cfg.playStore : "";
  if (storeUrl) { location.replace(storeUrl); }
})();
