/* ============================================================
   BLUSH & BLOOM — Main JavaScript
   ============================================================ */

/* ── Product Data ── */
const products = [
  { id: 1,  name: "Velvet Matte Lipstick",    brand: "Blush & Bloom", price: 849,  original: 1199, discount: 29, rating: 4.8, reviews: 2341, image: "images/product_lipstick.jpg",      badge: "bestseller", category: "lipsticks",   isWished: false, isNew: false },
  { id: 2,  name: "Glow Foundation SPF 30",   brand: "Blush & Bloom", price: 1299, original: 1799, discount: 28, rating: 4.9, reviews: 1876, image: "images/product_foundation.jpg",     badge: "bestseller", category: "foundations", isWished: false, isNew: false },
  { id: 3,  name: "Rose Blush Palette",        brand: "Blush & Bloom", price: 999,  original: 1399, discount: 29, rating: 4.7, reviews: 1203, image: "images/product_blush.jpg",          badge: "new",        category: "blush",       isWished: true,  isNew: true  },
  { id: 4,  name: "Nude Eyeshadow Kit",        brand: "Blush & Bloom", price: 1499, original: 1999, discount: 25, rating: 4.8, reviews: 987,  image: "images/product_eyeshadow.jpg",      badge: "new",        category: "eyeshadow",   isWished: false, isNew: true  },
  { id: 5,  name: "Waterproof Mascara Pro",    brand: "Blush & Bloom", price: 699,  original: 999,  discount: 30, rating: 4.6, reviews: 3102, image: "images/product_mascara.jpg",        badge: "sale",       category: "mascara",     isWished: false, isNew: false },
  { id: 6,  name: "Soft Glam Highlighter",     brand: "Blush & Bloom", price: 1199, original: 1599, discount: 25, rating: 4.9, reviews: 756,  image: "images/product_highlighter.jpg",    badge: "bestseller", category: "highlighters",isWished: true,  isNew: false },
  { id: 7,  name: "Dewy Setting Spray",        brand: "Blush & Bloom", price: 599,  original: 849,  discount: 29, rating: 4.5, reviews: 1542, image: "images/product_setting_spray.jpg",  badge: "sale",       category: "skincare",    isWished: false, isNew: false },
  { id: 8,  name: "Long Wear Kajal",           brand: "Blush & Bloom", price: 349,  original: 499,  discount: 30, rating: 4.7, reviews: 4203, image: "images/product_kajal.jpg",          badge: "bestseller", category: "kajal",       isWished: false, isNew: false },
];

/* ── Cart State ── */
let cart   = JSON.parse(localStorage.getItem('bb_cart'))   || [];
let wished = JSON.parse(localStorage.getItem('bb_wish'))   || [];

function saveCart()  { localStorage.setItem('bb_cart', JSON.stringify(cart)); }
function saveWish()  { localStorage.setItem('bb_wish', JSON.stringify(wished)); }

function getCartCount() { return cart.reduce((sum, i) => sum + i.qty, 0); }

function updateCartBadges() {
  const count = getCartCount();
  document.querySelectorAll('.nav-cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
  document.querySelectorAll('.wishlist-badge').forEach(el => {
    el.textContent = wished.length;
    el.style.display = wished.length > 0 ? 'flex' : 'none';
  });
}

function addToCart(product, qty = 1) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) existing.qty += qty;
  else cart.push({ ...product, qty });
  saveCart();
  updateCartBadges();
  showToast(`<i class="fa-solid fa-bag-shopping"></i> <span><strong>${product.name}</strong> added to cart!</span>`, 'success');
}

function toggleWish(productId) {
  const idx = wished.indexOf(productId);
  if (idx === -1) { wished.push(productId); showToast('<i class="fa-solid fa-heart"></i> <span>Added to wishlist!</span>'); }
  else            { wished.splice(idx, 1);   showToast('<i class="fa-regular fa-heart"></i> <span>Removed from wishlist</span>'); }
  saveWish();
  updateCartBadges();
  return wished.includes(productId);
}

