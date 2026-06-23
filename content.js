let tooltip = null;

const CACHE_KEY = 'usd_uah_rate_data';
const CURRENCIES_LIST_KEY = 'active_currencies_list';
const SETTINGS_KEY = 'converter_settings_v1';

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

function createTooltip() {
  if (tooltip) return;
  tooltip = document.createElement('div');
  tooltip.className = 'er-tooltip-container';

  tooltip.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  tooltip.addEventListener('click', () => {
    const span = tooltip.querySelector('span[data-raw]');
    if (span && span.dataset.raw) {
      navigator.clipboard.writeText(span.dataset.raw).then(() => {
        tooltip.classList.add('er-copied');
        setTimeout(() => {
          tooltip.classList.remove('er-copied');
        }, 1000);
      }).catch(err => console.error("Could not copy text: ", err));
    }
  });

  document.body.appendChild(tooltip);
}

function hideTooltip() {
  if (tooltip) {
    tooltip.classList.remove('er-show');
  }
}

function showTooltip(text, x, y) {
  createTooltip();
  tooltip.innerHTML = text;

  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;

  const rect = tooltip.getBoundingClientRect();
  if (rect.right > window.innerWidth) {
    tooltip.style.left = `${window.innerWidth - rect.width - 10}px`;
  }

  requestAnimationFrame(() => {
    tooltip.classList.add('er-show');
  });
}

function parseAmountAndCurrency(text, allowedCodes) {
  const numRegex = /[\d\s.,]+/;
  const match = text.match(numRegex);
  if (!match) return null;

  let numStr = match[0].trim();
  if (!numStr) return null;

  let cleanNumStr = numStr.replace(/\s+/g, '');

  const commas = cleanNumStr.split(',').length - 1;
  const dots = cleanNumStr.split('.').length - 1;

  if (commas > 0 && dots > 0) {
    const lastComma = cleanNumStr.lastIndexOf(',');
    const lastDot = cleanNumStr.lastIndexOf('.');
    if (lastComma > lastDot) {
      cleanNumStr = cleanNumStr.replace(/\./g, '').replace(',', '.');
    } else {
      cleanNumStr = cleanNumStr.replace(/,/g, '');
    }
  } else if (commas > 1) {
    cleanNumStr = cleanNumStr.replace(/,/g, '');
  } else if (dots > 1) {
    cleanNumStr = cleanNumStr.replace(/\./g, '');
  } else if (commas === 1) {
    cleanNumStr = cleanNumStr.replace(',', '.');
  }

  if (cleanNumStr.match(/^0*\.\d{4,}$/)) {
    cleanNumStr = cleanNumStr.replace(/^0*\./, '');
  }

  const amount = parseFloat(cleanNumStr);
  if (isNaN(amount)) return null;

  let foundCurrency = null;
  const lowerText = text.toLowerCase();

  const words = lowerText.split(/[\s\d.,]+/);
  for (const word of words) {
    if (word && allowedCodes.includes(word)) {
      foundCurrency = word;
      break;
    }
  }

  if (!foundCurrency) {
    for (const [code, symbol] of Object.entries(currencySymbols)) {
      if (text.includes(symbol)) {
        foundCurrency = code;
        break;
      }
    }
  }

  if (text.includes('$')) {
    foundCurrency = 'usd';
  } else if (text.includes('€')) {
    foundCurrency = 'eur';
  } else if (text.includes('£')) {
    foundCurrency = 'gbp';
  } else if (text.includes('₽')) {
    foundCurrency = 'rub';
  } else if (text.includes('₴')) {
    foundCurrency = 'uah';
  }

  return { amount, currency: foundCurrency };
}

let lastConvertedValue = null;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'contextMenuClicked') {
    if (lastConvertedValue) {
      const cleanVal = lastConvertedValue.replace(/\s+/g, '');
      navigator.clipboard.writeText(cleanVal).catch(err => {
        console.error("Could not copy from context menu: ", err);
      });
    }
  }
});

