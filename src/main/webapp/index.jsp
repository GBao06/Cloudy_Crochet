<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/fmt" prefix="fmt" %>

<%-- Nếu người dùng truy cập thẳng index.jsp mà chưa qua HomeController, tự động chuyển qua HomeController để lấy dữ liệu --%>
<c:if test="${empty dsSanPham}">
  <c:redirect url="/HomeController" />
</c:if>

<%
  request.setAttribute("activePage", "home");
  request.setAttribute("pageTitle", "mochi.crochi — CROCHET • Studio Pattern & Amigurumi Gallery");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
  <div class="view-fade">
    
    <!-- 1) BANNER HERO TINH TẾ -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
      <div class="relative overflow-hidden bg-studioBg aspect-[16/7] sm:aspect-[21/8] flex items-center justify-center border border-hairline">
        <img
          src="${pageContext.request.contextPath}/images/bohoalenpastel.jpg"
          alt="mochi.crochi Studio"
          class="w-full h-full object-cover opacity-90"
        />
      </div>
    </section>

    <!-- 2) PHẦN LỜI CHÀO CĂN GIỮA -->
    <section class="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center">
      <h1 class="font-heading text-xl sm:text-2xl md:text-[26px] font-bold tracking-wide text-charcoal mb-4">
        <span class="text-salmonDark font-normal mr-1.5">✦</span>Hi! We are MOCHICROCHI<span class="text-salmonDark font-normal ml-1.5">✦</span>
      </h1>

      <p class="text-[13.5px] sm:text-[15px] text-slateText leading-relaxed font-normal mb-7">
        Góc nhỏ lưu giữ những bản hướng dẫn móc len (Amigurumi PDF Patterns) và các bé thú bông thủ công được đan tỉ mỉ từ sợi cotton mềm mại. Mỗi nhân vật đều mang dáng vẻ tròn trịa như chiếc bánh mochi, nhẹ nhàng đồng hành trên bàn làm việc của bạn.
      </p>

      <a
        href="${pageContext.request.contextPath}/ProductController"
        class="inline-flex items-center justify-center bg-salmon hover:bg-salmonDark text-ivory text-[13px] font-semibold tracking-wide px-7 py-2.5 rounded-full transition-colors cursor-pointer"
      >
        Khám phá Cửa hàng
      </a>
    </section>

    <!-- Đường kẻ mảnh phân tách -->
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <div class="border-t border-hairline"></div>
    </div>

    <!-- 3) CÁC MẪU NỔI BẬT — LƯỚI 2 CỘT x 3 HÀNG (Lấy tối đa 6 sản phẩm đầu tiên từ DB) -->
    <section class="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div class="text-center mb-9">
        <h2 class="font-heading text-lg sm:text-xl font-bold tracking-wide text-charcoal">
          Các Mẫu Nổi Bật
        </h2>
        <p class="text-xs text-mutedText mt-1">
          Tuyển tập thiết kế len amigurumi được yêu thích tại studio
        </p>
      </div>

      <div class="grid grid-cols-2 gap-x-5 gap-y-9 sm:gap-x-8 sm:gap-y-11">
        <c:forEach var="sp" items="${dsSanPham}" begin="0" end="5">
          <div class="group flex flex-col">
            <a
              href="${pageContext.request.contextPath}/ProductDetailController?id=${sp.sanPhamID}"
              class="relative aspect-square w-full bg-studioBg overflow-hidden block mb-3"
            >
              <c:set var="anhSanPham" value="${dsAnh[sp.sanPhamID]}" />
              <img
                src="${pageContext.request.contextPath}/${not empty anhSanPham ? anhSanPham : 'images/logo.jpg'}"
                alt="${sp.tenSanPham}"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            <div class="text-center px-1">
              <h3 class="font-heading text-sm sm:text-[15px] font-bold text-charcoal group-hover:text-salmonDark transition-colors">
                <a href="${pageContext.request.contextPath}/ProductDetailController?id=${sp.sanPhamID}">
                  ${sp.tenSanPham}
                </a>
              </h3>
              <p class="text-xs sm:text-[13px] font-medium text-slateText mt-1">
                <fmt:formatNumber value="${sp.gia}" type="number" groupingUsed="true" />đ
              </p>
            </div>
          </div>
        </c:forEach>
      </div>
    </section>

    <!-- Đường kẻ mảnh phân tách -->
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <div class="border-t border-hairline"></div>
    </div>

    <!-- 4) SẢN PHẨM PHỔ BIẾN NHẤT — 1 HÀNG NGANG TRƯỢT MƯỢT -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div class="flex items-end justify-between mb-8">
        <div>
          <h2 class="font-heading text-lg sm:text-xl font-bold tracking-wide text-charcoal">
            Sản Phẩm Phổ Biến Nhất
          </h2>
          <p class="text-xs text-mutedText mt-1">
            Những mẫu len được tải chart và đặt đan nhiều nhất
          </p>
        </div>

        <!-- Nút mũi tên trượt trái / phải -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            onclick="document.getElementById('home-popular-row').scrollBy({left: -280, behavior: 'smooth'})"
            aria-label="Trượt sang trái"
            class="w-8 h-8 rounded-full border border-hairline hover:border-salmonDark text-charcoal hover:text-salmonDark flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onclick="document.getElementById('home-popular-row').scrollBy({left: 280, behavior: 'smooth'})"
            aria-label="Trượt sang phải"
            class="w-8 h-8 rounded-full border border-hairline hover:border-salmonDark text-charcoal hover:text-salmonDark flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Hàng ngang sản phẩm -->
      <div
        id="home-popular-row"
        class="studio-scroll flex flex-nowrap overflow-x-auto gap-5 sm:gap-6 pb-3 scroll-smooth"
      >
        <c:forEach var="sp" items="${dsSanPham}">
          <div class="group w-44 sm:w-52 shrink-0 flex flex-col">
            <a
              href="${pageContext.request.contextPath}/ProductDetailController?id=${sp.sanPhamID}"
              class="relative aspect-square w-full bg-studioBg overflow-hidden block mb-2.5"
            >
              <c:set var="anhSanPham" value="${dsAnh[sp.sanPhamID]}" />
              <img
                src="${pageContext.request.contextPath}/${not empty anhSanPham ? anhSanPham : 'images/logo.jpg'}"
                alt="${sp.tenSanPham}"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
            <div class="text-center">
              <h3 class="font-heading text-[13px] font-bold text-charcoal group-hover:text-salmonDark transition-colors truncate">
                <a href="${pageContext.request.contextPath}/ProductDetailController?id=${sp.sanPhamID}">
                  ${sp.tenSanPham}
                </a>
              </h3>
              <p class="text-xs font-medium text-slateText mt-0.5">
                <fmt:formatNumber value="${sp.gia}" type="number" groupingUsed="true" />đ
              </p>
            </div>
          </div>
        </c:forEach>
      </div>
    </section>

  </div>
</main>

<jsp:include page="common/footer.jsp" />