/* ── Toast Notifications ── */
function showToast(html, type = '') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = html;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(60px)'; toast.style.transition = 'all 0.3s ease'; setTimeout(() => toast.remove(), 350); }, 3000);
}

/* ── Navbar Scroll Behaviour ── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const scrolled = () => { if (window.scrollY > 60) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled'); };
  window.addEventListener('scroll', scrolled, { passive: true });
  scrolled();
}

/* ── Scroll Progress Bar ── */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
}

/* ── Intersection Observer Scroll Reveal ── */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
}

/* ── Mobile Menu ── */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const menu      = document.querySelector('.mobile-menu');
  const overlay   = document.querySelector('.mobile-overlay');
  const closeBtn  = document.querySelector('.mobile-close');
  if (!hamburger || !menu) return;

  const open  = () => { menu.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { menu.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; };

  hamburger.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', close);
}

/* ── Search Overlay ── */
function initSearch() {
  const triggers = document.querySelectorAll('[data-search]');
  const overlay  = document.querySelector('.search-overlay');
  const input    = document.querySelector('.search-input-wrap input');
  if (!overlay) return;

  const suggestions = [
    'Velvet Matte Lipstick', 'Rose Blush Palette', 'Glow Foundation',
    'Nude Eyeshadow Kit', 'Waterproof Mascara', 'Soft Glam Highlighter',
    'Long Wear Kajal', 'Dewy Setting Spray', 'Skincare routine', 'Makeup brushes'
  ];

  const open  = () => { overlay.classList.add('active'); input?.focus(); };
  const close = () => { overlay.classList.remove('active'); if(input) input.value = ''; renderSuggestions(''); };

  triggers.forEach(t => t.addEventListener('click', open));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  function renderSuggestions(query) {
    const list = document.querySelector('.search-suggestions');
    if (!list) return;
    const filtered = query.length > 0
      ? suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()))
      : suggestions.slice(0, 6);
    list.innerHTML = filtered.map(s => `
      <div class="search-suggestion-item">
        <i class="fa-solid fa-magnifying-glass"></i>
        <span>${s.replace(new RegExp(`(${query})`, 'gi'), '<strong>$1</strong>')}</span>
      </div>`).join('');
    list.querySelectorAll('.search-suggestion-item').forEach(el => {
      el.addEventListener('click', () => {
        if(input) input.value = el.querySelector('span').textContent;
        close();
      });
    });
  }

  input?.addEventListener('input', e => renderSuggestions(e.target.value));
  renderSuggestions('');
}

/* ── Product Card Builder ── */
function buildProductCard(p, extraClass = '') {
  const isWished = wished.includes(p.id);
  const badgeMap = { new: 'badge-new', sale: 'badge-sale', bestseller: 'badge-bestseller' };
  const badgeTxt = { new: 'New', sale: 'Sale', bestseller: '★ Best Seller' };
  const starsHTML = (r) => {
    const full = Math.floor(r); const half = r % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half?1:0));
  };
  return `
  <div class="product-card ${extraClass}" data-id="${p.id}">
    <div class="product-card-image">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      ${p.badge ? `<div class="product-card-badge"><span class="badge ${badgeMap[p.badge]}">${badgeTxt[p.badge]}</span></div>` : ''}
      <div class="product-card-actions">
        <button class="product-action-btn wish-btn ${isWished ? 'active-wish' : ''}" title="Wishlist" data-id="${p.id}">
          <i class="fa-${isWished ? 'solid' : 'regular'} fa-heart"></i>
        </button>
        <button class="product-action-btn" title="Quick View" onclick="openQuickView(${p.id})">
          <i class="fa-regular fa-eye"></i>
        </button>
      </div>
      <div class="product-card-overlay">
        <button class="product-quick-view" onclick="openQuickView(${p.id})">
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
      <button class="product-add-cart" data-id="${p.id}">
        <i class="fa-solid fa-bag-shopping"></i> Add to Bag
      </button>
    </div>
  </div>`;
}

