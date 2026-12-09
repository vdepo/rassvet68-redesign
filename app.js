document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mainNav.classList.remove('open'));
    });
  }

  // Catalog Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.querySelector(`.tab-panel[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  // Toast
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // Modal
  const modal = document.getElementById('orderModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalComment = document.getElementById('modalComment');
  const closeModalBtn = document.getElementById('closeModal');

  function openModal(title, comment = '') {
    if (!modal) return;
    if (modalTitle) modalTitle.textContent = title || 'Бесплатный выезд замерщика';
    if (modalComment) modalComment.value = comment;
    modal.classList.add('open');
  }

  function closeModal() {
    if (modal) modal.classList.remove('open');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.openModal);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Demo forms
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.reset();
      closeModal();
      showToast('Спасибо! Заявка на бесплатный замер принята (демо)');
    });
  });

  // Shared SVG window builder
  function renderWindowSvg(type, frameColor) {
    const stroke = frameColor === '#ffffff' ? '#bcc7c2' : '#1f2623';
    const glass = 'url(#glassGrad)';
    const defs = `
      <defs>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e3f2f8"/>
          <stop offset="55%" stop-color="#cfe7f2"/>
          <stop offset="100%" stop-color="#dfeff5"/>
        </linearGradient>
      </defs>
    `;

    if (type === 'single') {
      return `
        <svg width="150" height="175" viewBox="0 0 150 175" aria-hidden="true">
          ${defs}
          <rect x="8" y="8" width="134" height="159" rx="4" fill="${frameColor}" stroke="${stroke}" stroke-width="2.5"/>
          <rect x="20" y="20" width="110" height="135" rx="2" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
          <line x1="20" y1="155" x2="130" y2="87" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="20" y1="20" x2="130" y2="87" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="4 3"/>
          <rect x="122" y="78" width="4" height="18" rx="2" fill="${stroke}"/>
        </svg>
      `;
    }

    if (type === 'triple') {
      return `
        <svg width="240" height="165" viewBox="0 0 240 165" aria-hidden="true">
          ${defs}
          <rect x="6" y="8" width="228" height="149" rx="4" fill="${frameColor}" stroke="${stroke}" stroke-width="2.5"/>
          <rect x="16" y="18" width="64" height="129" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="88" y="18" width="64" height="129" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="160" y="18" width="64" height="129" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
          <line x1="88" y1="147" x2="152" y2="82" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="88" y1="18" x2="152" y2="82" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.5" stroke-dasharray="4 3"/>
          <rect x="144" y="74" width="4" height="16" rx="2" fill="${stroke}"/>
        </svg>
      `;
    }

    if (type === 'balcony') {
      return `
        <svg width="220" height="185" viewBox="0 0 220 185" aria-hidden="true">
          ${defs}
          <!-- Window part -->
          <rect x="8" y="10" width="110" height="118" rx="3" fill="${frameColor}" stroke="${stroke}" stroke-width="2.5"/>
          <rect x="18" y="20" width="90" height="98" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
          <!-- Door part -->
          <rect x="118" y="10" width="90" height="165" rx="3" fill="${frameColor}" stroke="${stroke}" stroke-width="2.5"/>
          <rect x="128" y="20" width="70" height="95" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="128" y="121" width="70" height="44" fill="${frameColor}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="122" y="84" width="4" height="18" rx="2" fill="${stroke}"/>
        </svg>
      `;
    }

    // Default: double
    return `
      <svg width="200" height="168" viewBox="0 0 200 168" aria-hidden="true">
        ${defs}
        <rect x="8" y="8" width="184" height="152" rx="4" fill="${frameColor}" stroke="${stroke}" stroke-width="2.5"/>
        <rect x="18" y="18" width="78" height="132" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
        <rect x="104" y="18" width="78" height="132" fill="${glass}" stroke="${stroke}" stroke-width="1.5"/>
        <line x1="104" y1="150" x2="182" y2="84" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="104" y1="18" x2="182" y2="84" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.5" stroke-dasharray="4 3"/>
        <rect x="108" y="75" width="4" height="18" rx="2" fill="${stroke}"/>
      </svg>
    `;
  }

  // Calculator on index.html
  const svgMount = document.getElementById('windowSvgMount');
  if (svgMount) {
    const state = {
      type: 'double',
      typeLabel: 'Двухстворчатое',
      base: 13400,
      width: 1400,
      height: 1400,
      profile: 'BrusBox 60',
      mult: 1,
      color: '#ffffff',
      colorName: 'Классический белый',
      colorExtra: 0,
    };

    const widthRange = document.getElementById('widthRange');
    const heightRange = document.getElementById('heightRange');
    const widthVal = document.getElementById('widthVal');
    const heightVal = document.getElementById('heightVal');
    const dimsText = document.getElementById('windowDimsText');
    const totalEl = document.getElementById('calcTotal');
    const instEl = document.getElementById('calcInstallment');
    const summaryEl = document.getElementById('calcSummary');
    const calcOrderBtn = document.getElementById('calcOrderBtn');

    function formatRub(num) {
      return Math.round(num / 100) * 100;
    }

    function updateCalc() {
      const areaFactor = (state.width * state.height) / (1400 * 1400);
      const clampedArea = Math.max(0.65, Math.min(2.1, 0.45 + areaFactor * 0.55));
      let price = state.base * clampedArea * state.mult * (1 + state.colorExtra);

      const activeOpts = [];
      document.querySelectorAll('#calculator input[type="checkbox"]').forEach((cb) => {
        if (cb.checked) {
          price += Number(cb.dataset.price || 0);
          activeOpts.push(cb.parentElement.textContent.trim().toLowerCase());
        }
      });

      const finalPrice = formatRub(price);
      const monthly = Math.round(finalPrice / 12);

      svgMount.innerHTML = renderWindowSvg(state.type, state.color);
      widthVal.textContent = `${state.width} мм`;
      heightVal.textContent = `${state.height} мм`;
      dimsText.textContent = `${state.width} × ${state.height} мм • ${state.typeLabel}`;
      totalEl.textContent = `${finalPrice.toLocaleString('ru-RU')} ₽`;
      instEl.textContent = `или от ${monthly.toLocaleString('ru-RU')} ₽/мес в рассрочку 0%`;
      summaryEl.textContent = `${state.profile}, ${state.colorName}${activeOpts.length ? ', ' + activeOpts.join(', ') : ''}.`;
    }

    document.querySelectorAll('[data-calc-group="type"] .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-calc-group="type"] .pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.type = btn.dataset.val;
        state.typeLabel = btn.textContent.trim();
        state.base = Number(btn.dataset.base);
        updateCalc();
      });
    });

    document.querySelectorAll('[data-calc-group="profile"] .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-calc-group="profile"] .pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.profile = btn.dataset.val;
        state.mult = Number(btn.dataset.mult);
        updateCalc();
      });
    });

    document.querySelectorAll('[data-calc-group="color"] .swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-calc-group="color"] .swatch-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.color = btn.dataset.color;
        state.colorName = btn.dataset.name;
        state.colorExtra = Number(btn.dataset.extra);
        updateCalc();
      });
    });

    widthRange.addEventListener('input', () => {
      state.width = Number(widthRange.value);
      updateCalc();
    });

    heightRange.addEventListener('input', () => {
      state.height = Number(heightRange.value);
      updateCalc();
    });

    document.querySelectorAll('#calculator input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', updateCalc);
    });

    if (calcOrderBtn) {
      calcOrderBtn.addEventListener('click', () => {
        const text = `Расчёт: ${state.typeLabel}, ${state.width}×${state.height} мм, ${state.profile}, ${state.colorName}. Итого: ${totalEl.textContent}`;
        openModal('Зафиксировать расчёт и вызвать замерщика', text);
      });
    }

    updateCalc();
  }

  // Lamination preview on okna.html
  const lamMount = document.getElementById('lamSvgMount');
  const lamSwatches = document.getElementById('lamSwatches');
  if (lamMount && lamSwatches) {
    const lamTitle = document.getElementById('lamTitle');
    const lamDesc = document.getElementById('lamDesc');
    const lamLabel = document.getElementById('lamPreviewLabel');

    lamMount.innerHTML = renderWindowSvg('double', '#ffffff');

    lamSwatches.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        lamSwatches.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const color = btn.dataset.lamColor;
        const name = btn.dataset.lamName;
        const desc = btn.dataset.lamDesc;
        lamMount.innerHTML = renderWindowSvg('double', color);
        if (lamTitle) lamTitle.textContent = name;
        if (lamDesc) lamDesc.textContent = desc;
        if (lamLabel) lamLabel.textContent = `Образец цвета: ${name}`;
      });
    });
  }
});
