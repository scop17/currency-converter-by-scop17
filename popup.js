function getApiDateStr() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getRatesUrls() {
  const dateStr = getApiDateStr();
  return [
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${dateStr}/v1/currencies/usd.min.json`,
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json`,
    `https://${dateStr}.currency-api.pages.dev/v1/currencies/usd.min.json`,
    `https://latest.currency-api.pages.dev/v1/currencies/usd.min.json`
  ];
}

function getNamesUrls() {
  const dateStr = getApiDateStr();
  return [
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${dateStr}/v1/currencies.min.json`,
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.min.json`,
    `https://${dateStr}.currency-api.pages.dev/v1/currencies.min.json`,
    `https://latest.currency-api.pages.dev/v1/currencies.min.json`
  ];
}

const CACHE_KEY = 'usd_uah_rate_data';
const CURRENCIES_LIST_KEY = 'active_currencies_list';
const SETTINGS_KEY = 'converter_settings_v1';
const LAST_VALUE_KEY = 'converter_last_value';
const CACHE_DURATION_MS = 4 * 60 * 60 * 1000;

const cryptoSymbols = {
  btc: true, eth: true, usdt: true, xrp: true, sol: true, ada: true,
  dot: true, trx: true, ltc: true, bch: true, xlm: true, uni: true,
  bnb: true, ton: true, neo: true, eos: true, vet: true, mkr: true,
  akt: true, ape: true, dai: true, dcr: true, enj: true,
  btg: true, btt: true, etc: true, eurc: true
};

const customCryptoUrls = {
  eurc: 'https://logo.svgcdn.com/token-branded/eurc.png'
};

const customFlagUrls = {
  xof: 'images/flags/CFA.webp',
  xcd: 'images/flags/XCD.webp'
};

const metalIcons = {
  xag: { color: '#90A1AD', text: 'Ag' },
  xau: { color: '#CA9200', text: 'Au' },
  xpd: { color: '#C1C1BB', text: 'Pd' },
  xpt: { color: '#8F8C84', text: 'Pt' }
};

const customNames = {
  eurc: 'EURC (Euro Coin)',
  kas: 'Kaspa',
  lunc: 'Terra Classic',
  ordi: 'ORDI',
  pepe: 'Pepe',
  xaf: 'Central African CFA Franc BEA',
  xec: 'eCash',
  zwl: 'Zimbabwean Dollar (2009)',
  zwg: 'Zimbabwean Dollar'
};

const allowedCurrencies = [
  '1inch', 'aave', 'ada', 'aed', 'afn', 'all', 'amd', 'aoa', 'ars', 'atom', 'aud', 'avax', 'awg', 'azn', 'bam', 'bbd', 'bdt', 'bgn', 'bhd', 'bif', 'bmd', 'bnb', 'bnd', 'bob', 'brl', 'bsd', 'btc', 'btg', 'btn', 'busd', 'bwp', 'byn', 'bzd', 'cad', 'cdf', 'chf', 'clp', 'cny', 'cop', 'crc', 'cup', 'cve', 'czk', 'dash', 'djf', 'dkk', 'doge', 'dop', 'dzd', 'egp', 'ern', 'etb', 'etc', 'eth', 'eur', 'eurc', 'fjd', 'fkp', 'gbp', 'gel', 'ggp', 'ghs', 'gip', 'gmd', 'gnf', 'gtq', 'gusd', 'gyd', 'hkd', 'hnl', 'hrk', 'htg', 'huf', 'idr', 'ils', 'imp', 'inr', 'iqd', 'irr', 'isk', 'jep', 'jmd', 'jod', 'jpy', 'kes', 'kgs', 'khr', 'kmf', 'kpw', 'krw', 'kwd', 'kyd', 'kzt', 'lak', 'lbp', 'lkr', 'lrd', 'lsl', 'ltc', 'ltl', 'lvl', 'lyd', 'mad', 'mdl', 'mga', 'mkd', 'mmk', 'mnt', 'mop', 'mru', 'mur', 'mvr', 'mwk', 'mxn', 'myr', 'mzn', 'nad', 'ngn', 'nio', 'nok', 'npr', 'nzd', 'omr', 'pab', 'pen', 'pepe', 'pgk', 'php', 'pkr', 'pln', 'pyg', 'qar', 'ron', 'rsd', 'rub', 'rwf', 'sar', 'sbd', 'scr', 'sdg', 'sek', 'sgd', 'shib', 'shp', 'sll', 'snx', 'sol', 'sos', 'srd', 'ssp', 'std', 'syp', 'szl', 'thb', 'tjs', 'tmt', 'tnd', 'top', 'trx', 'try', 'ttd', 'tvd', 'twd', 'tzs', 'uah', 'ugx', 'usd', 'usdc', 'usdt', 'uyu', 'uzs', 'val', 'ves', 'vnd', 'vuv', 'wst', 'xag', 'xau', 'xaut', 'xcd', 'xof', 'xpd', 'xpt', 'xrp', 'yer', 'zar', 'zmw', 'zwg', 'zwl'
];

