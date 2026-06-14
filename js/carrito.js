/* ═══════════════════════════════════════════════════
   STRYDE — Carrito (página estática)
═══════════════════════════════════════════════════ */

function getCart() {
    return JSON.parse(localStorage.getItem('stryde_cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('stryde_cart', JSON.stringify(cart));
}

function cartCount(cart) {
    return cart.reduce((s, i) => s + i.qty, 0);
}

function cartTotal(cart) {
    return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function changeQty(key, delta) {
    let cart = getCart();
    const item = cart.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
    renderCart();
}

function removeFromCart(key) {
    let cart = getCart();
    cart = cart.filter(i => i.key !== key);
    saveCart(cart);
    renderCart();
}

function renderCart() {
    const cart = getCart();
    const itemsContainer = document.getElementById('cart-items');
    const badge = document.getElementById('cart-badge');
    const countLabel = document.getElementById('cart-count-label');
    const subtotalEl = document.getElementById('cart-subtotal');
    const shippingEl = document.getElementById('cart-shipping');
    const totalEl = document.getElementById('cart-total');
    const shippingMsg = document.getElementById('cart-shipping-msg');

    const count = cartCount(cart);
    const total = cartTotal(cart);
    const shipping = total >= 150 || total === 0 ? 0 : 12;

    if (badge) badge.textContent = count;
    if (countLabel) countLabel.textContent = `${count} artículo${count !== 1 ? 's' : ''}`;
    if (subtotalEl) subtotalEl.textContent = `$${total.toFixed(0)}`;
    if (shippingEl) {
        shippingEl.textContent = shipping === 0 ? 'GRATIS' : `$${shipping}`;
        shippingEl.classList.toggle('value-accent', shipping === 0);
    }
    if (totalEl) totalEl.textContent = `$${(total + shipping).toFixed(0)}`;
    if (shippingMsg) {
        shippingMsg.textContent = (total > 0 && total < 150)
            ? `Agrega $${(150 - total).toFixed(0)} más para envío gratis`
            : '';
    }

    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div style="text-align:center;padding:5rem;color:var(--gray)">
                <div style="font-size:3.5rem">🛒</div>
                <p style="margin-top:1rem;font-size:1rem">Tu carrito está vacío</p>
                <a class="btn-primary-stryde mt-3" href="productos/index.html">Explorar productos</a>
            </div>`;
        return;
    }

    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.img || ''}" alt="${item.name || ''}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-brand">${item.brand || ''}</div>
                <div class="cart-item-name">${item.name || ''}</div>
                <div class="cart-item-size">Talla: ${item.size}</div>
            </div>
            <div class="qty-control">
                <button class="qty-btn" onclick="changeQty('${item.key}',-1)"><i class="bi bi-dash"></i></button>
                <span class="qty-num">${item.qty}</span>
                <button class="qty-btn" onclick="changeQty('${item.key}',1)"><i class="bi bi-plus"></i></button>
            </div>
            <div class="cart-item-price">$${(item.price * item.qty).toFixed(0)}</div>
            <button class="btn-remove" onclick="removeFromCart('${item.key}')">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderCart);
