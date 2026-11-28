/* Tiện ích dùng chung: định dạng giá, điều hướng giữa các trang, toast */

// Tên file của từng trang (dùng cho navigateTo và menu)
const PAGES = {
  'home': 'index.html',
  'shop': 'shop.html',
  'free-patterns': 'free-patterns.html',
  'guides': 'guides.html',
  'contact': 'contact.html'
};

function navigateTo(view) {
  window.location.href = PAGES[view] || PAGES.home;
}

function formatPrice(vnd) {
  return vnd.toLocaleString('vi-VN') + 'đ';
}

// -----------------------------------------------------------------------
// TOAST THÔNG BÁO
// -----------------------------------------------------------------------
function showToast(msg) {
  const box = document.getElementById('toast-box');
  const el = document.createElement('div');
  el.className = 'bg-charcoal text-ivory text-xs px-4 py-2.5 rounded-full pointer-events-auto view-fade';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 250);
  }, 2600);
}