const currencyCategories = {
  "Selected currencies": ["usd", "eur", "gbp", "inr", "jpy", "btc", "eth"],
  "Europa": ["all", "bam", "bgn", "byn", "chf", "czk", "dkk", "gel", "ggp", "gip", "hrk", "huf", "imp", "isk", "jep", "ltl", "lvl", "mdl", "mkd", "nok", "pln", "ron", "rsd", "sek", "uah", "val"],
  "Asia": ["amd", "afn", "azn", "bdt", "btn", "cny", "hkd", "idr", "kgs", "khr", "kpw", "krw", "kzt", "lak", "lkr", "mmk", "mnt", "mop", "mvr", "myr", "npr", "php", "pkr", "rub", "sgd", "thb", "tjs", "tmt", "try", "twd", "uzs", "vnd"],
  "Middle East": ["aed", "bhd", "ils", "iqd", "irr", "jod", "kwd", "lbp", "omr", "qar", "sar", "syp", "yer"],
  "North America": ["bbd", "bsd", "cad", "crc", "cup", "dop", "gtq", "htg", "jmd", "kyd", "mxn", "nio", "pab"],
  "South America": ["ars", "awg", "bob", "brl", "bwp", "bzd", "clp", "cop", "fkp", "pen", "pyg", "ttd", "uyu", "ves", "xcd"],
  "Africa": ["aoa", "bif", "bnd", "cdf", "cve", "djf", "dzd", "egp", "ern", "etb", "ghs", "gmd", "gnf", "gyd", "hnl", "kes", "kmf", "lrd", "lsl", "lyd", "mad", "mga", "mru", "mur", "mwk", "mzn", "nad", "ngn", "rwf", "scr", "sdg", "shp", "sll", "snx", "sos", "srd", "ssp", "std", "szl", "tnd", "tzs", "ugx", "xaf", "xof", "zar", "zmw", "zwg", "zwl"],
  "Oceania": ["aud", "bmd", "fjd", "nzd", "pgk", "sbd", "top", "tvd", "vuv", "wst"],
  "Cryptocurrencies": ["1inch", "aave", "ada", "atom", "avax", "bnb", "btg", "busd", "dash", "doge", "etc", "eurc", "gusd", "ltc", "pepe", "shib", "sol", "trx", "usdc", "usdt", "xaut", "xrp"],
  "Precious metals": ["xag", "xau", "xpd", "xpt"]
};

const codeToCategory = {};
for (const [cat, codes] of Object.entries(currencyCategories)) {
  for (const code of codes) {
    codeToCategory[code] = cat;
  }
}

