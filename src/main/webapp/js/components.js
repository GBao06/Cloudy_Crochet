/* Layout dùng chung cho mọi trang: thanh khuyến mãi, header, footer, modal, giỏ hàng, toast.
   Sửa menu / footer / popup ở ĐÂY một lần là áp dụng cho cả 5 trang.
   Trang nào cũng khai báo <body data-page="..."> để menu biết mục nào đang active. */

(function () {
  const NAV_ITEMS = [
    { key: 'home', label: 'Trang chủ', href: 'index.html' },
    { key: 'shop', label: 'Cửa hàng', href: 'shop.html' },
    { key: 'free-patterns', label: 'Mẫu miễn phí', href: 'free-patterns.html' },
    { key: 'guides', label: 'Hướng dẫn', href: 'guides.html' },
    { key: 'about', label: 'Về chúng tôi', onclick: 'scrollToAbout()' }, // cuộn xuống footer
    { key: 'contact', label: 'Liên hệ', href: 'contact.html' }
  ];

  function navHTML(current, mobile) {
    return NAV_ITEMS.map(item => {
      const active = item.key === current;
      const color = active ? 'text-salmonDark font-semibold' : (mobile ? 'text-slateText' : 'text-slateText hover:text-charcoal');
      const cls = mobile
        ? `nav-item block w-full text-left ${color}`
        : `nav-item transition-colors cursor-pointer ${color}`;
      if (item.href) {
        return `<a href="${item.href}" class="${cls}"${active ? ' aria-current="page"' : ''}>${item.label}</a>`;
      }
      return `<button type="button" onclick="${item.onclick}${mobile ? '; closeMobileMenu();' : ''}" class="${cls}">${item.label}</button>`;
    }).join('\n');
  }

  const SVG_DEFS = `
  <svg width="0" height="0" class="hidden" aria-hidden="true">
    <defs>
      <!-- Vân mũi móc chữ V cận cảnh trên bề mặt sợi cotton bóng nhẹ -->
      <pattern id="crochet-stitch-tex" width="12" height="10" patternUnits="userSpaceOnUse">
        <path d="M2 2.5L6 7.5L10 2.5" fill="none" stroke="#3D3B3A" stroke-opacity="0.075" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M0 7.5L2 9.5M12 7.5L10 9.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1" stroke-linecap="round" />
      </pattern>
      <!-- Phông nền studio xám nhạt ánh sáng mềm đồng nhất -->
      <radialGradient id="studio-backdrop" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="#F2F1EE" />
        <stop offset="65%" stop-color="#EAE9E5" />
        <stop offset="100%" stop-color="#E1E0DB" />
      </radialGradient>
      <!-- Bóng tiếp xúc tự nhiên dưới đáy thú bông -->
      <radialGradient id="studio-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#3D3B3A" stop-opacity="0.18" />
        <stop offset="65%" stop-color="#3D3B3A" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#3D3B3A" stop-opacity="0" />
      </radialGradient>
    </defs>
  </svg>
`;

  const PROMO = `
  <div class="bg-salmon text-ivory text-center py-2 px-4 text-[11px] sm:text-xs font-medium tracking-wide">
    <span>✦ Tặng kèm chart móc Mèo Mini cho đơn từ 299.000đ • Tải PDF ngay sau thanh toán ✦</span>
  </div>
`;

  function headerHTML(current) {
    return `
  <header class="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-hairline">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">

        <!-- BÊN TRÁI: Biểu tượng đầu mèo đen than tối giản + chữ "mochi.crochi" + "- CROCHET -" -->
        <a href="index.html" class="flex items-center gap-3 group text-left focus:outline-none cursor-pointer" aria-label="Trang chủ mochi.crochi">
          <!-- Biểu tượng mặt mèo đen than cách điệu tối giản -->
          <div class="w-9 h-9 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 48 44" class="w-9 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Đầu mèo liền tai bo tròn mềm mại -->
              <path
                d="M11 18C10 11 11.5 6.5 14.5 6.5C17 6.5 19.5 10.5 21 13.5C23 13.2 25 13.2 27 13.5C28.5 10.5 31 6.5 33.5 6.5C36.5 6.5 38 11 37 18C40.5 21 42 25 41.5 29.5C40.8 35.5 34.5 39 24 39C13.5 39 7.2 35.5 6.5 29.5C6 25 7.5 21 11 18Z"
                fill="#3D3B3A"
              />
              <!-- Hai chấm mắt tròn nhỏ -->
              <circle cx="17.5" cy="25.5" r="1.8" fill="#FAF9F6" />
              <circle cx="30.5" cy="25.5" r="1.8" fill="#FAF9F6" />
              <!-- Chấm mũi xinh xắn -->
              <ellipse cx="24" cy="28.2" rx="1.6" ry="1.1" fill="#F4A29E" />
            </svg>
          </div>

          <!-- Tên thương hiệu bo tròn chữ thường & dòng phụ - CROCHET - -->
          <div class="flex flex-col">
            <span class="font-logo text-[21px] sm:text-[23px] font-bold tracking-tight text-charcoal leading-none">
              mochi.crochi
            </span>
            <span class="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-mutedText mt-1.5 pl-0.5 leading-none">
              - CROCHET -
            </span>
          </div>
        </a>

        <!-- BÊN PHẢI: Menu điều hướng gọn gàng + 3 Icon nét mảnh -->
        <div class="flex items-center gap-6 lg:gap-8">
          <nav aria-label="Điều hướng chính" class="hidden md:flex items-center gap-6 text-[13.5px] font-medium">
            ${navHTML(current, false)}
          </nav>

          <!-- Cụm 3 Icon nét mảnh tối giản (stroke-width="1.5") -->
          <div class="flex items-center gap-4">
            <!-- Icon Tìm kiếm -->
            <button
              type="button"
              onclick="openSearchModal()"
              aria-label="Tìm kiếm"
              title="Tìm kiếm mẫu móc"
              class="p-1.5 text-charcoal hover:text-salmonDark transition-colors cursor-pointer"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path stroke-linecap="round" d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <!-- Icon Tài khoản / Đăng nhập -->
            <button
              type="button"
              onclick="openAuthModal()"
              aria-label="Tài khoản"
              title="Tài khoản thành viên"
              class="p-1.5 text-charcoal hover:text-salmonDark transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="3.75" />
                <path stroke-linecap="round" d="M5 19.5c1.6-3.8 4.4-5.2 7-5.2s5.4 1.4 7 5.2" />
              </svg>
              <span id="header-user-name" class="hidden xl:inline text-xs font-medium text-slateText max-w-[84px] truncate"></span>
            </button>

            <!-- Icon Giỏ hàng có huy hiệu số đếm màu hồng cá hồi -->
            <button
              type="button"
              onclick="openCartDrawer()"
              aria-label="Giỏ hàng"
              title="Giỏ hàng của bạn"
              class="relative p-1.5 text-charcoal hover:text-salmonDark transition-colors cursor-pointer"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 8h11l.9 11.5H5.6L6.5 8z" />
                <path stroke-linecap="round" d="M9.5 8V6a2.5 2.5 0 015 0v2" />
              </svg>
              <span
                id="cart-count-badge"
                class="absolute -top-0.5 -right-1 bg-salmon text-ivory text-[10px] font-semibold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center leading-none"
              >0</span>
            </button>

            <!-- Nút Menu Mobile -->
            <button
              type="button"
              onclick="toggleMobileMenu()"
              aria-label="Mở menu"
              class="md:hidden p-1.5 text-charcoal hover:text-salmonDark transition-colors cursor-pointer"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>

    <!-- Menu Mobile thu gọn tối giản -->
    <div id="mobile-menu" class="hidden md:hidden bg-ivory border-t border-hairline px-6 py-4 space-y-3 text-sm">
      ${navHTML(current, true)}
    </div>
  </header>
`;
  }

  const FOOTER = `
  <footer id="footer-about" class="bg-ivorySubtle border-t border-hairline mt-auto">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">

        <!-- Cột 1 (5/12): Câu chuyện thương hiệu mochi.crochi -->
        <div class="md:col-span-5 space-y-3.5">
          <div>
            <span class="font-logo text-lg font-bold text-charcoal block leading-none">mochi.crochi</span>
            <span class="text-[9px] font-semibold uppercase tracking-[0.28em] text-mutedText block mt-1">- CROCHET -</span>
          </div>

          <p class="text-[13px] text-slateText leading-relaxed">
            <strong>mochi.crochi</strong> là studio thiết kế chart móc len (Amigurumi Pattern) và chế tác thú bông mèo thủ công theo phong cách tối giản Nhật Bản. Chúng mình tin rằng một chú mèo len nhỏ nhắn trên bàn học có thể mang lại cảm giác bình yên dịu dàng sau mỗi ngày dài.
          </p>

          <p class="text-xs text-mutedText leading-relaxed">
            ✦ Cam kết bản hướng dẫn PDF minh họa từng bước trực quan • Sợi cotton sữa tự nhiên mềm mại.
          </p>
        </div>

        <!-- Cột 2 (3/12): Liên kết nhanh -->
        <div class="md:col-span-3 space-y-2.5">
          <h3 class="font-heading text-xs font-bold uppercase tracking-wider text-charcoal">Điều Hướng</h3>
          <ul class="space-y-2 text-[13px] text-slateText">
            <li><a href="index.html" class="hover:text-salmonDark transition-colors cursor-pointer">Trang chủ</a></li>
            <li><a href="shop.html" class="hover:text-salmonDark transition-colors cursor-pointer">Cửa hàng</a></li>
            <li><a href="free-patterns.html" class="hover:text-salmonDark transition-colors cursor-pointer">Mẫu miễn phí</a></li>
            <li><a href="guides.html" class="hover:text-salmonDark transition-colors cursor-pointer">Hướng dẫn đan móc</a></li>
            <li><a href="contact.html" class="hover:text-salmonDark transition-colors cursor-pointer">Liên hệ đặt riêng</a></li>
          </ul>
        </div>

        <!-- Cột 3 (4/12): Thông tin Studio & Kết nối -->
        <div class="md:col-span-4 space-y-2.5">
          <h3 class="font-heading text-xs font-bold uppercase tracking-wider text-charcoal">Studio &amp; Kết Nối</h3>
          <ul class="space-y-1.5 text-[13px] text-slateText">
            <li>Studio: Tầng 2, 48 Đường Hoa Trà, Phú Nhuận, TP. HCM</li>
            <li>Email: hello@mochicrochi.studio</li>
            <li>Giờ làm việc: 09:30 – 19:30 (Thứ 2 – Thứ 7)</li>
          </ul>
          <div class="pt-2 flex items-center gap-4 text-xs font-medium text-charcoal">
            <button type="button" onclick="showToast('Instagram: @mochi.crochi')" class="hover:text-salmonDark underline underline-offset-4 decoration-hairline hover:decoration-salmonDark transition-colors cursor-pointer">Instagram</button>
            <button type="button" onclick="showToast('Pinterest: @mochicrochi')" class="hover:text-salmonDark underline underline-offset-4 decoration-hairline hover:decoration-salmonDark transition-colors cursor-pointer">Pinterest</button>
            <button type="button" onclick="showToast('Ravelry: mochi.crochi')" class="hover:text-salmonDark underline underline-offset-4 decoration-hairline hover:decoration-salmonDark transition-colors cursor-pointer">Ravelry</button>
          </div>
        </div>

      </div>

      <div class="border-t border-hairline mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-mutedText">
        <p>© 2026 mochi.crochi - CROCHET -. All patterns &amp; designs are for personal use.</p>
        <p>Handcrafted with calm &amp; yarn.</p>
      </div>
    </div>
  </footer>
`;

  const MODALS = `
  <!-- MODAL CHI TIẾT SẢN PHẨM (CHỌN CHART PDF HOẶC THÚ BÔNG THÀNH PHẨM) -->
  <div id="product-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-charcoal/40 backdrop-blur-[2px]">
    <div class="bg-ivory w-full max-w-2xl border border-hairline p-5 sm:p-7 relative view-fade max-h-[90vh] overflow-y-auto">
      <button
        type="button"
        onclick="closeProductModal()"
        aria-label="Đóng"
        class="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-slateText hover:text-charcoal cursor-pointer"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div id="product-modal-body" class="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        <!-- Render động -->
      </div>
    </div>
  </div>

  <!-- MODAL TÌM KIẾM TỐI GIẢN -->
  <div id="search-modal" class="fixed inset-0 z-50 hidden items-start justify-center pt-16 sm:pt-24 p-4 bg-charcoal/40 backdrop-blur-[2px]">
    <div class="bg-ivory w-full max-w-lg border border-hairline p-5 sm:p-6 view-fade">
      <div class="flex items-center justify-between border-b border-hairline pb-3 mb-4">
        <div class="flex items-center gap-2.5 flex-1">
          <svg class="w-4 h-4 text-mutedText shrink-0" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path stroke-linecap="round" d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="text"
            id="search-input"
            oninput="handleSearchInput(this.value)"
            placeholder="Tìm theo tên mèo, màu lông (kem, cam đất, đen, xám tím)..."
            class="w-full bg-transparent text-sm text-charcoal placeholder:text-mutedText focus:outline-none"
          />
        </div>
        <button type="button" onclick="closeSearchModal()" class="text-xs text-mutedText hover:text-charcoal ml-3 cursor-pointer">Đóng</button>
      </div>

      <div id="search-results-list" class="max-h-72 overflow-y-auto divide-y divide-hairline">
        <!-- Kết quả tìm kiếm -->
      </div>
    </div>
  </div>

  <!-- MODAL ĐĂNG NHẬP / ĐĂNG KÝ THÀNH VIÊN -->
  <div id="auth-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-charcoal/40 backdrop-blur-[2px]">
    <div class="bg-ivory w-full max-w-sm border border-hairline p-6 sm:p-7 relative view-fade">
      <button type="button" onclick="closeAuthModal()" class="absolute top-4 right-4 text-slateText hover:text-charcoal cursor-pointer">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div id="auth-guest-view">
        <div class="text-center mb-5">
          <span class="font-logo text-lg font-bold text-charcoal block">mochi.crochi</span>
          <p class="text-xs text-mutedText mt-1">Đăng nhập để lưu thư viện PDF Patterns của bạn</p>
        </div>

        <form onsubmit="handleLoginSubmit(event)" class="space-y-3.5 text-[13px]">
          <div>
            <label class="block text-charcoal font-medium mb-1">Tên hoặc Email *</label>
            <input type="text" id="auth-user-input" required placeholder="VD: linh.crochet@gmail.com" class="w-full bg-ivorySubtle border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2 text-charcoal" />
          </div>
          <div>
            <label class="block text-charcoal font-medium mb-1">Mật khẩu *</label>
            <input type="password" required placeholder="••••••••" class="w-full bg-ivorySubtle border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2 text-charcoal" />
          </div>
          <button type="submit" class="w-full bg-salmon hover:bg-salmonDark text-ivory font-semibold py-2.5 rounded-full transition-colors mt-2 cursor-pointer">
            Đăng nhập
          </button>
        </form>
      </div>

      <div id="auth-member-view" class="hidden text-center space-y-4 py-2">
        <p class="text-xs uppercase tracking-[0.2em] text-salmonDark font-semibold">Member Account</p>
        <h3 id="member-welcome-text" class="font-heading text-lg font-bold text-charcoal">Xin chào!</h3>
        <p class="text-xs text-slateText leading-relaxed">
          Tất cả chart PDF bạn mua sẽ được lưu trữ vĩnh viễn tại tài khoản này để tải lại bất cứ lúc nào.
        </p>
        <button type="button" onclick="handleLogout()" class="border border-hairline hover:border-salmonDark text-charcoal text-xs font-medium px-5 py-2 rounded-full transition-colors cursor-pointer">
          Đăng xuất
        </button>
      </div>
    </div>
  </div>

  <!-- NGĂN KÉO GIỎ HÀNG BÊN PHẢI (SLIDE-OVER CART DRAWER) -->
  <div id="cart-backdrop" onclick="closeCartDrawer()" class="fixed inset-0 z-50 hidden bg-charcoal/35 backdrop-blur-[1px]"></div>
  <aside
    id="cart-drawer"
    class="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-ivory border-l border-hairline transform translate-x-full transition-transform duration-300 flex flex-col"
  >
    <!-- Header Giỏ hàng -->
    <div class="px-6 py-4 border-b border-hairline flex items-center justify-between">
      <div>
        <h3 class="font-heading text-base font-bold text-charcoal">Giỏ Hàng</h3>
        <p id="cart-item-summary" class="text-[11.5px] text-mutedText">0 sản phẩm</p>
      </div>
      <button type="button" onclick="closeCartDrawer()" aria-label="Đóng giỏ hàng" class="p-1 text-slateText hover:text-charcoal cursor-pointer">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <!-- Thanh tiến trình nhận quà tặng Chart Mèo Mini (299.000đ) -->
    <div class="px-6 py-3 bg-ivorySubtle border-b border-hairline">
      <p id="promo-progress-text" class="text-[11.5px] text-slateText mb-1.5">
        Mua thêm <strong class="text-charcoal">299.000đ</strong> để nhận tặng kèm Chart PDF Mèo Mini
      </p>
      <div class="w-full h-1.5 bg-hairline overflow-hidden rounded-full">
        <div id="promo-progress-bar" class="h-full bg-salmon transition-all duration-300" style="width: 0%"></div>
      </div>
    </div>

    <!-- Danh sách sản phẩm trong giỏ -->
    <div id="cart-items-container" class="flex-1 overflow-y-auto px-6 py-4 divide-y divide-hairline">
      <!-- Render động -->
    </div>

    <!-- Footer thanh toán -->
    <div id="cart-checkout-footer" class="px-6 py-5 bg-ivorySubtle border-t border-hairline space-y-3.5">
      <!-- Nhập mã giảm giá -->
      <div class="flex gap-2">
        <input
          type="text"
          id="coupon-input"
          placeholder="Mã ưu đãi (VD: MOCHI10)"
          class="flex-1 bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3 py-1.5 text-xs text-charcoal"
        />
        <button
          type="button"
          onclick="applyCouponCode()"
          class="border border-hairline hover:border-salmonDark bg-ivory text-charcoal text-xs font-medium px-3.5 py-1.5 transition-colors cursor-pointer"
        >
          Áp dụng
        </button>
      </div>

      <div class="space-y-1 text-xs">
        <div id="discount-row" class="hidden flex justify-between text-salmonDark font-medium">
          <span>Ưu đãi mã MOCHI10 (10%)</span>
          <span id="discount-amount">-0đ</span>
        </div>
        <div class="flex justify-between text-sm font-bold text-charcoal pt-1">
          <span>Tổng cộng</span>
          <span id="cart-final-total">0đ</span>
        </div>
      </div>

      <button
        type="button"
        onclick="openCheckoutStep()"
        class="w-full bg-salmon hover:bg-salmonDark text-ivory text-[13px] font-semibold py-2.5 rounded-full transition-colors cursor-pointer"
      >
        Tiến hành đặt hàng
      </button>
    </div>
  </aside>

  <!-- MODAL XÁC NHẬN ĐẶT HÀNG & BIÊN NHẬN -->
  <div id="checkout-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-charcoal/40 backdrop-blur-[2px]">
    <div class="bg-ivory w-full max-w-md border border-hairline p-6 sm:p-7 relative view-fade">
      <button type="button" onclick="closeCheckoutModal()" class="absolute top-4 right-4 text-slateText hover:text-charcoal cursor-pointer">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <!-- Form thông tin nhận hàng / file PDF -->
      <form id="checkout-form-step" onsubmit="completeOrder(event)" class="space-y-3.5 text-[13px]">
        <div class="mb-2">
          <span class="text-[11px] uppercase tracking-[0.2em] text-salmonDark font-semibold">Checkout</span>
          <h3 class="font-heading text-lg font-bold text-charcoal">Thông Tin Nhận Đơn</h3>
        </div>
        <div>
          <label class="block text-charcoal font-medium mb-1">Họ và tên *</label>
          <input type="text" id="order-customer-name" required placeholder="Nguyễn Thảo Vy" class="w-full bg-ivorySubtle border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2" />
        </div>
        <div>
          <label class="block text-charcoal font-medium mb-1">Email nhận link tải Chart PDF *</label>
          <input type="email" id="order-customer-email" required placeholder="thaovy@gmail.com" class="w-full bg-ivorySubtle border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2" />
        </div>
        <div>
          <label class="block text-charcoal font-medium mb-1">Địa chỉ giao hàng (nếu có Thú Bông)</label>
          <input type="text" id="order-customer-address" placeholder="Số nhà, tên đường, quận/huyện..." class="w-full bg-ivorySubtle border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2" />
        </div>
        <button type="submit" class="w-full bg-salmon hover:bg-salmonDark text-ivory font-semibold py-2.5 rounded-full transition-colors mt-2 cursor-pointer">
          Hoàn tất đơn hàng
        </button>
      </form>

      <!-- Biên nhận sau khi đặt thành công -->
      <div id="checkout-receipt-step" class="hidden text-center space-y-4 py-2">
        <div class="w-10 h-10 mx-auto rounded-full bg-salmon/20 text-salmonDark flex items-center justify-center">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p class="text-[11px] uppercase tracking-[0.22em] text-salmonDark font-semibold">Order Confirmed</p>
          <h3 class="font-heading text-lg font-bold text-charcoal mt-1">Cảm Ơn Bạn Đã Ghé mochi.crochi</h3>
        </div>
        <p id="receipt-summary-text" class="text-xs text-slateText leading-relaxed"></p>
        <button type="button" onclick="closeCheckoutModal()" class="bg-salmon hover:bg-salmonDark text-ivory text-xs font-semibold px-6 py-2 rounded-full transition-colors cursor-pointer">
          Tiếp tục xem bộ sưu tập
        </button>
      </div>
    </div>
  </div>

  <!-- TOAST THÔNG BÁO TINH TẾ -->
  <div id="toast-box" class="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 pointer-events-none"></div>
`;

  const current = document.body.dataset.page || 'home';
  document.body.insertAdjacentHTML('afterbegin', SVG_DEFS + PROMO + headerHTML(current));
  document.querySelector('main').insertAdjacentHTML('afterend', FOOTER + MODALS);
})();