document.addEventListener('mouseup', () => {
  setTimeout(async () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (!text || text.length > 50) {
      hideTooltip();
      chrome.runtime.sendMessage({ type: 'updateContextMenu', visible: false }).catch(() => { });
      return;
    }

    try {
      const result = await chrome.storage.local.get([CACHE_KEY, CURRENCIES_LIST_KEY, SETTINGS_KEY]);
      const ratesData = result[CACHE_KEY];
      const activeCurrencies = result[CURRENCIES_LIST_KEY] || ['usd', 'uah'];
      const settings = { selectionMode: 'tooltip', currencyPrecision: 2, lang: 'en', showSymbol: false, copyWithSymbol: false, ...result[SETTINGS_KEY] };
      const selectionMode = settings.selectionMode || 'tooltip';

      if (!ratesData || !ratesData.rates || activeCurrencies.length < 2) return;

      const rates = ratesData.rates;
      const allowedCodes = Object.keys(rates);

      const parsed = parseAmountAndCurrency(text, allowedCodes);
      if (!parsed) {
        hideTooltip();
        chrome.runtime.sendMessage({ type: 'updateContextMenu', visible: false }).catch(() => { });
        return;
      }

      const firstCurr = activeCurrencies[0].toLowerCase();
      const secondCurr = activeCurrencies[1].toLowerCase();

      let sourceCurrency = parsed.currency;

      if (!sourceCurrency) {
        hideTooltip();
        chrome.runtime.sendMessage({ type: 'updateContextMenu', visible: false }).catch(() => { });
        return;
      }

      let targetCurrency = firstCurr;

      if (sourceCurrency === firstCurr) {
        targetCurrency = secondCurr;
      }

      if (!rates[sourceCurrency] || !rates[targetCurrency]) return;

      const usdAmount = parsed.amount / rates[sourceCurrency];
      const convertedAmount = usdAmount * rates[targetCurrency];

      const precision = settings.currencyPrecision || 2;
      let displayValue = convertedAmount.toFixed(precision);
      if (displayValue.includes('.')) {
        displayValue = displayValue.replace(/\.?0+$/, '');
      }
      if (displayValue === '') displayValue = '0';

      const parts = displayValue.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      displayValue = parts.join('.');

      const targetSymbol = currencySymbols[targetCurrency] || targetCurrency.toUpperCase();
      const targetText = typeof targetSymbol === 'string' && targetSymbol.length > 1 ? targetSymbol : targetCurrency.toUpperCase();

      const useSymbol = targetSymbol.length === 1 ? targetSymbol : targetText;
      const cleanDisplayValue = displayValue.replace(/\s+/g, '');
      const finalCopyText = settings.copyWithSymbol ? `${useSymbol}${cleanDisplayValue}` : cleanDisplayValue;

      lastConvertedValue = finalCopyText;

      if (selectionMode === 'contextMenu') {
        hideTooltip();

        const menuTitle = `${targetSymbol}${displayValue}`;

        chrome.runtime.sendMessage({
          type: 'updateContextMenu',
          title: menuTitle,
          visible: true
        }).catch(() => { });
      } else {
        chrome.runtime.sendMessage({ type: 'updateContextMenu', visible: false }).catch(() => { });

        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        const x = rect.left + window.scrollX + (rect.width / 2) - 30;
        const y = rect.bottom + window.scrollY + 8;

        const useSymbol = targetSymbol.length === 1 ? targetSymbol : targetText;

        let finalString = '';
        if (targetSymbol.length === 1) {
          finalString = `<span data-raw="${finalCopyText}">${useSymbol}${displayValue}</span>`;
        } else {
          finalString = `<span data-raw="${finalCopyText}">${displayValue}</span> <span class="er-tooltip-currency">${useSymbol}</span>`;
        }

        showTooltip(finalString, x, y);
      }

    } catch (err) {
      console.error("ER Extension error in tooltip:", err);
    }
  }, 10);
});

document.addEventListener('mousedown', (e) => {
  if (tooltip && !tooltip.contains(e.target)) {
    hideTooltip();
  }
});

document.addEventListener('selectionchange', () => {
  const selection = window.getSelection();
  if (!selection.toString().trim()) {
    hideTooltip();
    chrome.runtime.sendMessage({ type: 'updateContextMenu', visible: false }).catch(() => { });
  }
});