const currencySymbols = {
  thb: '฿',
  bob: '$', aud: '$', bsd: '$', bbd: '$', bzd: '$', bmd: '$', bnd: '$', xcd: '$', gyd: '$', hkd: '$', zwd: '$', kyd: '$', cad: '$', lrd: '$', nad: '$', nzd: '$', sgd: '$', sbd: '$', usd: '$', srd: '$', twd: '$', ttd: '$', fjd: '$', jmd: '$', nio: '$', top: '$', mop: '$', ars: '$', dop: '$', cop: '$', cup: '$', mxn: '$', uyu: '$', clp: '$', brl: '$', wst: '$', cve: '$',
  kpw: '₩', krw: '₩',
  uah: '₴', pyg: '₲', vnd: '₫', eur: '€', jpy: '¥', cny: '¥', lak: '₭', crc: '₡', gel: '₾', try: '₺', azn: '₼', ngn: '₦', php: '₱',
  irr: 'IRR', yer: 'YR', qar: 'QR', omr: 'RO', sar: 'SR',
  khr: '៛', rub: '₽', inr: '₹',
  idr: '₨', mur: '₨', npr: '₨', pkr: '₨', lkr: '₨',
  ghs: '₵', bdt: '৳', kzt: '₸', mnt: '₮',
  awg: 'ƒ', huf: 'ƒ',
  gbp: '£', gip: '£', egp: '£', lbp: '£', shp: '£', syp: '£', sdg: '£', fkp: '£',
  ils: '₪',
  btc: '₿', eth: 'Ξ', ltc: 'Ł',
  xof: '₣', bif: '₣', xaf: '₣', gnf: '₣', djf: '₣', kmf: '₣', cdf: '₣', chf: '₣', rwf: '₣',
  all: 'L', hnl: 'L', lsl: 'L', mdl: 'L', ron: 'L', szl: 'L',
  dkk: 'kr', isk: 'kr', nok: 'kr', sek: 'kr',
  zmw: 'K', mwk: 'K', mmk: 'K', pgk: 'K',
  sos: 'S',
  byn: 'Br', etb: 'Br',
  dzd: 'DA', aoa: 'Kz', amd: '֏', afn: '؋', bhd: 'BD', bam: 'KM', bwp: 'P', btn: 'Nu', vuv: 'Vt', ves: 'Bs', htg: 'G', gmd: 'D', gtq: 'Q', mad: 'Dh', zwl: 'Z$', jod: 'JD', iqd: 'ID', kes: 'KSh', kgs: 'с', kwd: 'KD', lyd: 'LD', mru: 'UM', mga: 'Ar.', mkd: 'ден.', myr: 'RM', mvr: '.ރ', mzn: 'MT', aed: 'Dh', pab: 'B/.', pen: 'S/', pln: 'zł', scr: 'R', rsd: 'din.', sll: 'Le', tjs: 'с.', tzs: 'TSh', tnd: 'TD', tmt: 'm', ugx: 'USh', uzs: 'so’m', czk: 'Kč', ern: 'Nfk', zar: 'R', ssp: 'SSP'
};

const translations = window.translations || {};

const categoryKeysMap = {
  "Selected currencies": "categorySelected",
  "Europa": "categoryEuropa",
  "Asia": "categoryAsia",
  "Middle East": "categoryMiddleEast",
  "North America": "categoryNorthAmerica",
  "South America": "categorySouthAmerica",
  "Africa": "categoryAfrica",
  "Oceania": "categoryOceania",
  "Cryptocurrencies": "categoryCryptocurrencies",
  "Precious metals": "categoryPreciousMetals",
  "Остальные": "categoryOthers"
};

let settings = {
  theme: 'dark',
  lang: 'en',
  currencyPrecision: 2,
  cryptoPrecision: 8,
  numberFormat: '1,000.00',
  showSymbol: false,
  copyWithSymbol: false,
  selectionMode: 'tooltip'
};


function getEmoji(code) {
  code = code.toLowerCase();

  if (metalIcons[code]) {
    const metal = metalIcons[code];
    return `<div class="metal-icon" style="background-color: ${metal.color};">${metal.text}</div>`;
  }

  const isCrypto = code.length > 3 || cryptoSymbols[code];

  if (isCrypto) {
    const iconUrl = customCryptoUrls[code] || `https://assets.coincap.io/assets/icons/${code}@2x.png`;
    return `<img src="${iconUrl}" alt="${code}" class="flag-icon crypto-icon">`;
  }

  if (customFlagUrls[code]) {
    return `<img src="${customFlagUrls[code]}" alt="${code}" class="flag-icon">`;
  }

  const countryCode = code.substring(0, 2);

  return `<img src="https://flagcdn.com/w40/${countryCode}.png" alt="${code}" class="flag-icon">`;
}

document.addEventListener('error', function (e) {
  const target = e.target;
  if (target.tagName === 'IMG' && target.classList.contains('flag-icon')) {
    const span = document.createElement('span');
    span.className = 'fallback-flag';
    span.textContent = target.classList.contains('crypto-icon') ? '🪙' : '🏳️';
    target.replaceWith(span);
  }
}, true);

let activeCurrencies = ['usd', 'uah'];
let rates = null;
let currencyNames = null;
let isEditMode = false;
let currentBaseUsdValue = 1;

const listContainer = document.getElementById('currency-list');
const editBtn = document.getElementById('edit-btn');
const addCurrencyBtn = document.getElementById('add-currency-btn');

