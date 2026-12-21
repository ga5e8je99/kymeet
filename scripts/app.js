/**
 * KYMEET Perfumes — Interactive Storefront Engine
 * Handles Catalog Filtering, Live Search, Quick View, Scent Finder AI Quiz,
 * Cart & Free Shipping Bar, Wishlist, Egypt COD/InstaPay Checkout, i18n, and Theme.
 */

(() => {
  'use strict';

  const DATA = window.KYMEET_DATA;
  const STORAGE_KEYS = {
    CART: 'kymeet_cart_v2',
    WISHLIST: 'kymeet_wishlist_v2',
    THEME: 'kymeet_theme_v2',
    LANG: 'kymeet_lang_v2',
    PROMO: 'kymeet_promo_v2',
  };

  // Application State
  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || 'ar',
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'light',
    segment: 'all',
    brand: 'all',
    occasion: 'all',
    sort: 'featured',
    searchQuery: '',
    cart: safeJSONParse(localStorage.getItem(STORAGE_KEYS.CART), []),
    wishlist: safeJSONParse(localStorage.getItem(STORAGE_KEYS.WISHLIST), []),
    promoApplied: localStorage.getItem(STORAGE_KEYS.PROMO) === 'true',
    quizStep: 0,
    quizAnswers: {},
  };

  // DOM Cache
  const dom = {
    header: document.getElementById('siteHeader'),
    brandsGrid: document.getElementById('brandsGrid'),
    productsGrid: document.getElementById('productsGrid'),
    emptyCatalog: document.getElementById('emptyCatalog'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    // Search
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchOverlay: document.getElementById('searchOverlay'),
    searchCloseBtn: document.getElementById('searchCloseBtn'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    searchResultsPreview: document.getElementById('searchResultsPreview'),
    // Toggles
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNavDrawer: document.getElementById('mobileNavDrawer'),
    // Cart & Wishlist
    cartOpenBtn: document.getElementById('cartOpenBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartCount: document.getElementById('cartCount'),
    cartSubtitle: document.getElementById('cartSubtitle'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartFooter: document.getElementById('cartFooter'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    cartDiscountAmount: document.getElementById('cartDiscountAmount'),
    cartTotal: document.getElementById('cartTotal'),
    shippingProgressText: document.getElementById('shippingProgressText'),
    shippingProgressFill: document.getElementById('shippingProgressFill'),
    promoForm: document.getElementById('promoForm'),
    promoInput: document.getElementById('promoInput'),
    promoApplied: document.getElementById('promoApplied'),
    removePromoBtn: document.getElementById('removePromoBtn'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),
    wishlistOpenBtn: document.getElementById('wishlistOpenBtn'),
    wishlistDrawer: document.getElementById('wishlistDrawer'),
    wishlistCount: document.getElementById('wishlistCount'),
    wishlistSubtitle: document.getElementById('wishlistSubtitle'),
    wishlistItemsContainer: document.getElementById('wishlistItemsContainer'),
    // Modals
    productModal: document.getElementById('productModal'),
    productModalBody: document.getElementById('productModalBody'),
    quizModal: document.getElementById('quizModal'),
    quizBody: document.getElementById('quizBody'),
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutBody: document.getElementById('checkoutBody'),
    readerModal: document.getElementById('readerModal'),
    readerEyebrow: document.getElementById('readerEyebrow'),
    readerModalTitle: document.getElementById('readerModalTitle'),
    readerBody: document.getElementById('readerBody'),
    // Misc
    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),
    toastStack: document.getElementById('toastStack'),
    backToTopBtn: document.getElementById('backToTopBtn'),
  };

  function safeJSONParse(val, fallback) {
    try {
      return val ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  }

  function formatPrice(amount) {
    const num = Number(amount).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-US');
    return `${num} ${state.lang === 'ar' ? 'ج.م' : 'EGP'}`;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
    localStorage.setItem(STORAGE_KEYS.PROMO, String(state.promoApplied));
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
  }

  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-dot">✦</span><span>${message}</span>`;
    dom.toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  /* ========================================================================
     Theme & Language (AR/EN)
     ======================================================================== */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function setLanguage(lang, notify = false) {
    if (lang !== 'ar' && lang !== 'en') return;
    if (state.lang === lang && notify) return;
    state.lang = lang;
    saveState();
    applyLanguage();
    if (notify) {
      showToast(lang === 'ar' ? 'تم التبديل إلى اللغة العربية' : 'Switched to English');
    }
  }

  function applyLanguage() {
    const isAr = state.lang === 'ar';
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const active = btn.dataset.setLang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const dict = DATA.i18n[state.lang];
    if (dict.page_title) document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    renderBrands();
    renderCatalog();
    renderCart();
    renderWishlist();
  }

  /* ========================================================================
     Brands Showcase
     ======================================================================== */
  function renderBrands() {
    const isAr = state.lang === 'ar';
    dom.brandsGrid.innerHTML = DATA.brands
      .map((b, idx) => {
        const active = state.brand === b.id ? 'active' : '';
        return `
          <button class="brand-tile ${active}" data-brand-select="${b.id}" data-aos="fade-up" data-aos-delay="${(idx % 4) * 60}" role="listitem">
            <span class="brand-tile-latin">${b.name}</span>
            ${isAr ? `<span class="brand-tile-ar">${b.ar}</span>` : ''}
            <span class="brand-tile-origin">${isAr ? b.origin : b.originEn}</span>
          </button>
        `;
      })
      .join('');
    refreshAOS();
  }

  /* ========================================================================
     Catalog Rendering & Filtering
     ======================================================================== */
  function getFilteredProducts() {
    let list = [...DATA.products];

    if (state.segment !== 'all') {
      if (state.segment === 'bestseller' || state.segment === 'new') {
        list = list.filter((p) => p.tags.includes(state.segment));
      } else {
        list = list.filter((p) => p.gender === state.segment);
      }
    }

    if (state.brand !== 'all') {
      list = list.filter((p) => p.brand === state.brand);
    }

    if (state.occasion !== 'all') {
      list = list.filter((p) => p.occasion === state.occasion);
    }

    if (state.searchQuery.trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      list = list.filter((p) => {
        const haystack = [
          p.name,
          p.nameAr,
          p.brand,
          p.brandAr,
          p.descriptionAr,
          p.descriptionEn,
          ...p.notes.top,
          ...p.notes.heart,
          ...p.notes.base,
          ...p.notesEn.top,
          ...p.notesEn.heart,
          ...p.notesEn.base,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (state.sort === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }

    return list;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const isAr = state.lang === 'ar';

    if (items.length === 0) {
      dom.productsGrid.innerHTML = '';
      dom.emptyCatalog.hidden = false;
      return;
    }

    dom.emptyCatalog.hidden = true;
    dom.productsGrid.innerHTML = items
      .map((p, idx) => {
        const isSaved = state.wishlist.includes(p.id);
        const discountPct = p.oldPrice
          ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
          : 0;
        const notesPreview = (isAr ? p.notes.top : p.notesEn.top).slice(0, 3);

        return `
          <article class="product-card" data-product-id="${p.id}" data-aos="fade-up" data-aos-delay="${(idx % 4) * 65}">
            <div class="product-media">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <div class="product-badges">
                <span class="badge-chip">${isAr ? p.badge : p.badgeEn}</span>
                ${discountPct ? `<span class="badge-chip badge-discount">-${discountPct}%</span>` : ''}
              </div>
              <button class="wishlist-card-btn ${isSaved ? 'saved' : ''}" data-wishlist-toggle="${p.id}" aria-label="${isAr ? 'حفظ في المفضلة' : 'Save to wishlist'}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <div class="product-hover-bar">
                <button class="quick-view-pill" data-quick-view="${p.id}">
                  ${isAr ? 'نظرة سريعة والهرم العطري' : 'Quick View & Notes'}
                </button>
              </div>
            </div>

            <div class="product-body">
              <div class="product-meta-top">
                <span class="product-brand">${p.brand} ${isAr ? `• ${p.brandAr}` : ''}</span>
                <span class="product-rating"><span class="star">★</span> ${p.rating} (${p.reviews})</span>
              </div>
              <h3 class="product-title">${p.name}</h3>
              <p class="product-title-ar">${isAr ? p.nameAr : `${p.concentration} • ${p.volume}`}</p>
              <div class="product-notes-row">
                ${notesPreview.map((n) => `<span class="note-pill">${n}</span>`).join('')}
              </div>
              <div class="product-footer">
                <div class="price-block">
                  <span class="price-current">${formatPrice(p.price)}</span>
                  ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : `<span class="product-volume">${p.volume} • ${p.concentration.split(' ')[0]}</span>`}
                </div>
                <button class="add-to-cart-btn" data-add-cart="${p.id}">
                  ${isAr ? '+ أضف للسلة' : '+ Add'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
    refreshAOS();
  }

  function resetAllFilters() {
    state.segment = 'all';
    state.brand = 'all';
    state.occasion = 'all';
    state.sort = 'featured';
    state.searchQuery = '';
    dom.globalSearchInput.value = '';
    renderBrands();
    renderCatalog();
  }

  /* ========================================================================
     Cart Logic & Drawer
     ======================================================================== */
  function addToCart(productId, qty = 1) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }
    saveState();
    renderCart();
    showToast(
      state.lang === 'ar'
        ? `تمت إضافة "${product.nameAr}" إلى سلة التسوق`
        : `Added "${product.name}" to your bag`
    );
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((c) => c.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.id !== productId);
    }
    saveState();
    renderCart();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    saveState();
    renderCart();
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = DATA.products.find((prod) => prod.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    const discount = state.promoApplied ? Math.round(subtotal * DATA.PROMO_RATE) : 0;
    const total = Math.max(0, subtotal - discount);
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, discount, total, count };
  }

  function renderCart() {
    const isAr = state.lang === 'ar';
    const { subtotal, discount, total, count } = getCartTotals();

    dom.cartCount.textContent = count;
    dom.cartSubtitle.textContent = isAr ? `${count} منتجات في السلة` : `${count} items in bag`;

    // Free shipping bar
    const threshold = DATA.FREE_SHIPPING_THRESHOLD;
    const remaining = Math.max(0, threshold - total);
    const pct = Math.min(100, Math.round((total / threshold) * 100));
    dom.shippingProgressFill.style.width = `${pct}%`;
    dom.shippingProgressFill.classList.toggle('unlocked', remaining === 0 && count > 0);

    if (count === 0) {
      dom.shippingProgressText.textContent = isAr
        ? `أضف منتجات بقيمة ${formatPrice(threshold)} للحصول على شحن مجاني لجميع المحافظات!`
        : `Add ${formatPrice(threshold)} to unlock free shipping across Egypt!`;
    } else if (remaining > 0) {
      dom.shippingProgressText.textContent = isAr
        ? `متبقي ${formatPrice(remaining)} فقط للحصول على الشحن المجاني ✦`
        : `Only ${formatPrice(remaining)} away from Free Shipping ✦`;
    } else {
      dom.shippingProgressText.textContent = isAr
        ? '✓ مبروك! حصلت على شحن مجاني لجميع محافظات مصر'
        : '✓ Congratulations! Free Egypt shipping unlocked';
    }

    if (state.cart.length === 0) {
      dom.cartItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">✦</div>
          <h3>${isAr ? 'سلة التسوق فارغة حالياً' : 'Your shopping bag is empty'}</h3>
          <p>${isAr ? 'اكتشف أرقى عطور قصة وإبراق وريحان الأصلية وأضف اختيارك.' : 'Discover original Gissah, Ibraq, and Rayhaan scents.'}</p>
        </div>
      `;
      dom.cartFooter.hidden = true;
      return;
    }

    dom.cartFooter.hidden = false;
    dom.cartItemsContainer.innerHTML = state.cart
      .map((item) => {
        const p = DATA.products.find((prod) => prod.id === item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div class="cart-item-top">
                <h4>${p.name}</h4>
                <button class="remove-item-btn" data-cart-remove="${p.id}" aria-label="حذف">✕</button>
              </div>
              <div class="cart-item-meta">${p.brand} • ${p.volume}</div>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button data-cart-dec="${p.id}" aria-label="تقليل">−</button>
                  <span>${item.qty}</span>
                  <button data-cart-inc="${p.id}" aria-label="زيادة">+</button>
                </div>
                <strong>${formatPrice(p.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    dom.promoForm.hidden = state.promoApplied;
    dom.promoApplied.hidden = !state.promoApplied;
    dom.cartDiscountRow.hidden = !state.promoApplied;
    dom.cartSubtotal.textContent = formatPrice(subtotal);
    dom.cartDiscountAmount.textContent = `-${formatPrice(discount)}`;
    dom.cartTotal.textContent = formatPrice(total);
  }

  /* ========================================================================
     Wishlist Logic & Drawer
     ======================================================================== */
  function toggleWishlist(productId) {
    const exists = state.wishlist.includes(productId);
    const product = DATA.products.find((p) => p.id === productId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(
        state.lang === 'ar'
          ? `تمت إزالة "${product?.nameAr}" من المفضلة`
          : `Removed "${product?.name}" from saved`
      );
    } else {
      state.wishlist.push(productId);
      showToast(
        state.lang === 'ar'
          ? `تم حفظ "${product?.nameAr}" في المفضلة`
          : `Saved "${product?.name}" to wishlist`
      );
    }
    saveState();
    renderCatalog();
    renderWishlist();
  }

  function renderWishlist() {
    const isAr = state.lang === 'ar';
    const count = state.wishlist.length;
    dom.wishlistCount.textContent = count;
    dom.wishlistCount.hidden = count === 0;
    dom.wishlistSubtitle.textContent = isAr ? `${count} عطور محفوظة` : `${count} saved fragrances`;

    if (count === 0) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">♡</div>
          <h3>${isAr ? 'قائمة المفضلة فارغة' : 'No saved fragrances yet'}</h3>
          <p>${isAr ? 'اضغط على أيقونة القلب لحفظ عطرك المفضل والرجوع إليه لاحقاً.' : 'Tap the heart icon on any bottle to save it here.'}</p>
        </div>
      `;
      return;
    }

    dom.wishlistItemsContainer.innerHTML = state.wishlist
      .map((id) => {
        const p = DATA.products.find((prod) => prod.id === id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div class="cart-item-top">
                <h4>${p.name}</h4>
                <button class="remove-item-btn" data-wishlist-toggle="${p.id}" aria-label="إزالة">✕</button>
              </div>
              <div class="cart-item-meta">${p.brand} • ${formatPrice(p.price)}</div>
              <div class="cart-item-bottom">
                <button class="btn btn-gold-sm" data-add-cart="${p.id}">
                  ${isAr ? '+ أضف للسلة' : '+ Add to Bag'}
                </button>
                <button class="text-reset-btn" data-quick-view="${p.id}">
                  ${isAr ? 'التفاصيل' : 'Inspect'}
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ========================================================================
     Quick View Product Modal
     ======================================================================== */
  function openQuickView(productId) {
    const p = DATA.products.find((prod) => prod.id === productId);
    if (!p) return;
    const isAr = state.lang === 'ar';
    const notes = isAr ? p.notes : p.notesEn;
    const isSaved = state.wishlist.includes(p.id);

    dom.productModalBody.innerHTML = `
      <div class="qv-media">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="qv-info">
        <span class="product-brand">${p.brand} ${isAr ? `• ${p.brandAr}` : ''}</span>
        <h2 class="qv-title" id="modalProductTitle">${p.name}</h2>
        <div class="qv-price-row">
          <span class="qv-price">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
        </div>

        <div class="qv-meta-pills">
          <span class="qv-meta-pill">${p.volume}</span>
          <span class="qv-meta-pill">${p.concentration}</span>
          <span class="qv-meta-pill">★ ${p.rating} (${p.reviews})</span>
          <span class="qv-meta-pill">${isAr ? 'أصلي 100%' : '100% Authentic'}</span>
        </div>

        <p style="font-size:0.92rem;color:var(--text-muted)">${isAr ? p.descriptionAr : p.descriptionEn}</p>

        <div class="olfactory-pyramid">
          <div class="pyramid-row">
            <strong>${isAr ? 'المقدمة:' : 'Top Notes:'}</strong>
            <span>${notes.top.join(' • ')}</span>
          </div>
          <div class="pyramid-row">
            <strong>${isAr ? 'قلب العطر:' : 'Heart Notes:'}</strong>
            <span>${notes.heart.join(' • ')}</span>
          </div>
          <div class="pyramid-row">
            <strong>${isAr ? 'القاعدة:' : 'Base Notes:'}</strong>
            <span>${notes.base.join(' • ')}</span>
          </div>
        </div>

        <div class="perf-meters">
          <div class="meter-box">
            <div class="meter-head">
              <span>${isAr ? 'الثبات' : 'Longevity'}</span>
              <span>${p.longevity}%</span>
            </div>
            <div class="meter-track"><div class="meter-fill" style="width:${p.longevity}%"></div></div>
          </div>
          <div class="meter-box">
            <div class="meter-head">
              <span>${isAr ? 'الفوحان' : 'Sillage'}</span>
              <span>${p.sillage}%</span>
            </div>
            <div class="meter-track"><div class="meter-fill" style="width:${p.sillage}%"></div></div>
          </div>
        </div>

        <div class="qv-actions">
          <button class="btn btn-primary" style="flex:1" data-modal-add="${p.id}">
            ${isAr ? 'أضف إلى السلة' : 'Add to Shopping Bag'}
          </button>
          <button class="btn btn-outline-dark" data-wishlist-toggle="${p.id}">
            ${isSaved ? (isAr ? '♥ محفوظ' : '♥ Saved') : (isAr ? '♡ مفضلة' : '♡ Save')}
          </button>
        </div>
      </div>
    `;

    openModal('productModal');
  }

  /* ========================================================================
     Interactive Scent Finder Quiz (3 Steps -> Top 3 Matches)
     ======================================================================== */
  const QUIZ_STEPS = [
    {
      key: 'occasion',
      qAr: '1. متى ترتدي هذا العطر غالباً؟',
      qEn: '1. When will you wear this scent most?',
      options: [
        { val: 'oriental', tAr: 'أجواء الشتاء والأيام الباردة', dAr: 'دفء العود، التبغ، القرفة والعنبر', tEn: 'Winter & Cozy Evenings', dEn: 'Warm oud, tobacco, spice & amber' },
        { val: 'night', tAr: 'السهرات والمناسبات الخاصة', dAr: 'حضور قوي وفوحان يلفت الأنظار', tEn: 'Nights Out & Special Events', dEn: 'Bold projection & lasting depth' },
        { val: 'fresh', tAr: 'العمل والنهار والاستخدام اليومي', dAr: 'انتعاش راقٍ بالحمضيات والشاي والأخشاب', tEn: 'Office, Day & Everyday', dEn: 'Crisp citrus, tea & smooth woods' },
        { val: 'musk', tAr: 'هالة نظافة ناعمة وهادئة', dAr: 'مسك أبيض بودري ولمسات زهرية', tEn: 'Clean Soft Daily Aura', dEn: 'Powdery white musk & soft florals' },
      ],
    },
    {
      key: 'gender',
      qAr: '2. ما الطابع العطري الذي تفضّله؟',
      qEn: '2. Which fragrance profile do you prefer?',
      options: [
        { val: 'men', tAr: 'رجالي جريء وخشبي', dAr: 'توابل، جلد، أخشاب وعنبر داكن', tEn: 'Masculine & Woody', dEn: 'Spices, leather, woods & amber' },
        { val: 'women', tAr: 'نسائي ناعم وساحر', dAr: 'فانيليا، ياسمين، مسك وفواكه بيضاء', tEn: 'Feminine & Velvety', dEn: 'Vanilla, jasmine, musk & berries' },
        { val: 'unisex', tAr: 'للجنسين (طابع نيش فاخر)', dAr: 'تراكيب متوازنة تلائم جميع الأذواق', tEn: 'Unisex Niche', dEn: 'Balanced modern niche compositions' },
        { val: 'any', tAr: 'لا يهمني التصنيف — الأهم الجمال', dAr: 'رشّح لي الأفضل أياً كان تصنيفه', tEn: 'Open to Anything Iconic', dEn: 'Show me the strongest matches' },
      ],
    },
    {
      key: 'budget',
      qAr: '3. ما الميزانية التقريبية المفضّلة؟',
      qEn: '3. What is your preferred price range?',
      options: [
        { val: 'under1500', tAr: 'حتى 1,500 ج.م', dAr: 'خيارات ممتازة من إبراق وريحان', tEn: 'Up to 1,500 EGP', dEn: 'Great value from Ibraq & Rayhaan' },
        { val: 'mid', tAr: '1,500 – 2,100 ج.م', dAr: 'إصدارات قصة 200 مل، لطافة، باريس كورنر', tEn: '1,500 – 2,100 EGP', dEn: 'Gissah 200ml, Lattafa & Paris Corner' },
        { val: 'luxury', tAr: 'مفتوحة / إصدارات فاخرة حصرية', dAr: 'بما يشمل Gissah Sky الفاخر', tEn: 'Open / Exclusive Editions', dEn: 'Including Gissah Sky Extrait' },
        { val: 'any', tAr: 'اعرض أفضل ترشيح بغض النظر عن السعر', dAr: 'الأولوية لتطابق الذوق العطري', tEn: 'Any Budget', dEn: 'Prioritize scent match' },
      ],
    },
  ];

  function openQuiz() {
    state.quizStep = 0;
    state.quizAnswers = {};
    renderQuizStep();
    openModal('quizModal');
  }

  function renderQuizStep() {
    const isAr = state.lang === 'ar';
    if (state.quizStep >= QUIZ_STEPS.length) {
      renderQuizResults();
      return;
    }
    const step = QUIZ_STEPS[state.quizStep];
    dom.quizBody.innerHTML = `
      <div class="quiz-progress">
        ${QUIZ_STEPS.map((_, idx) => `<div class="quiz-step-bar ${idx <= state.quizStep ? 'done' : ''}"></div>`).join('')}
      </div>
      <h3 class="quiz-question">${isAr ? step.qAr : step.qEn}</h3>
      <div class="quiz-options">
        ${step.options
          .map(
            (opt) => `
          <button class="quiz-option-btn" data-quiz-choice="${opt.val}">
            <strong>${isAr ? opt.tAr : opt.tEn}</strong>
            <span>${isAr ? opt.dAr : opt.dEn}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  function renderQuizResults() {
    const isAr = state.lang === 'ar';
    const { occasion, gender, budget } = state.quizAnswers;

    const scored = DATA.products
      .map((p) => {
        let score = 62;
        if (p.occasion === occasion) score += 24;
        if (gender === 'any' || p.gender === gender) score += 10;
        else if (p.gender === 'unisex') score += 6;
        if (budget === 'under1500' && p.price <= 1500) score += 8;
        else if (budget === 'mid' && p.price >= 1400 && p.price <= 2100) score += 8;
        else if (budget === 'luxury' && p.price >= 1850) score += 8;
        else if (budget === 'any') score += 5;
        return { product: p, match: Math.min(99, score) };
      })
      .sort((a, b) => b.match - a.match || b.product.rating - a.product.rating)
      .slice(0, 3);

    dom.quizBody.innerHTML = `
      <p style="color:var(--text-muted);font-size:0.92rem">
        ${isAr ? 'بناءً على اختياراتك، إليك أفضل 3 عطور أصلية من KYMEET تناسب شخصيتك:' : 'Based on your preferences, here are your top 3 KYMEET original matches:'}
      </p>
      <div class="quiz-results-grid">
        ${scored
          .map(
            ({ product: p, match }) => `
          <div class="quiz-result-card">
            <img src="${p.image}" alt="${p.name}" />
            <div class="quiz-result-body">
              <span class="match-badge">✦ ${isAr ? `تطابق ${match}%` : `${match}% Match`}</span>
              <strong>${p.name}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">${p.brand} • ${formatPrice(p.price)}</span>
              <button class="btn btn-gold-sm" style="margin-top:auto" data-add-cart="${p.id}">
                ${isAr ? '+ أضف للسلة' : '+ Add to Bag'}
              </button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem">
        <button class="btn btn-outline-dark btn-sm" id="restartQuizBtn">${isAr ? 'إعادة الاختبار' : 'Retake Quiz'}</button>
        <button class="btn btn-primary btn-sm" data-close-modal="quizModal">${isAr ? 'متابعة التسوق' : 'Continue Shopping'}</button>
      </div>
    `;
  }

  /* ========================================================================
     Egypt Checkout Modal (COD + InstaPay + Mobile Wallets)
     ======================================================================== */
  function openCheckout() {
    if (state.cart.length === 0) return;
    closeDrawer('cartDrawer');
    renderCheckoutForm();
    openModal('checkoutModal');
  }

  function renderCheckoutForm() {
    const isAr = state.lang === 'ar';
    const { subtotal, discount, total } = getCartTotals();
    const isFreeShipping = total >= DATA.FREE_SHIPPING_THRESHOLD;
    const defaultFee = isFreeShipping ? 0 : DATA.governorates[0].fee;

    dom.checkoutBody.innerHTML = `
      <form class="checkout-layout" id="checkoutForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="custName">${isAr ? 'الاسم الكامل *' : 'Full Name *'}</label>
            <input type="text" id="custName" required placeholder="${isAr ? 'مثال: أحمد محمود' : 'e.g. Ahmed Mahmoud'}" />
          </div>
          <div class="form-field">
            <label for="custPhone">${isAr ? 'رقم الموبايل (واتساب) *' : 'Egyptian Mobile Number *'}</label>
            <input type="tel" id="custPhone" required pattern="^01[0125][0-9]{8}$" placeholder="010xxxxxxxx" />
          </div>
          <div class="form-field">
            <label for="custGov">${isAr ? 'المحافظة *' : 'Governorate *'}</label>
            <select id="custGov" required>
              ${DATA.governorates
                .map(
                  (g, i) =>
                    `<option value="${i}">${isAr ? g.nameAr : g.nameEn} (${isFreeShipping ? (isAr ? 'شحن مجاني' : 'Free') : formatPrice(g.fee)})</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="custAddress">${isAr ? 'العنوان بالتفصيل *' : 'Full Delivery Address *'}</label>
            <textarea id="custAddress" rows="2" required placeholder="${isAr ? 'الشارع، رقم العمارة، الدور، علامة مميزة...' : 'Street, building, floor, landmark...'}"></textarea>
          </div>

          <div class="form-field">
            <label>${isAr ? 'وسيلة الدفع المفضلة *' : 'Payment Method *'}</label>
            <div class="payment-methods-grid">
              <label class="payment-radio-card">
                <input type="radio" name="payMethod" value="الدفع عند الاستلام (COD)" checked />
                <span>${isAr ? 'الدفع عند الاستلام' : 'Cash on Delivery'}</span>
              </label>
              <label class="payment-radio-card">
                <input type="radio" name="payMethod" value="InstaPay" />
                <span>InstaPay إنستاباي</span>
              </label>
              <label class="payment-radio-card">
                <input type="radio" name="payMethod" value="Vodafone Cash" />
                <span>Vodafone Cash</span>
              </label>
              <label class="payment-radio-card">
                <input type="radio" name="payMethod" value="Orange / Etisalat Cash" />
                <span>Orange / Etisalat Cash</span>
              </label>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:0.4rem">
            ${isAr ? 'تأكيد الطلب الآن ✦' : 'Confirm Order ✦'}
          </button>
        </div>

        <aside class="checkout-summary-card">
          <h3>${isAr ? 'ملخص طلبك' : 'Order Summary'}</h3>
          <div class="checkout-items-mini">
            ${state.cart
              .map((item) => {
                const p = DATA.products.find((prod) => prod.id === item.id);
                return p
                  ? `<div class="checkout-mini-row"><span>${p.name} × ${item.qty}</span><strong>${formatPrice(p.price * item.qty)}</strong></div>`
                  : '';
              })
              .join('')}
          </div>
          <div class="cart-summary-rows">
            <div class="summary-row"><span>${isAr ? 'المجموع الفرعي' : 'Subtotal'}</span><strong>${formatPrice(subtotal)}</strong></div>
            ${discount > 0 ? `<div class="summary-row discount-row"><span>${isAr ? 'خصم KYMEET10' : 'Promo KYMEET10'}</span><strong>-${formatPrice(discount)}</strong></div>` : ''}
            <div class="summary-row"><span>${isAr ? 'الشحن' : 'Shipping'}</span><strong id="checkoutShippingVal">${defaultFee === 0 ? (isAr ? 'مجاني ✦' : 'Free ✦') : formatPrice(defaultFee)}</strong></div>
            <div class="summary-row total-row"><span>${isAr ? 'الإجمالي النهائي' : 'Grand Total'}</span><strong id="checkoutGrandTotal">${formatPrice(total + defaultFee)}</strong></div>
          </div>
        </aside>
      </form>
    `;

    const govSelect = document.getElementById('custGov');
    const shippingValEl = document.getElementById('checkoutShippingVal');
    const grandTotalEl = document.getElementById('checkoutGrandTotal');

    govSelect.addEventListener('change', () => {
      const fee = isFreeShipping ? 0 : DATA.governorates[Number(govSelect.value)].fee;
      shippingValEl.textContent = fee === 0 ? (isAr ? 'مجاني ✦' : 'Free ✦') : formatPrice(fee);
      grandTotalEl.textContent = formatPrice(total + fee);
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const gov = DATA.governorates[Number(govSelect.value)];
      const payMethod = document.querySelector('input[name="payMethod"]:checked').value;
      const fee = isFreeShipping ? 0 : gov.fee;
      const orderNo = `KYM-${Math.floor(100000 + Math.random() * 900000)}`;

      state.cart = [];
      state.promoApplied = false;
      saveState();
      renderCart();

      dom.checkoutBody.innerHTML = `
        <div class="order-success-box">
          <div class="success-check">✓</div>
          <h2>${isAr ? `شكراً لك يا ${name}!` : `Thank you, ${name}!`}</h2>
          <p style="color:var(--text-muted);margin-top:0.4rem">
            ${isAr ? 'تم استلام طلبك بنجاح وجارٍ تجهيزه من فرع مكرم عبيد، مدينة نصر.' : 'Your order has been confirmed and is being prepared at our Nasr City boutique.'}
          </p>
          <div class="order-code-pill">${orderNo}</div>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1.4rem">
            ${isAr ? `المحافظة: ${gov.nameAr} • وسيلة الدفع: ${payMethod} • الإجمالي: ${formatPrice(total + fee)}` : `Governorate: ${gov.nameEn} • Payment: ${payMethod} • Total: ${formatPrice(total + fee)}`}
          </p>
          <button class="btn btn-primary" data-close-modal="checkoutModal">${isAr ? 'العودة إلى المتجر' : 'Back to Boutique'}</button>
        </div>
      `;
    });
  }

  /* ========================================================================
     Live Search Preview
     ======================================================================== */
  function updateLiveSearch(query) {
    state.searchQuery = query;
    renderCatalog();

    if (!query.trim()) {
      dom.searchResultsPreview.hidden = true;
      dom.searchResultsPreview.innerHTML = '';
      return;
    }

    const matches = getFilteredProducts().slice(0, 6);
    dom.searchResultsPreview.hidden = false;

    if (matches.length === 0) {
      dom.searchResultsPreview.innerHTML = `<p style="font-size:0.86rem;color:var(--text-muted)">${state.lang === 'ar' ? 'لا توجد نتائج مطابقة لهذا البحث.' : 'No matching fragrances found.'}</p>`;
      return;
    }

    dom.searchResultsPreview.innerHTML = matches
      .map(
        (p) => `
        <button class="search-mini-card" data-search-pick="${p.id}">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <h4>${p.name}</h4>
            <span>${p.brand} • ${formatPrice(p.price)}</span>
          </div>
        </button>
      `
      )
      .join('');
  }

  /* ========================================================================
     Drawer & Modal Helpers
     ======================================================================== */
  function openDrawer(id) {
    document.getElementById(id).hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer(id) {
    document.getElementById(id).hidden = true;
    document.body.style.overflow = '';
  }

  function openModal(id) {
    document.getElementById(id).hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
    document.body.style.overflow = '';
  }

  function closeAllOverlays() {
    ['cartDrawer', 'wishlistDrawer', 'mobileNavDrawer'].forEach((id) => {
      document.getElementById(id).hidden = true;
    });
    ['productModal', 'quizModal', 'checkoutModal', 'readerModal'].forEach((id) => {
      document.getElementById(id).hidden = true;
    });
    dom.searchOverlay.hidden = true;
    document.body.style.overflow = '';
  }

  /* ========================================================================
     AOS (Animate On Scroll) & Header Scroll
     ======================================================================== */
  function refreshAOS() {
    if (window.AOS && typeof window.AOS.refreshHard === 'function') {
      window.AOS.refreshHard();
    }
  }

  function initScrollEffects() {
    if (window.AOS && typeof window.AOS.init === 'function') {
      window.AOS.init({
        duration: 750,
        easing: 'ease-out-cubic',
        once: true,
        offset: 55,
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        dom.header.classList.toggle('scrolled', y > 24);
        dom.backToTopBtn.hidden = y < 480;
      },
      { passive: true }
    );
  }

  /* ========================================================================
     Event Delegation & Listeners
     ======================================================================== */
  function bindEvents() {
    // Theme & Language toggles
    dom.themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      applyTheme();
      saveState();
    });

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.setLang, true));
    });

    // Mobile Nav
    dom.mobileMenuBtn.addEventListener('click', () => {
      dom.mobileNavDrawer.hidden = false;
      document.body.style.overflow = 'hidden';
    });

    // Search Overlay
    dom.searchToggleBtn.addEventListener('click', () => {
      const opening = dom.searchOverlay.hidden;
      dom.searchOverlay.hidden = !opening;
      if (opening) setTimeout(() => dom.globalSearchInput.focus(), 50);
    });

    dom.searchCloseBtn.addEventListener('click', () => {
      dom.searchOverlay.hidden = true;
    });

    dom.globalSearchInput.addEventListener('input', (e) => updateLiveSearch(e.target.value));

    // Cart & Wishlist Open
    dom.cartOpenBtn.addEventListener('click', () => openDrawer('cartDrawer'));
    dom.wishlistOpenBtn.addEventListener('click', () => openDrawer('wishlistDrawer'));
    dom.proceedCheckoutBtn.addEventListener('click', openCheckout);

    // Promo Code
    dom.promoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = dom.promoInput.value.trim().toUpperCase();
      if (code === DATA.PROMO_CODE) {
        state.promoApplied = true;
        saveState();
        renderCart();
        showToast(state.lang === 'ar' ? 'تم تفعيل كود الخصم KYMEET10 بنجاح (-10%)!' : 'Promo code KYMEET10 applied (-10%)!');
      } else {
        showToast(state.lang === 'ar' ? 'الكود غير صحيح — جرّب KYMEET10' : 'Invalid code — try KYMEET10');
      }
    });

    dom.removePromoBtn.addEventListener('click', () => {
      state.promoApplied = false;
      dom.promoInput.value = '';
      saveState();
      renderCart();
    });

    // Empty catalog reset
    dom.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Quiz Openers
    document.getElementById('openQuizHeroBtn').addEventListener('click', openQuiz);
    document.getElementById('openQuizBannerBtn').addEventListener('click', openQuiz);

    // Newsletter
    dom.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!dom.newsletterEmail.value.trim()) return;
      dom.newsletterEmail.value = '';
      showToast(
        state.lang === 'ar'
          ? 'أهلاً بك في نادي كيميت! استخدم كود KYMEET10 لخصم 10%'
          : 'Welcome to KYMEET Privé! Use code KYMEET10 for 10% off'
      );
    });

    // Back to Top
    dom.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Global Click Delegation
    document.addEventListener('click', (e) => {
      const target = e.target;

      // Close mobile nav
      if (target.closest('[data-close-mobile]')) {
        dom.mobileNavDrawer.hidden = true;
        document.body.style.overflow = '';
        return;
      }

      // Close drawers
      const closeDr = target.closest('[data-close-drawer]');
      if (closeDr) {
        closeDrawer(closeDr.dataset.closeDrawer);
        return;
      }

      // Close modals
      const closeMo = target.closest('[data-close-modal]');
      if (closeMo) {
        closeModal(closeMo.dataset.closeModal);
        return;
      }

      // Brand tiles or footer brand links
      const brandBtn = target.closest('[data-brand-select], [data-footer-brand]');
      if (brandBtn) {
        const selected = brandBtn.dataset.brandSelect || brandBtn.dataset.footerBrand;
        state.brand = state.brand === selected && brandBtn.dataset.brandSelect ? 'all' : selected;
        renderBrands();
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // Curated collection bento cards
      const occBtn = target.closest('[data-filter-occasion]');
      if (occBtn) {
        state.occasion = state.occasion === occBtn.dataset.filterOccasion ? 'all' : occBtn.dataset.filterOccasion;
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // Quick search tags
      const tagBtn = target.closest('[data-search]');
      if (tagBtn) {
        dom.globalSearchInput.value = tagBtn.dataset.search;
        updateLiveSearch(tagBtn.dataset.search);
        return;
      }

      // Search mini pick
      const pickBtn = target.closest('[data-search-pick]');
      if (pickBtn) {
        dom.searchOverlay.hidden = true;
        openQuickView(pickBtn.dataset.searchPick);
        return;
      }

      // Quick View
      const qvBtn = target.closest('[data-quick-view]');
      if (qvBtn) {
        openQuickView(qvBtn.dataset.quickView);
        return;
      }

      // Add to Cart (from grid/wishlist/quiz)
      const addBtn = target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }

      // Add to Cart from Quick View modal
      const modalAddBtn = target.closest('[data-modal-add]');
      if (modalAddBtn) {
        addToCart(modalAddBtn.dataset.modalAdd);
        closeModal('productModal');
        openDrawer('cartDrawer');
        return;
      }

      // Cart Controls
      const incBtn = target.closest('[data-cart-inc]');
      if (incBtn) return updateCartQty(incBtn.dataset.cartInc, 1);

      const decBtn = target.closest('[data-cart-dec]');
      if (decBtn) return updateCartQty(decBtn.dataset.cartDec, -1);

      const remBtn = target.closest('[data-cart-remove]');
      if (remBtn) return removeFromCart(remBtn.dataset.cartRemove);

      // Wishlist toggle
      const wishBtn = target.closest('[data-wishlist-toggle]');
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wishlistToggle);
        if (!dom.productModal.hidden) openQuickView(wishBtn.dataset.wishlistToggle);
        return;
      }

      // Quiz choice
      const quizOpt = target.closest('[data-quiz-choice]');
      if (quizOpt) {
        const stepKey = QUIZ_STEPS[state.quizStep].key;
        state.quizAnswers[stepKey] = quizOpt.dataset.quizChoice;
        state.quizStep += 1;
        renderQuizStep();
        return;
      }

      if (target.closest('#restartQuizBtn')) {
        state.quizStep = 0;
        state.quizAnswers = {};
        renderQuizStep();
        return;
      }

      // Policy reader
      const polBtn = target.closest('[data-policy]');
      if (polBtn) {
        const pol = DATA.policies[polBtn.dataset.policy];
        if (pol) {
          const isAr = state.lang === 'ar';
          dom.readerEyebrow.textContent = 'KYMEET PERFUMES';
          dom.readerModalTitle.textContent = isAr ? pol.titleAr : pol.titleEn;
          dom.readerBody.innerHTML = isAr ? pol.bodyAr : pol.bodyEn;
          openModal('readerModal');
        }
      }
    });

    // Escape key closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  /* ========================================================================
     Bootstrap Application
     ======================================================================== */
  function init() {
    applyTheme();
    applyLanguage();
    bindEvents();
    initScrollEffects();
  }

  init();
})();
