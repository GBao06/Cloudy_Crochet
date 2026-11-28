/* Giỏ hàng slide-over, mã giảm giá và đặt hàng */
function addToCart(productId, variant = 'pdf') {
  const item = CATALOG.find(p => p.id === productId);
  if (!item) return;

  const existing = cart.find(c => c.id === productId && c.variant === variant);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, variant, qty: 1 });
  }

  updateCartUI();
  const label = variant === 'pdf' ? 'Chart PDF' : 'Thú Bông';
  showToast(`Đã thêm "${item.name}" (${label}) vào giỏ`);
}

function updateCartQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function applyCouponCode() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  if (code === 'MOCHI10') {
    appliedCoupon = true;
    updateCartUI();
    showToast('✦ Đã áp dụng ưu đãi giảm 10% (MOCHI10)');
  } else {
    showToast('Mã chưa hợp lệ — Bạn thử nhập MOCHI10 nhé');
  }
}

function updateCartUI() {
  saveState(); // mọi thay đổi giỏ hàng đều đi qua hàm này
  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cart-count-badge').textContent = totalQty;
  document.getElementById('cart-item-summary').textContent = `${totalQty} sản phẩm`;

  const subtotal = cart.reduce((sum, c) => {
    const p = CATALOG.find(item => item.id === c.id);
    if (!p) return sum;
    const unitPrice = c.variant === 'pdf' ? p.pdfPrice : p.plushPrice;
    return sum + unitPrice * c.qty;
  }, 0);

  // Thanh tiến trình ưu đãi 299.000đ
  const threshold = 299000;
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
  document.getElementById('promo-progress-bar').style.width = `${pct}%`;
  const promoText = document.getElementById('promo-progress-text');
  if (subtotal >= threshold) {
    promoText.innerHTML = `<span class="text-salmonDark font-semibold">✦ Đã mở khóa quà tặng Chart PDF Mèo Mini!</span>`;
  } else {
    promoText.innerHTML = `Mua thêm <strong class="text-charcoal">${formatPrice(threshold - subtotal)}</strong> để nhận tặng kèm Chart PDF Mèo Mini`;
  }

  const listContainer = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-checkout-footer');

  if (cart.length === 0) {
    footer.classList.add('hidden');
    listContainer.innerHTML = `
      <div class="py-16 text-center space-y-3">
        <p class="text-sm font-medium text-charcoal">Giỏ hàng của bạn đang trống</p>
        <p class="text-xs text-mutedText">Hãy chọn một bé mèo len hoặc bản hướng dẫn PDF nhé.</p>
        <div class="pt-2">
          <button
            type="button"
            onclick="closeCartDrawer(); navigateTo('shop');"
            class="bg-salmon hover:bg-salmonDark text-ivory text-xs font-semibold px-5 py-2 rounded-full transition-colors cursor-pointer"
          >
            Xem Cửa hàng
          </button>
        </div>
      </div>
    `;
    return;
  }

  footer.classList.remove('hidden');
  listContainer.innerHTML = cart.map((entry, idx) => {
    const p = CATALOG.find(item => item.id === entry.id);
    if (!p) return '';
    const unitPrice = entry.variant === 'pdf' ? p.pdfPrice : p.plushPrice;
    const variantLabel = entry.variant === 'pdf' ? 'Chart PDF Hướng Dẫn' : 'Thú Bông Thành Phẩm';

    return `
      <div class="py-4 flex items-center gap-3.5">
        <div class="w-16 h-16 bg-studioBg shrink-0 overflow-hidden">
          ${getProductStudioSVG(p.artType)}
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-semibold text-charcoal truncate">${p.name}</h4>
          <p class="text-[11px] text-mutedText mt-0.5">${variantLabel}</p>
          <p class="text-xs font-medium text-slateText mt-1">${formatPrice(unitPrice * entry.qty)}</p>
        </div>
        <div class="flex flex-col items-end gap-2">
          <button type="button" onclick="removeCartItem(${idx})" class="text-[11px] text-mutedText hover:text-charcoal cursor-pointer">Xóa</button>
          <div class="inline-flex items-center border border-hairline text-xs">
            <button type="button" onclick="updateCartQty(${idx}, -1)" class="px-2 py-0.5 text-slateText hover:text-charcoal cursor-pointer">−</button>
            <span class="px-2 text-charcoal font-medium">${entry.qty}</span>
            <button type="button" onclick="updateCartQty(${idx}, 1)" class="px-2 py-0.5 text-slateText hover:text-charcoal cursor-pointer">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const discount = appliedCoupon ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - discount;

  const discountRow = document.getElementById('discount-row');
  if (appliedCoupon && discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('discount-amount').textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  document.getElementById('cart-final-total').textContent = formatPrice(finalTotal);
}

function openCartDrawer() {
  updateCartUI();
  document.getElementById('cart-backdrop').classList.remove('hidden');
  document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function closeCartDrawer() {
  document.getElementById('cart-backdrop').classList.add('hidden');
  document.getElementById('cart-drawer').classList.add('translate-x-full');
}

function openCheckoutStep() {
  closeCartDrawer();
  document.getElementById('checkout-form-step').classList.remove('hidden');
  document.getElementById('checkout-receipt-step').classList.add('hidden');
  const modal = document.getElementById('checkout-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function completeOrder(e) {
  e.preventDefault();
  const name = document.getElementById('order-customer-name').value.trim();
  const email = document.getElementById('order-customer-email').value.trim();
  const orderCode = 'MC-' + Math.floor(10000 + Math.random() * 90000);

  document.getElementById('checkout-form-step').classList.add('hidden');
  document.getElementById('checkout-receipt-step').classList.remove('hidden');
  document.getElementById('receipt-summary-text').innerHTML = `
    Mã đơn hàng <strong>${orderCode}</strong> của <strong>${name}</strong> đã được ghi nhận.<br/>
    Bản hướng dẫn PDF &amp; xác nhận chi tiết đã được gửi tới <strong>${email}</strong>.
  `;

  cart = [];
  appliedCoupon = false;
  updateCartUI();
}