const modal = document.getElementById('currency-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const searchInput = document.getElementById('currency-search');
const modalList = document.getElementById('modal-currency-list');

const storage = {
  get: (key) => new Promise((resolve) => {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([key], (result) => resolve(result[key]));
    } else {
      const item = localStorage.getItem(key);
      resolve(item ? JSON.parse(item) : null);
    }
  }),
  set: (key, value) => new Promise((resolve) => {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [key]: value }, () => resolve());
    } else {
      localStorage.setItem(key, JSON.stringify(value));
      resolve();
    }
  })
};

function getCleanNumber(val, code) {
  if (!val) return '';
  const cryptoCurrenciesList = ["btc", "eth", "1inch", "aave", "ada", "atom", "avax", "bnb", "btg", "busd", "dash", "doge", "etc", "eurc", "gusd", "ltc", "pepe", "shib", "sol", "trx", "usdc", "usdt", "xaut", "xrp"];
  const isCrypto = cryptoCurrenciesList.includes(code);
  const precision = isCrypto ? settings.cryptoPrecision : settings.currencyPrecision;
  const numStr = Number(val.toFixed(precision)).toString();
  const showSym = settings.showSymbol;
  const symbolStr = showSym && currencySymbols[code] ? currencySymbols[code] : '';
  return `${symbolStr}${numStr}`;
}

function formatValue(num, code) {
  const showSym = settings.showSymbol;
  const symbolStr = showSym && currencySymbols[code] ? currencySymbols[code] : '';

  if (num === 0) return symbolStr + '0';
  const cryptoCurrenciesList = ["btc", "eth", "1inch", "aave", "ada", "atom", "avax", "bnb", "btg", "busd", "dash", "doge", "etc", "eurc", "gusd", "ltc", "pepe", "shib", "sol", "trx", "usdc", "usdt", "xaut", "xrp"];
  const isCrypto = cryptoCurrenciesList.includes(code);
  const precision = isCrypto ? settings.cryptoPrecision : settings.currencyPrecision;

  let formatted = num.toFixed(precision);
  if (formatted.indexOf('.') !== -1) {
    formatted = formatted.replace(/\.?0+$/, '');
  }
  if (formatted === '') return symbolStr + '0';

  const parts = formatted.split('.');
  let integerPart = parts[0];
  const decimalPart = parts[1] || '';

  let thousandsSeparator = '';
  let decimalSeparator = '.';

  if (settings.numberFormat === '1,000.00') {
    thousandsSeparator = ',';
    decimalSeparator = '.';
  } else if (settings.numberFormat === '1.000,00') {
    thousandsSeparator = '.';
    decimalSeparator = ',';
  } else if (settings.numberFormat === '1 000.00') {
    thousandsSeparator = ' ';
    decimalSeparator = '.';
  } else if (settings.numberFormat === '1 000,00') {
    thousandsSeparator = ' ';
    decimalSeparator = ',';
  }

  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator);
  const result = decimalPart ? (integerPart + decimalSeparator + decimalPart) : integerPart;
  return symbolStr + result;
}

