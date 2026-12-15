/* ==========================================================================
   Burger Zone — Kebap & Grill
   Menu tabs + language switcher. Vanilla ES6+, no dependencies.
   All copy is written with textContent / whitelisted attributes — never innerHTML.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Translations
     Dish names are product names and stay as printed on the menu.
     TODO: VERIFY — Macedonian and Albanian copy should be proofread by a native speaker.
     ------------------------------------------------------------------------ */
  const I18N = Object.freeze({
    en: {
      'meta.title': 'Burger Zone — Kebap & Grill | Skopje',
      'meta.description': 'Burger Zone — Kebap & Grill in Skopje. Burgers, kebap, drinks and extras. Two locations: Čair and Goce Delčev boulevard. Order on Wolt.',
      'a11y.skip': 'Skip to menu',
      'a11y.language': 'Choose language',
      'a11y.categories': 'Menu categories',
      'a11y.newTab': '(opens in a new tab)',
      'a11y.call': 'Call',
      'cta.wolt': 'Order on Wolt',
      'cta.locations': 'Locations',
      'cta.directions': 'Directions',
      'featured.title': 'Featured burgers',
      'menu.title': 'Menu',
      'tab.burgers': 'Burgers',
      'tab.drinks': 'Drinks',
      'tab.extras': 'Extras',
      'currency': 'MKD',
      'order.title': 'Order delivery',
      'order.text': 'Get Burger Zone delivered to your door with Wolt.',
      'locations.title': 'Our locations',
      'loc1.area': 'Čair',
      'loc1.address': 'Cvetan Dimov, Čair, Skopje',
      'loc2.area': 'Center',
      'loc2.address': 'Bulevard Goce Delčev, Skopje',
      'footer.copy': '© Burger Zone — Kebap & Grill, Skopje',
      'footer.madeBy': 'Website by'
    },

    mk: {
      'meta.title': 'Burger Zone — Kebap & Grill | Скопје',
      'meta.description': 'Burger Zone — Kebap & Grill во Скопје. Бургери, кебап, пијалаци и додатоци. Две локации: Чаир и бул. Гоце Делчев. Нарачај преку Wolt.',
      'a11y.skip': 'Прескокни до менито',
      'a11y.language': 'Избери јазик',
      'a11y.categories': 'Категории во менито',
      'a11y.newTab': '(се отвора во нов таб)',
      'a11y.call': 'Јави се',
      'cta.wolt': 'Нарачај преку Wolt',
      'cta.locations': 'Локации',
      'cta.directions': 'Насоки',
      'featured.title': 'Издвоени бургери',
      'menu.title': 'Мени',
      'tab.burgers': 'Бургери',
      'tab.drinks': 'Пијалаци',
      'tab.extras': 'Додатоци',
      'currency': 'ден.',
      'order.title': 'Нарачај достава',
      'order.text': 'Burger Zone до твојата врата преку Wolt.',
      'locations.title': 'Наши локации',
      'loc1.area': 'Чаир',
      'loc1.address': 'Цветан Димов, Чаир, Скопје',
      'loc2.area': 'Центар',
      'loc2.address': 'Булевар Гоце Делчев, Скопје',
      'footer.copy': '© Burger Zone — Kebap & Grill, Скопје',
      'footer.madeBy': 'Веб-страница од'
    },

    sq: {
      'meta.title': 'Burger Zone — Kebap & Grill | Shkup',
      'meta.description': 'Burger Zone — Kebap & Grill në Shkup. Burgerë, kebap, pije dhe shtesa. Dy lokacione: Çair dhe bul. Goce Dellçev. Porosit në Wolt.',
      'a11y.skip': 'Kalo te menyja',
      'a11y.language': 'Zgjidh gjuhën',
      'a11y.categories': 'Kategoritë e menysë',
      'a11y.newTab': '(hapet në skedë të re)',
      'a11y.call': 'Telefono',
      'cta.wolt': 'Porosit në Wolt',
      'cta.locations': 'Lokacionet',
      'cta.directions': 'Udhëzime',
      'featured.title': 'Burgerët e zgjedhur',
      'menu.title': 'Menyja',
      'tab.burgers': 'Burgerët',
      'tab.drinks': 'Pijet',
      'tab.extras': 'Shtesat',
      'currency': 'den.',
      'order.title': 'Porosit me dërgesë',
      'order.text': 'Burger Zone deri te dera jote përmes Wolt.',
      'locations.title': 'Lokacionet tona',
      'loc1.area': 'Çair',
      'loc1.address': 'Cvetan Dimov, Çair, Shkup',
      'loc2.area': 'Qendër',
      'loc2.address': 'Bulevardi Goce Dellçev, Shkup',
      'footer.copy': '© Burger Zone — Kebap & Grill, Shkup',
      'footer.madeBy': 'Faqja nga'
    }
  });

  const SUPPORTED = Object.keys(I18N);
  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'bz-lang';
  /* Only these attributes may be set from translations (never href/src/on*). */
  const SAFE_ATTRS = new Set(['aria-label', 'title', 'alt', 'placeholder']);

  /* ---------- Storage (guarded: private mode / disabled storage throws) ---------- */
  const store = {
    get() {
      try { return window.localStorage.getItem(STORAGE_KEY); } catch { return null; }
    },
    set(value) {
      try { window.localStorage.setItem(STORAGE_KEY, value); } catch { /* non-fatal */ }
    }
  };

  const isSupported = (lang) => typeof lang === 'string' && SUPPORTED.includes(lang);

  function detectLang() {
    const saved = store.get();
    if (isSupported(saved)) return saved;

    const prefs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (const tag of prefs) {
      const base = String(tag).toLowerCase().split('-')[0];
      if (isSupported(base)) return base;
    }
    return DEFAULT_LANG;
  }

  function t(lang, key) {
    const dict = I18N[lang] || I18N[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(I18N[DEFAULT_LANG], key)) return I18N[DEFAULT_LANG][key];
    return null;
  }

  /* ---------- Apply a language to the whole document ---------- */
  function applyLang(lang) {
    if (!isSupported(lang)) lang = DEFAULT_LANG;

    document.documentElement.lang = lang;

    const title = t(lang, 'meta.title');
    if (title) document.title = title;

    const desc = document.querySelector('meta[name="description"]');
    const descText = t(lang, 'meta.description');
    if (desc && descText) desc.setAttribute('content', descText);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = t(lang, el.dataset.i18n);
      if (value !== null) el.textContent = value;
    });

    // data-i18n-attr="aria-label:key; title:other.key"
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s && s.trim());
        if (!attr || !key || !SAFE_ATTRS.has(attr)) return;
        const value = t(lang, key);
        if (value !== null) el.setAttribute(attr, value);
      });
    });

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    store.set(lang);
  }

  function initLanguageSwitcher() {
    const group = document.querySelector('.lang-switch');
    if (group) {
      group.addEventListener('click', (event) => {
        const btn = event.target.closest('.lang-btn[data-lang]');
        if (!btn || !group.contains(btn)) return;
        applyLang(btn.dataset.lang);
      });
    }
    applyLang(detectLang());
  }

  /* ---------- Menu tabs (WAI-ARIA tabs pattern, automatic activation) ---------- */
  function initTabs() {
    const tablist = document.querySelector('.category[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const menu = document.getElementById('menu');
    const bar = document.querySelector('.category-bar');

    function activate(tab, { focus = false } = {}) {
      tabs.forEach((other) => {
        const selected = other === tab;
        other.classList.toggle('active', selected);
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;

        const panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) {
          panel.classList.toggle('active', selected);
          panel.hidden = !selected;
        }
      });

      if (focus) tab.focus();

      // If the sticky bar is pinned, jump back to the top of the list
      // so the new category starts in view.
      if (menu && bar && bar.getBoundingClientRect().top <= 0 && menu.getBoundingClientRect().top < 0) {
        menu.scrollIntoView({ block: 'start' });
      }
    }

    tablist.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab && tabs.includes(tab)) activate(tab);
    });

    tablist.addEventListener('keydown', (event) => {
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;

      let next = null;
      switch (event.key) {
        case 'ArrowRight': next = (current + 1) % tabs.length; break;
        case 'ArrowLeft': next = (current - 1 + tabs.length) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      activate(tabs[next], { focus: true });
    });

    // Sync ARIA with whatever the markup marked active.
    activate(tabs.find((tab) => tab.classList.contains('active')) || tabs[0]);
  }

  initTabs();
  initLanguageSwitcher();
})();
