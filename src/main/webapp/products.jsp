<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/fmt" prefix="fmt" %>

<%
  request.setAttribute("activePage", "shop");
  request.setAttribute("pageTitle", "Cửa hàng — mochi.crochi");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
  <div class="view-fade">

    <section class="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-16">
      <!-- Tiêu đề trang Shop -->
      <div class="text-center mb-8">
        <h1 class="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-wide">
          Cửa Hàng Pattern &amp; Thú Bông
        </h1>
        <p class="text-xs sm:text-[13px] text-mutedText mt-1.5">
          Chọn cấp độ móc len phù hợp hoặc đặt thú bông thành phẩm đan tay theo yêu cầu
        </p>

        <!-- Hiển thị thông báo nếu đang tìm kiếm theo từ khóa -->
        <c:if test="${not empty keyword}">
          <div class="mt-4 inline-flex items-center gap-2 bg-ivorySubtle border border-hairline px-4 py-1.5 rounded-full text-xs text-slateText">
            <span>Kết quả tìm kiếm cho: <strong class="text-charcoal">"${keyword}"</strong></span>
            <a href="${pageContext.request.contextPath}/ProductController" class="text-salmonDark hover:underline ml-1">Xóa lọc</a>
          </div>
        </c:if>
      </div>

      <!-- Bộ lọc Danh mục dạng tab chữ phân cách bằng dấu "|" -->
      <div class="border-b border-hairline pb-3.5 mb-10">
        <div
          role="tablist"
          aria-label="Lọc sản phẩm theo danh mục"
          class="flex flex-wrap items-center justify-center gap-y-2 text-[13px] sm:text-sm"
        >
          <!-- Tab Tất cả -->
          <a
            href="${pageContext.request.contextPath}/ProductController${not empty keyword ? '?keyword='.concat(keyword) : ''}"
            class="px-3 transition-colors ${empty danhMucID ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}"
          >
            Tất cả sản phẩm
          </a>

          <!-- Lặp qua danh sách DanhMuc từ ProductController -->
          <c:forEach var="dm" items="${dsDanhMuc}">
            <span class="text-hairline select-none">|</span>
            <a
              href="${pageContext.request.contextPath}/ProductController?danhMucID=${dm.danhMucID}${not empty keyword ? '&keyword='.concat(keyword) : ''}"
              class="px-3 transition-colors ${danhMucID == dm.danhMucID.toString() ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}"
            >
              ${dm.tenDanhMuc}
            </a>
          </c:forEach>
        </div>
      </div>

      <!-- Kiểm tra nếu không có sản phẩm nào -->
      <c:choose>
        <c:when test="${empty dsSanPham}">
          <div class="text-center py-16 space-y-3">
            <p class="text-sm text-slateText">Không tìm thấy sản phẩm nào phù hợp với lựa chọn của bạn.</p>
            <a
              href="${pageContext.request.contextPath}/ProductController"
              class="inline-block bg-salmon hover:bg-salmonDark text-ivory text-xs font-semibold px-6 py-2.5 rounded-full transition-colors"
            >
              Xem tất cả sản phẩm
            </a>
          </div>
        </c:when>

        <c:otherwise>
          <!-- Lưới 4 cột sản phẩm -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            <c:forEach var="sp" items="${dsSanPham}">
              <div class="group flex flex-col">
                <!-- Khung ảnh vuông dẫn tới ProductDetailController -->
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

                  <!-- Nhãn loại hàng (nếu có) -->
                  <c:if test="${not empty sp.loaiHang}">
                    <span class="absolute top-2.5 left-2.5 bg-ivory/90 backdrop-blur-sm text-charcoal text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5">
                      ${sp.loaiHang}
                    </span>
                  </c:if>

                  <!-- Nhãn hết hàng -->
                  <c:if test="${sp.soLuongTon <= 0}">
                    <div class="absolute inset-0 bg-ivory/70 flex items-center justify-center">
                      <span class="bg-charcoal text-ivory text-[11px] font-semibold px-3 py-1 tracking-wide">Hết hàng</span>
                    </div>
                  </c:if>
                </a>

                <!-- Tên & Giá căn giữa chuẩn phong cách mochi.crochi -->
                <div class="text-center flex-1 flex flex-col justify-between px-1">
                  <h2 class="font-heading text-[13.5px] sm:text-sm font-bold text-charcoal group-hover:text-salmonDark transition-colors line-clamp-2">
                    <a href="${pageContext.request.contextPath}/ProductDetailController?id=${sp.sanPhamID}">
                      ${sp.tenSanPham}
                    </a>
                  </h2>

                  <p class="text-xs sm:text-[13px] font-medium text-slateText mt-1">
                    <fmt:formatNumber value="${sp.gia}" type="number" groupingUsed="true" />đ
                  </p>
                </div>
              </div>
            </c:forEach>
          </div>
        </c:otherwise>
      </c:choose>

    </section>
  </div>
</main>

<jsp:include page="common/footer.jsp" />