function applyLanguage() {
  const lang = settings.lang;
  const t = { ...translations['en'], ...translations[lang] };

  const addBtn = document.getElementById('add-currency-btn');
  if (addBtn) {
    addBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      ${t.addBtn}
    `;
  }

  const editBtnEl = document.getElementById('edit-btn');
  if (editBtnEl) {
    editBtnEl.setAttribute('title', t.editBtn);
    editBtnEl.setAttribute('aria-label', t.editBtn);
  }

  document.querySelector('#currency-modal .modal-header h2').textContent = t.selectCurrency;
  document.getElementById('currency-search').setAttribute('placeholder', t.searchPlaceholder);
  document.querySelector('#settings-modal .modal-header h2').textContent = t.settingsTitle;

  const settingLabels = document.querySelectorAll('.setting-label');
  if (settingLabels.length >= 7) {
    settingLabels[0].textContent = t.themeLabel;
    settingLabels[1].textContent = t.langLabel;
    settingLabels[2].textContent = t.precisionFiat;
    settingLabels[3].textContent = t.precisionCrypto;
    settingLabels[4].textContent = t.numFormat;
    settingLabels[5].textContent = t.selectionModeLabel;
    settingLabels[6].textContent = t.extraOptions;
  }

  const symbolLabelEl = document.querySelector('#toggle-symbol').parentNode.querySelector('.toggle-label');
  if (symbolLabelEl) {
    symbolLabelEl.textContent = t.symbolLabel;
  }

  const copySymbolLabelEl = document.querySelector('#toggle-copy-symbol').parentNode.querySelector('.toggle-label');
  if (copySymbolLabelEl) {
    copySymbolLabelEl.textContent = t.copyWithSymbolLabel;
  }

  const themeLightBtn = document.querySelector('.theme-btn[data-theme="light"]');
  if (themeLightBtn) themeLightBtn.textContent = t.themeLight;
  const themeDarkBtn = document.querySelector('.theme-btn[data-theme="dark"]');
  if (themeDarkBtn) themeDarkBtn.textContent = t.themeDark;

  const selectionTooltipBtn = document.getElementById('selection-mode-tooltip-btn');
  if (selectionTooltipBtn) selectionTooltipBtn.textContent = t.selectionModeTooltip;
  const selectionContextBtn = document.getElementById('selection-mode-context-btn');
  if (selectionContextBtn) selectionContextBtn.textContent = t.selectionModeContextMenu;

  let selectedLangText = 'English';
  if (lang === 'fr') selectedLangText = 'Français';
  if (lang === 'ru') selectedLangText = 'Русский';
  if (lang === 'hi') selectedLangText = 'हिन्दी';
  if (lang === 'es') selectedLangText = 'Español';
  if (lang === 'bn') selectedLangText = 'বাংলা';
  if (lang === 'pt') selectedLangText = 'Português';
  if (lang === 'de') selectedLangText = 'Deutsch';
  if (lang === 'it') selectedLangText = 'Italiano';
  if (lang === 'pl') selectedLangText = 'Polski';
  if (lang === 'uk') selectedLangText = 'Українська';
  if (lang === 'kk') selectedLangText = 'Қазақша';
  if (lang === 'be') selectedLangText = 'Беларуская';
  document.querySelector('#lang-select-trigger .selected-value').textContent = selectedLangText;
}

function applySettings() {
  if (settings.theme === 'light') {
    document.body.classList.add('light-theme');
    document.querySelector('.theme-switch-slider').style.transform = 'translateX(0)';
    document.querySelector('.theme-btn[data-theme="light"]').classList.add('active');
    document.querySelector('.theme-btn[data-theme="dark"]').classList.remove('active');
  } else {
    document.body.classList.remove('light-theme');
    document.querySelector('.theme-switch-slider').style.transform = 'translateX(100%)';
    document.querySelector('.theme-btn[data-theme="dark"]').classList.add('active');
    document.querySelector('.theme-btn[data-theme="light"]').classList.remove('active');
  }

  applyLanguage();
  document.querySelectorAll('.custom-option').forEach(opt => {
    if (opt.dataset.value === settings.lang) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });

  document.getElementById('currency-precision').value = settings.currencyPrecision;
  document.getElementById('currency-precision-val').textContent = settings.currencyPrecision;
  document.getElementById('crypto-precision').value = settings.cryptoPrecision;
  document.getElementById('crypto-precision-val').textContent = settings.cryptoPrecision;

  document.querySelectorAll('.format-btn').forEach(btn => {
    if (btn.dataset.format === settings.numberFormat) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  document.getElementById('toggle-symbol').checked = settings.showSymbol;

  document.getElementById('toggle-copy-symbol').checked = settings.copyWithSymbol;

  if (settings.selectionMode === 'tooltip') {
    document.getElementById('selection-mode-slider').style.transform = 'translateX(0)';
    document.getElementById('selection-mode-tooltip-btn').classList.add('active');
    document.getElementById('selection-mode-context-btn').classList.remove('active');
  } else {
    document.getElementById('selection-mode-slider').style.transform = 'translateX(100%)';
    document.getElementById('selection-mode-context-btn').classList.add('active');
    document.getElementById('selection-mode-tooltip-btn').classList.remove('active');
  }
}

async function saveSettings() {
  await storage.set(SETTINGS_KEY, settings);
}

async function init() {
  const savedCurrencies = await storage.get(CURRENCIES_LIST_KEY);
  if (savedCurrencies && Array.isArray(savedCurrencies)) {
    activeCurrencies = savedCurrencies;
  }

  const savedSettings = await storage.get(SETTINGS_KEY);
  if (savedSettings) {
    settings = { ...settings, ...savedSettings };
  }

  const savedBaseValue = await storage.get(LAST_VALUE_KEY);
  if (savedBaseValue !== null && savedBaseValue !== undefined && !isNaN(savedBaseValue)) {
    currentBaseUsdValue = parseFloat(savedBaseValue);
  }

  applySettings();

  await loadRates();
  loadCurrencyNames();

  renderList();
}

async function loadRates() {
  const cached = await storage.get(CACHE_KEY);
  const now = Date.now();

  if (cached && (now - cached.timestamp < CACHE_DURATION_MS)) {
    rates = cached.rates;
    return;
  }

  try {
    const urls = getRatesUrls();
    let res = null;
    for (const url of urls) {
      try {
        res = await fetch(url);
        if (res.ok) break;
      } catch (err) {
      }
    }

    if (!res || !res.ok) throw new Error('All API URLs failed');

    const data = await res.json();
    rates = data.usd;
    await storage.set(CACHE_KEY, { rates, timestamp: now });
  } catch (error) {
    console.error(error);
    if (cached) {
      rates = cached.rates;
    }
  }
}

async function loadCurrencyNames() {
  try {
    const urls = getNamesUrls();
    let res = null;
    for (const url of urls) {
      try {
        res = await fetch(url);
        if (res.ok) break;
      } catch (err) {
      }
    }

    if (!res || !res.ok) throw new Error('All API URLs failed');

    currencyNames = await res.json();
  } catch (e) {
    console.error('Failed to load currency names', e);
    currencyNames = {};
  }
}



function renderList() {
  listContainer.innerHTML = '';

  const t = translations[settings.lang];

  activeCurrencies.forEach((code) => {
    const card = document.createElement('div');
    card.className = 'currency-card';
    card.draggable = isEditMode;
    card.dataset.code = code;

    const rate = rates && rates[code] ? rates[code] : 0;
    const val = rate > 0 ? (currentBaseUsdValue * rate) : 0;

    const isFocused = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.code === code;
    const displayVal = val ? (isFocused ? getCleanNumber(val, code) : formatValue(val, code)) : '';

    card.innerHTML = `
      <span class="drag-handle" title="${t.dragTooltip}">⋮⋮</span>
      <input type="text" inputmode="decimal" class="currency-input" data-code="${code}" value="${displayVal}" placeholder="0">
      <div class="currency-info">
        <span class="currency-code">${code.toUpperCase()}</span>
        <span class="currency-flag">${getEmoji(code)}</span>
      </div>
      <button class="remove-btn" data-code="${code}" title="${t.removeTooltip}">&times;</button>
    `;

    const input = card.querySelector('.currency-input');
    input.addEventListener('input', handleInput);

    input.addEventListener('focus', function () {
      const currentRate = rates && rates[code] ? rates[code] : 0;
      const currentVal = currentRate > 0 ? (currentBaseUsdValue * currentRate) : 0;
      if (currentVal) {
        this.value = getCleanNumber(currentVal, code);
      }
      this.select();
    });

    input.addEventListener('blur', function () {
      const currentRate = rates && rates[code] ? rates[code] : 0;
      const currentVal = currentRate > 0 ? (currentBaseUsdValue * currentRate) : 0;
      this.value = currentVal ? formatValue(currentVal, code) : '';
    });

    const removeBtn = card.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => removeCurrency(code));

    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragover', handleDragOver);
    card.addEventListener('drop', handleDrop);
    card.addEventListener('dragend', handleDragEnd);

    listContainer.appendChild(card);
  });
}

function handleInput(e) {
  const sourceCode = e.target.dataset.code;
  const cleanStr = e.target.value.replace(/[^\d.,-]/g, '');
  const sourceVal = parseFloat(cleanStr.replace(',', '.'));

  if (isNaN(sourceVal)) {
    currentBaseUsdValue = 0;
    storage.set(LAST_VALUE_KEY, currentBaseUsdValue);
    updateAllInputsExcept(sourceCode);
    return;
  }

  if (!rates || !rates[sourceCode]) return;

  currentBaseUsdValue = sourceVal / rates[sourceCode];
  storage.set(LAST_VALUE_KEY, currentBaseUsdValue);

  updateAllInputsExcept(sourceCode);
}

function updateAllInputsExcept(sourceCode) {
  const inputs = document.querySelectorAll('.currency-input');
  inputs.forEach(input => {
    const code = input.dataset.code;
    if (code !== sourceCode) {
      if (currentBaseUsdValue === 0) {
        input.value = '';
      } else if (rates[code]) {
        const val = currentBaseUsdValue * rates[code];
        if (document.activeElement === input) {
          input.value = getCleanNumber(val, code);
        } else {
          input.value = formatValue(val, code);
        }
      }
    }
  });
}

function recalculateAll() {
  if (activeCurrencies.length === 0) return;
  const firstCode = activeCurrencies[0];
  if (!rates || !rates[firstCode]) return;
  updateAllInputsExcept(null);
}

async function toggleCurrency(code) {
  if (activeCurrencies.includes(code)) {
    activeCurrencies = activeCurrencies.filter(c => c !== code);
  } else {
    activeCurrencies.push(code);
  }
  await storage.set(CURRENCIES_LIST_KEY, activeCurrencies);
  renderList();
  renderModalList(searchInput.value.toLowerCase());
}

async function removeCurrency(code) {
  activeCurrencies = activeCurrencies.filter(c => c !== code);
  await storage.set(CURRENCIES_LIST_KEY, activeCurrencies);
  renderList();
}

editBtn.addEventListener('click', () => {
  isEditMode = !isEditMode;
  editBtn.classList.toggle('active', isEditMode);
  document.body.classList.toggle('edit-mode', isEditMode);

  const cards = document.querySelectorAll('.currency-card');
  cards.forEach(card => card.draggable = isEditMode);
});

let draggedCode = null;

function handleDragStart(e) {
  if (!isEditMode) return;
  draggedCode = this.dataset.code;
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
}

function handleDragOver(e) {
  if (!isEditMode) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
  if (!isEditMode) return;
  e.preventDefault();
  const targetCode = this.dataset.code;

  if (draggedCode && draggedCode !== targetCode) {
    const fromIndex = activeCurrencies.indexOf(draggedCode);
    const toIndex = activeCurrencies.indexOf(targetCode);

    activeCurrencies.splice(fromIndex, 1);
    activeCurrencies.splice(toIndex, 0, draggedCode);

    storage.set(CURRENCIES_LIST_KEY, activeCurrencies);
    renderList();
  }
}

function handleDragEnd() {
  this.classList.remove('dragging');
  draggedCode = null;
}

addCurrencyBtn.addEventListener('click', () => {
  renderModalList();
  modal.classList.remove('hidden');
  searchInput.value = '';
  setTimeout(() => {
    searchInput.focus({ preventScroll: true });
  }, 300);
});

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function closeModal() {
  modal.classList.add('hidden');
}

searchInput.addEventListener('input', (e) => {
  renderModalList(e.target.value.toLowerCase());
});

function getCurrencyName(code) {
  const trans = translations[settings.lang] || {};
  if (trans.currencies && trans.currencies[code]) {
    return trans.currencies[code];
  }
  return customNames[code] || (currencyNames && currencyNames[code] ? currencyNames[code] : '');
}

function getAllCurrencyNames(code) {
  let names = [];
  for (const lang in translations) {
    if (translations[lang].currencies && translations[lang].currencies[code]) {
      names.push(translations[lang].currencies[code].toLowerCase());
    }
  }
  if (customNames[code]) names.push(customNames[code].toLowerCase());
  if (currencyNames && currencyNames[code]) names.push(currencyNames[code].toLowerCase());
  return names.join(' ');
}

function renderModalList(filter = '') {
  modalList.innerHTML = '';

  const availableCodes = rates ? Object.keys(rates) : [];

  const filtered = availableCodes.filter(code => {
    if (!allowedCurrencies.includes(code)) return false;

    const allNames = getAllCurrencyNames(code);
    return code.includes(filter) || allNames.includes(filter);
  });

  const grouped = {
    "Selected currencies": [], "Europa": [], "Asia": [], "Middle East": [], "North America": [],
    "South America": [], "Africa": [], "Oceania": [], "Cryptocurrencies": [],
    "Precious metals": [], "Остальные": []
  };

  filtered.forEach(code => {
    const cat = codeToCategory[code] || "Остальные";
    if (grouped[cat]) {
      grouped[cat].push(code);
    }
  });

  if (grouped["Selected currencies"]) {
    grouped["Selected currencies"].sort((a, b) => {
      return currencyCategories["Selected currencies"].indexOf(a) - currencyCategories["Selected currencies"].indexOf(b);
    });
  }

  for (const cat in grouped) {
    if (grouped[cat].length > 0) {
      const header = document.createElement('div');
      header.className = 'category-header';
      const catKey = categoryKeysMap[cat] || 'categoryOthers';
      header.textContent = translations[settings.lang][catKey] || cat;
      modalList.appendChild(header);

      grouped[cat].forEach(code => {
        const div = document.createElement('div');
        div.className = 'modal-currency-item';
        if (activeCurrencies.includes(code)) {
          div.classList.add('selected');
        }

        const name = getCurrencyName(code);

        div.innerHTML = `
          <span class="currency-flag">${getEmoji(code)}</span>
          <span class="code">${code.toUpperCase()}</span>
          <span class="name">${name}</span>
        `;

        div.addEventListener('click', () => {
          if (window.getSelection().toString().trim().length > 0) {
            return;
          }
          toggleCurrency(code);
        });
        modalList.appendChild(div);
      });
    }
  }
}

const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');

settingsBtn.addEventListener('click', () => {
  settingsModal.classList.remove('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
  settingsModal.classList.add('hidden');
});

settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) {
    settingsModal.classList.add('hidden');
  }
});

const themeBtns = document.querySelectorAll('.theme-btn');
const themeSlider = document.querySelector('.theme-switch-slider');

themeBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    themeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (index === 0) {
      themeSlider.style.transform = 'translateX(0)';
      settings.theme = 'light';
      document.body.classList.add('light-theme');
    } else {
      themeSlider.style.transform = 'translateX(100%)';
      settings.theme = 'dark';
      document.body.classList.remove('light-theme');
    }
    saveSettings();
  });
});

const langTrigger = document.getElementById('lang-select-trigger');
const langOptions = document.getElementById('lang-select-options');
const customOptions = document.querySelectorAll('.custom-option');

langTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  langTrigger.classList.toggle('open');
  langOptions.classList.toggle('hidden');
});

customOptions.forEach(option => {
  option.addEventListener('click', (e) => {
    e.stopPropagation();

    const valText = option.textContent;
    langTrigger.querySelector('.selected-value').textContent = valText;

    customOptions.forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');

    langTrigger.classList.remove('open');
    langOptions.classList.add('hidden');

    settings.lang = option.dataset.value;
    saveSettings();
    applyLanguage();
    renderList();
  });
});

document.addEventListener('click', () => {
  langTrigger.classList.remove('open');
  langOptions.classList.add('hidden');
});

const currencySlider = document.getElementById('currency-precision');
const currencyVal = document.getElementById('currency-precision-val');
const cryptoSlider = document.getElementById('crypto-precision');
const cryptoVal = document.getElementById('crypto-precision-val');

currencySlider.addEventListener('input', (e) => {
  const val = parseInt(e.target.value);
  currencyVal.textContent = val;
  settings.currencyPrecision = val;
  saveSettings();
  recalculateAll();
});

cryptoSlider.addEventListener('input', (e) => {
  const val = parseInt(e.target.value);
  cryptoVal.textContent = val;
  settings.cryptoPrecision = val;
  saveSettings();
  recalculateAll();
});

const formatBtns = document.querySelectorAll('.format-btn');

formatBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    formatBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    settings.numberFormat = btn.dataset.format;
    saveSettings();
    recalculateAll();
  });
});

const toggleSymbol = document.getElementById('toggle-symbol');
toggleSymbol.addEventListener('change', (e) => {
  settings.showSymbol = e.target.checked;
  saveSettings();
  renderList();
});

const toggleCopySymbol = document.getElementById('toggle-copy-symbol');
toggleCopySymbol.addEventListener('change', (e) => {
  settings.copyWithSymbol = e.target.checked;
  saveSettings();
});

const selectionBtns = document.querySelectorAll('#selection-mode-container .theme-btn');
const selectionSlider = document.getElementById('selection-mode-slider');

selectionBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    selectionBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (index === 0) {
      selectionSlider.style.transform = 'translateX(0)';
      settings.selectionMode = 'tooltip';
    } else {
      selectionSlider.style.transform = 'translateX(100%)';
      settings.selectionMode = 'contextMenu';
    }
    saveSettings();
  });
});

document.addEventListener('DOMContentLoaded', init);

