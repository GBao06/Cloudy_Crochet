/* Khởi tạo chung cho mọi trang: menu mobile, phím Esc, bấm nền để đóng modal */

function scrollToAbout() {
  const footer = document.getElementById('footer-about');
  if (footer) {
    footer.scrollIntoView({ behavior: 'smooth' });
  }
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.add('hidden');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeProductModal();
    // Modal này chỉ có ở trang Mẫu miễn phí
    if (typeof closeFreePatternModal === 'function') closeFreePatternModal();
    closeSearchModal();
    closeAuthModal();
    closeCartDrawer();
    closeCheckoutModal();
  }
});

['product-modal', 'free-pattern-modal', 'search-modal', 'auth-modal', 'checkout-modal'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', e => {
      if (e.target.id === id) {
        el.classList.add('hidden');
        el.classList.remove('flex');
      }
    });
  }
});

// Khôi phục trạng thái đã lưu (tên tài khoản, giỏ hàng)
if (loggedInUser) {
  document.getElementById('header-user-name').textContent = loggedInUser;
}
updateCartUI();
