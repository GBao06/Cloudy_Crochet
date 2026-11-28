<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
 <%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<%-- Lưu ý: Nếu Tomcat của bạn dùng bản cũ (Tomcat 9 trở xuống) báo lỗi dòng trên, hãy đổi thành: uri="http://java.sun.com/jsp/jstl/core" --%>

<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${not empty pageTitle ? pageTitle : 'mochi.crochi — CROCHET • Studio Pattern & Amigurumi Gallery'}</title>

  <!-- Google Fonts: Nunito & Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

  <!-- Tailwind CSS CDN + cấu hình màu/font thương hiệu -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="${pageContext.request.contextPath}/js/tailwind-config.js"></script>

  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/base.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/home.css" />
</head>
<body class="bg-ivory text-charcoal flex flex-col min-h-screen selection:bg-salmon/30 selection:text-charcoal">

  <!-- Định nghĩa vân mũi móc SVG -->
  <svg width="0" height="0" class="hidden" aria-hidden="true">
    <defs>
      <pattern id="crochet-stitch-tex" width="12" height="10" patternUnits="userSpaceOnUse">
        <path d="M2 2.5L6 7.5L10 2.5" fill="none" stroke="#3D3B3A" stroke-opacity="0.075" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M0 7.5L2 9.5M12 7.5L10 9.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1" stroke-linecap="round" />
      </pattern>
      <radialGradient id="studio-backdrop" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="#F2F1EE" />
        <stop offset="65%" stop-color="#EAE9E5" />
        <stop offset="100%" stop-color="#E1E0DB" />
      </radialGradient>
      <radialGradient id="studio-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#3D3B3A" stop-opacity="0.18" />
        <stop offset="65%" stop-color="#3D3B3A" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#3D3B3A" stop-opacity="0" />
      </radialGradient>
    </defs>
  </svg>

  <!-- Thanh thông báo khuyến mãi -->
  <div class="bg-salmon text-ivory text-center py-2 px-4 text-[11px] sm:text-xs font-medium tracking-wide">
    <span>✦ Tặng kèm chart móc Mèo Mini cho đơn từ 299.000đ • Tải PDF ngay sau thanh toán ✦</span>
  </div>

  <!-- Header chính -->
  <header class="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-hairline">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">

        <!-- BÊN TRÁI: Logo mochi.crochi -->
        <a href="${pageContext.request.contextPath}/index.jsp" class="flex items-center gap-3 group text-left focus:outline-none cursor-pointer" aria-label="Trang chủ mochi.crochi">
          <div class="w-9 h-9 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 48 44" class="w-9 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11 18C10 11 11.5 6.5 14.5 6.5C17 6.5 19.5 10.5 21 13.5C23 13.2 25 13.2 27 13.5C28.5 10.5 31 6.5 33.5 6.5C36.5 6.5 38 11 37 18C40.5 21 42 25 41.5 29.5C40.8 35.5 34.5 39 24 39C13.5 39 7.2 35.5 6.5 29.5C6 25 7.5 21 11 18Z"
                fill="#3D3B3A"
              />
              <circle cx="17.5" cy="25.5" r="1.8" fill="#FAF9F6" />
              <circle cx="30.5" cy="25.5" r="1.8" fill="#FAF9F6" />
              <ellipse cx="24" cy="28.2" rx="1.6" ry="1.1" fill="#F4A29E" />
            </svg>
          </div>

          <div class="flex flex-col">
            <span class="font-logo text-[21px] sm:text-[23px] font-bold tracking-tight text-charcoal leading-none">
              mochi.crochi
            </span>
            <span class="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-mutedText mt-1.5 pl-0.5 leading-none">
              - CROCHET -
            </span>
          </div>
        </a>

        <!-- BÊN PHẢI: Menu điều hướng + Cụm Icon -->
        <div class="flex items-center gap-6 lg:gap-8">
          <nav aria-label="Điều hướng chính" class="hidden md:flex items-center gap-6 text-[13.5px] font-medium">
            <a href="${pageContext.request.contextPath}/HomeController" class="nav-item transition-colors ${activePage == 'home' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Trang chủ</a>
            <a href="${pageContext.request.contextPath}/ProductController" class="nav-item transition-colors ${activePage == 'shop' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Cửa hàng</a>
            <a href="${pageContext.request.contextPath}/free-patterns.jsp" class="nav-item transition-colors ${activePage == 'free-patterns' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Mẫu miễn phí</a>
            <a href="${pageContext.request.contextPath}/guides.jsp" class="nav-item transition-colors ${activePage == 'guides' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Hướng dẫn</a>
            <a href="#footer-about" class="nav-item transition-colors text-slateText hover:text-charcoal">Về chúng tôi</a>
            <a href="${pageContext.request.contextPath}/contact.jsp" class="nav-item transition-colors ${activePage == 'contact' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Liên hệ</a>
          </nav>

          <!-- Cụm 3 Icon -->
          <div class="flex items-center gap-4">
            <!-- 1. Icon Tìm kiếm (Mở modal tìm kiếm gửi thẳng tới ProductController) -->
            <button
              type="button"
              onclick="document.getElementById('search-modal').classList.remove('hidden'); document.getElementById('search-modal').classList.add('flex'); document.getElementById('search-input').focus();"
              aria-label="Tìm kiếm"
              title="Tìm kiếm sản phẩm"
              class="p-1.5 text-charcoal hover:text-salmonDark transition-colors cursor-pointer"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path stroke-linecap="round" d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <!-- 2. Icon Tài khoản / Đăng nhập (Kiểm tra Session taiKhoan từ LoginController) -->
            <c:choose>
              <c:when test="${not empty sessionScope.taiKhoan}">
                <div class="flex items-center gap-2">
                  <a
                    href="${pageContext.request.contextPath}/OrdersController"
                    title="Đơn hàng của ${sessionScope.hoTen}"
                    class="p-1.5 text-charcoal hover:text-salmonDark transition-colors flex items-center gap-1.5"
                  >
                    <svg class="w-5 h-5 text-salmonDark" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <circle cx="12" cy="8" r="3.75" />
                      <path stroke-linecap="round" d="M5 19.5c1.6-3.8 4.4-5.2 7-5.2s5.4 1.4 7 5.2" />
                    </svg>
                    <span class="hidden xl:inline text-xs font-semibold text-charcoal max-w-[90px] truncate">
                      ${sessionScope.hoTen}
                    </span>
                  </a>
                  <a
                    href="${pageContext.request.contextPath}/LogoutController"
                    title="Đăng xuất"
                    class="text-[11px] text-mutedText hover:text-salmonDark underline"
                  >Thoát</a>
                </div>
              </c:when>
              <c:otherwise>
                <a
                  href="${pageContext.request.contextPath}/LoginController"
                  aria-label="Đăng nhập"
                  title="Đăng nhập / Đăng ký"
                  class="p-1.5 text-charcoal hover:text-salmonDark transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="3.75" />
                    <path stroke-linecap="round" d="M5 19.5c1.6-3.8 4.4-5.2 7-5.2s5.4 1.4 7 5.2" />
                  </svg>
                </a>
              </c:otherwise>
            </c:choose>

            <!-- 3. Icon Giỏ hàng (Trỏ về CartController) -->
            <a
              href="${pageContext.request.contextPath}/CartController"
              aria-label="Giỏ hàng"
              title="Giỏ hàng của bạn"
              class="relative p-1.5 text-charcoal hover:text-salmonDark transition-colors"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 8h11l.9 11.5H5.6L6.5 8z" />
                <path stroke-linecap="round" d="M9.5 8V6a2.5 2.5 0 015 0v2" />
              </svg>
              <span
                class="absolute -top-0.5 -right-1 bg-salmon text-ivory text-[10px] font-semibold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center leading-none"
              >
                ${not empty sessionScope.gioHang ? sessionScope.gioHang.size() : 0}
              </span>
            </a>

            <!-- Nút Menu Mobile -->
            <button
              type="button"
              onclick="document.getElementById('mobile-menu').classList.toggle('hidden')"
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

    <!-- Menu Mobile -->
    <div id="mobile-menu" class="hidden md:hidden bg-ivory border-t border-hairline px-6 py-4 space-y-3 text-sm">
      <a href="${pageContext.request.contextPath}/index.jsp" class="block text-slateText hover:text-charcoal">Trang chủ</a>
      <a href="${pageContext.request.contextPath}/ProductController" class="block text-slateText hover:text-charcoal">Cửa hàng</a>
      <a href="${pageContext.request.contextPath}/free-patterns.jsp" class="block text-slateText hover:text-charcoal">Mẫu miễn phí</a>
      <a href="${pageContext.request.contextPath}/guides.jsp" class="block text-slateText hover:text-charcoal">Hướng dẫn</a>
      <a href="#footer-about" onclick="document.getElementById('mobile-menu').classList.add('hidden')" class="block text-slateText hover:text-charcoal">Về chúng tôi</a>
      <a href="${pageContext.request.contextPath}/contact.jsp" class="block text-slateText hover:text-charcoal">Liên hệ</a>
    </div>
  </header>