/* ── Bind Product Card Events ── */
function bindProductCards(container) {
  container.querySelectorAll('.product-add-cart').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const id = parseInt(this.dataset.id);
      const product = products.find(p => p.id === id);
      if (!product) return;
      addToCart(product);
      this.classList.add('added');
      this.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
      // Ripple effect
      const ripple = document.createElement('span');
      ripple.className = 'cart-ripple';
      this.appendChild(ripple);
      setTimeout(() => { this.classList.remove('added'); this.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> Add to Bag'; ripple.remove(); }, 1500);
    });
  });
  container.querySelectorAll('.wish-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const id = parseInt(this.dataset.id);
      const active = toggleWish(id);
      this.classList.toggle('active-wish', active);
      this.innerHTML = `<i class="fa-${active ? 'solid' : 'regular'} fa-heart"></i>`;
      if (active) this.style.animation = 'none'; // re-trigger
      void this.offsetWidth;
      if (active) this.style.animation = '';
    });
  });
}

/* ── Carousel ── */
function initCarousel(trackSel, prevSel, nextSel, dotsSel) {
  const track = document.querySelector(trackSel);
  const prev  = document.querySelector(prevSel);
  const next  = document.querySelector(nextSel);
  const dotsWrap = document.querySelector(dotsSel);
  if (!track) return;

  const cards  = track.querySelectorAll('.product-card');
  let perView  = window.innerWidth < 480 ? 1 : window.innerWidth < 768 ? 2 : window.innerWidth < 1024 ? 3 : 4;
  let current  = 0;
  const total  = Math.ceil(cards.length / perView);

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = Array.from({ length: total }, (_, i) =>
      `<div class="carousel-dot ${i === 0 ? 'active' : ''}" data-dot="${i}"></div>`).join('');
    dotsWrap.querySelectorAll('.carousel-dot').forEach(d =>
      d.addEventListener('click', () => goTo(+d.dataset.dot)));
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, total - 1));
    const cardWidth = cards[0]?.offsetWidth + 24;
    track.style.transform = `translateX(-${current * cardWidth * perView}px)`;
    dotsWrap?.querySelectorAll('.carousel-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current));
  }

  prev?.addEventListener('click', () => goTo(current - 1));
  next?.addEventListener('click', () => goTo(current + 1));
  buildDots();
  window.addEventListener('resize', () => {
    perView = window.innerWidth < 480 ? 1 : window.innerWidth < 768 ? 2 : window.innerWidth < 1024 ? 3 : 4;
    buildDots();
    goTo(0);
  });
}

/* ── Back to Top ── */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Page Loader ── */
function hideLoader() {
  const loader = document.querySelector('.page-loader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hidden'), 600);
}

