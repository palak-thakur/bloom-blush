/* ============================================================
   BLUSH & BLOOM — Shop Page Logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ── All products data (extended) ── */
  const allProducts = [
    { id: 1,  name: "Velvet Matte Lipstick",       brand: "Blush & Bloom",  price: 849,  original: 1199, discount: 29, rating: 4.8, reviews: 2341, image: "images/product_lipstick.jpg",      badge: "bestseller", category: "lipsticks",   skinType: "all",   finish: "matte",    isNew: false },
    { id: 2,  name: "Glow Foundation SPF 30",       brand: "Blush & Bloom",  price: 1299, original: 1799, discount: 28, rating: 4.9, reviews: 1876, image: "images/product_foundation.jpg",     badge: "bestseller", category: "foundations", skinType: "all",   finish: "dewy",     isNew: false },
    { id: 3,  name: "Rose Blush Palette",            brand: "Blush & Bloom",  price: 999,  original: 1399, discount: 29, rating: 4.7, reviews: 1203, image: "images/product_blush.jpg",          badge: "new",        category: "blush",       skinType: "all",   finish: "satin",    isNew: true  },
    { id: 4,  name: "Nude Eyeshadow Kit",            brand: "Blush & Bloom",  price: 1499, original: 1999, discount: 25, rating: 4.8, reviews: 987,  image: "images/product_eyeshadow.jpg",      badge: "new",        category: "eyeshadow",   skinType: "all",   finish: "shimmer",  isNew: true  },
    { id: 5,  name: "Waterproof Mascara Pro",        brand: "Blush & Bloom",  price: 699,  original: 999,  discount: 30, rating: 4.6, reviews: 3102, image: "images/product_mascara.jpg",        badge: "sale",       category: "mascara",     skinType: "all",   finish: "matte",    isNew: false },
    { id: 6,  name: "Soft Glam Highlighter",         brand: "Blush & Bloom",  price: 1199, original: 1599, discount: 25, rating: 4.9, reviews: 756,  image: "images/product_highlighter.jpg",    badge: "bestseller", category: "highlighters",skinType: "all",   finish: "shimmer",  isNew: false },
    { id: 7,  name: "Dewy Setting Spray",            brand: "Blush & Bloom",  price: 599,  original: 849,  discount: 29, rating: 4.5, reviews: 1542, image: "images/product_setting_spray.jpg",  badge: "sale",       category: "skincare",    skinType: "oily",  finish: "natural",  isNew: false },
    { id: 8,  name: "Long Wear Kajal",               brand: "Blush & Bloom",  price: 349,  original: 499,  discount: 30, rating: 4.7, reviews: 4203, image: "images/product_kajal.jpg",          badge: "bestseller", category: "kajal",       skinType: "all",   finish: "matte",    isNew: false },
    { id: 9,  name: "Satin Finish Concealer",        brand: "Blush & Bloom",  price: 799,  original: 1099, discount: 27, rating: 4.6, reviews: 632,  image: "images/product_foundation.jpg",     badge: "new",        category: "concealers",  skinType: "dry",   finish: "satin",    isNew: true  },
    { id: 10, name: "Compact Face Powder",           brand: "Blush & Bloom",  price: 649,  original: 899,  discount: 28, rating: 4.5, reviews: 891,  image: "images/product_blush.jpg",          badge: "sale",       category: "compact",     skinType: "oily",  finish: "matte",    isNew: false },
    { id: 11, name: "Rose Perfume Mist",             brand: "Blush & Bloom",  price: 1599, original: 2199, discount: 27, rating: 4.8, reviews: 412,  image: "images/product_setting_spray.jpg",  badge: "new",        category: "perfumes",    skinType: "all",   finish: "natural",  isNew: true  },
    { id: 12, name: "Glitter Eyeliner Pen",          brand: "Blush & Bloom",  price: 449,  original: 649,  discount: 31, rating: 4.4, reviews: 768,  image: "images/product_kajal.jpg",          badge: "sale",       category: "eyeliner",    skinType: "all",   finish: "shimmer",  isNew: false },
  ];

  let filtered  = [...allProducts];
  let sortBy    = 'popularity';
  let maxPrice  = 2000;
  let selCats   = new Set();
  let selFinish = new Set();
  let selSkin   = new Set();
  let minRating = 0;

  /* ── Price Slider ── */
  const priceSlider = document.getElementById('price-slider');
  const priceDisplay = document.getElementById('price-display');
  priceSlider?.addEventListener('input', () => {
    maxPrice = +priceSlider.value;
    if (priceDisplay) priceDisplay.textContent = `₹${maxPrice.toLocaleString()}`;
    const pct = ((maxPrice - 100) / (2500 - 100)) * 100;
    priceSlider.style.background = `linear-gradient(to right, var(--color-dusty-rose) 0%, var(--color-dusty-rose) ${pct}%, var(--color-border) ${pct}%)`;
    applyFilters();
  });

  /* ── Checkboxes ── */
  function bindCheckboxGroup(name, set) {
    document.querySelectorAll(`input[data-filter="${name}"]`).forEach(inp => {
      inp.addEventListener('change', () => {
        if (inp.checked) set.add(inp.value);
        else set.delete(inp.value);
        applyFilters();
      });
    });
  }
  bindCheckboxGroup('category', selCats);
  bindCheckboxGroup('finish',   selFinish);
  bindCheckboxGroup('skin',     selSkin);

  /* Rating filter */
  document.querySelectorAll('.rating-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.rating-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      minRating = +opt.dataset.rating || 0;
      applyFilters();
    });
  });

  /* Sort */
  document.getElementById('sort-select')?.addEventListener('change', e => {
    sortBy = e.target.value;
    applyFilters();
  });

  /* Clear filters */
  document.getElementById('clear-filters')?.addEventListener('click', () => {
    selCats.clear(); selFinish.clear(); selSkin.clear();
    minRating = 0; maxPrice = 2000; sortBy = 'popularity';
    if (priceSlider) priceSlider.value = 2000;
    if (priceDisplay) priceDisplay.textContent = '₹2,000';
    document.querySelectorAll('input[type="checkbox"]').forEach(inp => inp.checked = false);
    document.querySelectorAll('.checkbox-box').forEach(b => b.innerHTML = '');
    applyFilters();
    showToast('<i class="fa-solid fa-rotate-left"></i> <span>Filters cleared</span>');
  });

  /* ── Apply Filters ── */
  function applyFilters() {
    filtered = allProducts.filter(p =>
      p.price <= maxPrice &&
      (selCats.size   === 0 || selCats.has(p.category))  &&
      (selFinish.size === 0 || selFinish.has(p.finish))   &&
      (selSkin.size   === 0 || selSkin.has(p.skinType))   &&
      p.rating >= minRating
    );

    /* Sort */
    if (sortBy === 'price-low')  filtered.sort((a,b) => a.price - b.price);
    if (sortBy === 'price-high') filtered.sort((a,b) => b.price - a.price);
    if (sortBy === 'rating')     filtered.sort((a,b) => b.rating - a.rating);
    if (sortBy === 'newest')     filtered.sort((a,b) => b.isNew - a.isNew);
    if (sortBy === 'discount')   filtered.sort((a,b) => b.discount - a.discount);

    renderProducts();
  }

  /* ── Render Products ── */
  function renderProducts() {
    const grid     = document.getElementById('shop-grid');
    const countEl  = document.getElementById('product-count');
    if (!grid) return;

    if (countEl) countEl.textContent = `${filtered.length} products`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="empty-state-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your filters</p>
          <button class="btn btn-outline" onclick="document.getElementById('clear-filters')?.click()">Clear Filters</button>
        </div>`;
      return;
    }

    const wished = JSON.parse(localStorage.getItem('bb_wish') || '[]');

    const starsHTML = (r) => '★'.repeat(Math.floor(r)) + '☆'.repeat(5 - Math.floor(r));
    const badgeMap  = { new: 'badge-new', sale: 'badge-sale', bestseller: 'badge-bestseller' };
    const badgeTxt  = { new: 'New', sale: 'Sale', bestseller: '★ Best Seller' };

    grid.innerHTML = filtered.map(p => `
      <div class="product-card reveal" data-id="${p.id}">
        <div class="product-card-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.badge ? `<div class="product-card-badge"><span class="badge ${badgeMap[p.badge]}">${badgeTxt[p.badge]}</span></div>` : ''}
          <div class="product-card-actions">
            <button class="product-action-btn wish-btn ${wished.includes(p.id) ? 'active-wish' : ''}" data-id="${p.id}" title="Wishlist">
              <i class="fa-${wished.includes(p.id) ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <button class="product-action-btn" title="Quick View" onclick="window.openQuickView && openQuickView(${p.id})">
              <i class="fa-regular fa-eye"></i>
            </button>
          </div>
          <div class="product-card-overlay">
            <button class="product-quick-view" onclick="window.openQuickView && openQuickView(${p.id})">
              <i class="fa-regular fa-eye"></i> Quick View
            </button>
          </div>
        </div>
        <div class="product-card-body">
          <div class="product-brand">${p.brand}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-stars">
            <span class="stars">${starsHTML(p.rating)}</span>
            <span class="review-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-price-row">
            <div>
              <span class="product-price">₹${p.price.toLocaleString()}</span>
              <span class="product-price-original">₹${p.original.toLocaleString()}</span>
            </div>
            <span class="product-discount">${p.discount}% off</span>
          </div>
          <button class="product-add-cart" data-id="${p.id}" data-product='${JSON.stringify({id:p.id,name:p.name,brand:p.brand,price:p.price,original:p.original,discount:p.discount,image:p.image})}'>
            <i class="fa-solid fa-bag-shopping"></i> Add to Bag
          </button>
        </div>
      </div>`).join('');

    bindGridEvents(grid);

    /* Re-init scroll reveal */
    const els = grid.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(el => observer.observe(el));
  }

  function bindGridEvents(grid) {
    grid.querySelectorAll('.product-add-cart').forEach(btn => {
      btn.addEventListener('click', function() {
        const product = JSON.parse(this.dataset.product);
        let cart = JSON.parse(localStorage.getItem('bb_cart') || '[]');
        const ex = cart.find(i => i.id === product.id);
        if (ex) ex.qty++;
        else cart.push({ ...product, qty: 1 });
        localStorage.setItem('bb_cart', JSON.stringify(cart));
        updateBadges();
        this.classList.add('added');
        this.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        showToast(`<i class="fa-solid fa-bag-shopping"></i> <span><strong>${product.name}</strong> added!</span>`, 'success');
        setTimeout(() => { this.classList.remove('added'); this.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> Add to Bag'; }, 1500);
      });
    });
    grid.querySelectorAll('.wish-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = parseInt(this.dataset.id);
        let w = JSON.parse(localStorage.getItem('bb_wish') || '[]');
        const idx = w.indexOf(id);
        if (idx === -1) { w.push(id); this.innerHTML = '<i class="fa-solid fa-heart"></i>'; this.classList.add('active-wish'); showToast('<i class="fa-solid fa-heart"></i> <span>Added to wishlist!</span>'); }
        else { w.splice(idx, 1); this.innerHTML = '<i class="fa-regular fa-heart"></i>'; this.classList.remove('active-wish'); }
        localStorage.setItem('bb_wish', JSON.stringify(w));
        updateBadges();
      });
    });
  }

  function updateBadges() {
    const cart = JSON.parse(localStorage.getItem('bb_cart') || '[]');
    const count = cart.reduce((s,i) => s+i.qty, 0);
    document.querySelectorAll('.nav-cart-badge').forEach(el => { el.textContent = count; el.style.display = count > 0 ? 'flex' : 'none'; });
  }

  function showToast(html, type = '') {
    let c = document.querySelector('.toast-container');
    if (!c) { c = document.createElement('div'); c.className = 'toast-container'; document.body.appendChild(c); }
    const t = document.createElement('div'); t.className = `toast ${type}`; t.innerHTML = html; c.appendChild(t);
    setTimeout(() => { t.style.cssText += 'opacity:0;transform:translateX(60px);transition:all 0.3s;'; setTimeout(() => t.remove(), 350); }, 3000);
  }

  /* ── Filter sidebar toggle (mobile) ── */
  document.getElementById('toggle-filters')?.addEventListener('click', () => {
    const sidebar = document.querySelector('.filter-sidebar');
    sidebar?.classList.toggle('mobile-open');
  });

  /* ── Checkbox visual update ── */
  document.querySelectorAll('.filter-checkbox input').forEach(inp => {
    inp.addEventListener('change', () => {
      const box = inp.nextElementSibling;
      if (!box) return;
      box.innerHTML = inp.checked ? '<i class="fa-solid fa-check" style="font-size:0.6rem;"></i>' : '';
    });
  });

  /* ── View toggle (grid / list) ── */
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('shop-grid');
      if (btn.dataset.view === 'list') grid?.classList.add('list-view');
      else grid?.classList.remove('list-view');
    });
  });

  renderProducts();
  updateBadges();
});
