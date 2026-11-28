/* Trạng thái dùng chung giữa các trang: giỏ hàng, mã giảm giá, tài khoản.
   Vì mỗi trang là một file HTML riêng (tải lại khi chuyển trang), trạng thái được
   lưu vào localStorage để giỏ hàng không bị mất. */

const STORE_KEY = 'mochicrochi.state.v1';

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ cart, appliedCoupon, loggedInUser }));
  } catch (e) {
    /* trình duyệt chặn localStorage: bỏ qua, giỏ hàng chỉ sống trong trang hiện tại */
  }
}

const _saved = loadState();

let cart = Array.isArray(_saved.cart)
  ? _saved.cart.filter(c => c && CATALOG.some(p => p.id === c.id) && c.qty > 0)
  : []; // [{ id, variant: 'pdf' | 'plush', qty }]
let appliedCoupon = !!_saved.appliedCoupon;
let loggedInUser = _saved.loggedInUser || null;