/* ── Quick View Modal ── */
function openQuickView(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  let modal = document.getElementById('quick-view-modal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = 'quick-view-modal';
  modal.style.cssText = `
    position:fixed;inset:0;background:rgba(20,10,15,0.55);backdrop-filter:blur(8px);
    z-index:5000;display:flex;align-items:center;justify-content:center;padding:1rem;
    animation:fadeIn 0.25s ease;
  `;
  modal.innerHTML = `
    <div style="background:var(--color-ivory);border-radius:var(--radius-xl);max-width:760px;width:100%;
                display:grid;grid-template-columns:1fr 1fr;overflow:hidden;box-shadow:var(--shadow-xl);
                max-height:90vh;overflow-y:auto;animation:slideInUp 0.3s ease;">
      <div style="background:var(--color-beige);position:relative;min-height:340px;">
        <img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">
        ${p.badge ? `<span class="badge badge-${p.badge}" style="position:absolute;top:12px;left:12px;">
          ${p.badge === 'bestseller' ? '★ Best Seller' : p.badge === 'new' ? 'New' : 'Sale'}</span>` : ''}
      </div>
      <div style="padding:2rem;">
        <p style="font-size:0.72rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--color-dusty-rose);margin-bottom:0.5rem;">${p.brand}</p>
        <h2 style="font-family:var(--font-heading);font-size:1.4rem;font-weight:700;margin-bottom:0.5rem;">${p.name}</h2>
        <div class="product-stars" style="margin-bottom:1rem;">
          <span class="stars" style="color:var(--color-gold);">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
          <span style="font-size:0.8rem;color:var(--color-muted);margin-left:0.3rem;">(${p.reviews.toLocaleString()} reviews)</span>
        </div>
        <div style="margin-bottom:1.25rem;">
          <span style="font-size:1.5rem;font-weight:800;color:var(--color-charcoal);">₹${p.price.toLocaleString()}</span>
          <span style="text-decoration:line-through;color:var(--color-muted);margin-left:0.6rem;">₹${p.original.toLocaleString()}</span>
          <span class="product-discount" style="margin-left:0.5rem;">${p.discount}% off</span>
        </div>
        <p style="font-size:0.88rem;color:var(--color-light-text);line-height:1.7;margin-bottom:1.5rem;">
          A luxurious formula that delivers intense colour and long-lasting wear. 
          Crafted with nourishing ingredients for a comfortable, premium finish all day long.
        </p>
        <div style="display:flex;gap:0.75rem;">
          <button onclick="addToCart(products.find(p=>p.id===${p.id}));document.getElementById('quick-view-modal').remove();" 
            class="btn btn-primary" style="flex:1;">
            <i class="fa-solid fa-bag-shopping"></i> Add to Bag
          </button>
          <button onclick="toggleWish(${p.id});this.innerHTML='<i class=\\'fa-solid fa-heart\\'></i>';"
            class="btn btn-outline btn-icon">
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>
        <p style="font-size:0.75rem;color:var(--color-muted);margin-top:1rem;display:flex;align-items:center;gap:0.35rem;">
          <i class="fa-solid fa-shield-halved" style="color:var(--color-sage);"></i> 100% Authentic · Free returns
        </p>
      </div>
    </div>
    <button onclick="document.getElementById('quick-view-modal').remove();"
      style="position:absolute;top:1rem;right:1rem;width:40px;height:40px;border-radius:50%;background:white;
             border:none;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;
             box-shadow:var(--shadow-sm);">✕</button>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

/* ── Init All ── */
document.addEventListener('DOMContentLoaded', () => {
  hideLoader();
  initNavbar();
  initScrollProgress();
  initScrollReveal();
  initMobileMenu();
  initSearch();
  initBackToTop();
  updateCartBadges();

  /* Render Featured Products */
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    featuredGrid.innerHTML = products.map(p => buildProductCard(p, 'reveal')).join('');
    bindProductCards(featuredGrid);
    initScrollReveal();
  }

  /* Render New Arrivals Carousel */
  const carouselTrack = document.getElementById('carousel-track');
  if (carouselTrack) {
    const newItems = products.filter(p => p.isNew || p.badge === 'new').concat(products.slice(0, 4));
    carouselTrack.innerHTML = newItems.slice(0,8).map(p => buildProductCard(p)).join('');
    bindProductCards(carouselTrack);
    initCarousel('#carousel-track', '#carousel-prev', '#carousel-next', '#carousel-dots');
  }

  /* Best Sellers Grid */
  const bestGrid = document.getElementById('bestsellers-grid');
  if (bestGrid) {
    const best = products.filter(p => p.badge === 'bestseller').concat(products.slice(0,4));
    bestGrid.innerHTML = best.slice(0,4).map(p => buildProductCard(p, 'reveal')).join('');
    bindProductCards(bestGrid);
    initScrollReveal();
  }

  /* Newsletter form */
  document.querySelector('.newsletter-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input?.value) {
      showToast('<i class="fa-solid fa-envelope"></i> <span>Welcome to the Beauty Club! 🌸</span>', 'success');
      input.value = '';
    }
  });
});

/* Make openQuickView global for inline onclick */
window.openQuickView = openQuickView;
window.products      = products;
window.addToCart     = addToCart;
window.toggleWish    = toggleWish;
