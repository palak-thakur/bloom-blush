/* ============================================================
   BLUSH & BLOOM — Cart Page Logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  let cart   = JSON.parse(localStorage.getItem('bb_cart'))  || [];
  let coupon = null;

  const COUPONS = { 'BLOOM10': 10, 'BLUSH20': 20, 'FIRST15': 15, 'BEAUTY5': 5 };
  const SHIPPING_FREE_THRESHOLD = 999;

  function saveCart() { localStorage.setItem('bb_cart', JSON.stringify(cart)); }

  /* ── Render Cart Items ── */
  function renderCart() {
    const list    = document.getElementById('cart-list');
    const empty   = document.getElementById('cart-empty');
    const summary = document.getElementById('cart-summary-wrap');

    if (!list) return;

    if (cart.length === 0) {
      list.innerHTML = '';
      empty?.classList.remove('hidden');
      summary?.classList.add('hidden');
      document.getElementById('cart-count')?.setAttribute('data-count', '0');
      return;
    }

    empty?.classList.add('hidden');
    summary?.classList.remove('hidden');

    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = `${cart.reduce((s,i)=>s+i.qty,0)} items`;

    list.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-brand">${item.brand}</div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-shade">
            <div class="shade-dot"></div>
            <span>Dusty Rose</span>
          </div>
          <div class="cart-item-remove" data-id="${item.id}">
            <i class="fa-regular fa-trash-can"></i> Remove
          </div>
        </div>
        <div class="cart-item-right">
          <div class="qty-control">
            <button class="qty-btn qty-dec" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn qty-inc" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
          </div>
          <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
        </div>
      </div>`).join('');

    /* Bind events */
    list.querySelectorAll('.qty-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const item = cart.find(i => i.id === id);
        if (item) { item.qty++; saveCart(); renderCart(); renderSummary(); updateBadges(); }
      });
    });
    list.querySelectorAll('.qty-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const item = cart.find(i => i.id === id);
        if (item) {
          if (item.qty > 1) { item.qty--; saveCart(); renderCart(); renderSummary(); updateBadges(); }
          else removeItem(id);
        }
      });
    });
    list.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeItem(parseInt(btn.dataset.id)));
    });

    renderSummary();
  }

  function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
    renderSummary();
    updateBadges();
    showToast('<i class="fa-regular fa-trash-can"></i> <span>Item removed from cart</span>');
  }

  /* ── Render Order Summary ── */
  function renderSummary() {
    const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const origTotal = cart.reduce((s, i) => s + i.original * i.qty, 0);
    const savings   = origTotal - subtotal;
    const shipping  = subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : 99;
    const discount  = coupon ? Math.round(subtotal * (COUPONS[coupon] / 100)) : 0;
    const total     = subtotal + shipping - discount;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('summary-subtotal', `₹${subtotal.toLocaleString()}`);
    set('summary-savings',  `−₹${savings.toLocaleString()}`);
    set('summary-shipping', shipping === 0 ? 'FREE 🎉' : `₹${shipping}`);
    set('summary-discount', discount ? `−₹${discount.toLocaleString()}` : '—');
    set('summary-total',    `₹${total.toLocaleString()}`);

    const freeMsg = document.getElementById('free-shipping-msg');
    if (freeMsg) {
      if (subtotal >= SHIPPING_FREE_THRESHOLD) freeMsg.textContent = '🎉 You have free shipping!';
      else freeMsg.textContent = `Add ₹${(SHIPPING_FREE_THRESHOLD - subtotal).toLocaleString()} more for FREE shipping`;
    }
  }

  /* ── Coupon Code ── */
  const applyBtn   = document.getElementById('apply-coupon');
  const couponInp  = document.getElementById('coupon-input');
  const couponMsg  = document.getElementById('coupon-msg');

  applyBtn?.addEventListener('click', () => {
    const code = couponInp?.value.trim().toUpperCase();
    if (!code) return;
    if (COUPONS[code]) {
      coupon = code;
      couponMsg.textContent = `✓ "${code}" applied! ${COUPONS[code]}% off`;
      couponMsg.style.color = 'var(--color-success)';
      renderSummary();
      showToast(`<i class="fa-solid fa-tag"></i> <span>Coupon <strong>${code}</strong> applied!</span>`, 'success');
    } else {
      couponMsg.textContent = '✗ Invalid coupon code';
      couponMsg.style.color = '#c0392b';
    }
  });
  couponInp?.addEventListener('keydown', e => { if(e.key === 'Enter') applyBtn?.click(); });

  /* ── Checkout Button ── */
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });

  /* ── Update global badges ── */
  function updateBadges() {
    const count = cart.reduce((s,i) => s + i.qty, 0);
    document.querySelectorAll('.nav-cart-badge').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  function showToast(html, type = '') {
    let c = document.querySelector('.toast-container');
    if (!c) { c = document.createElement('div'); c.className = 'toast-container'; document.body.appendChild(c); }
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = html;
    c.appendChild(t);
    setTimeout(() => { t.style.cssText += 'opacity:0;transform:translateX(60px);transition:all 0.3s ease;'; setTimeout(() => t.remove(), 350); }, 3000);
  }

  renderCart();
  updateBadges();
});
