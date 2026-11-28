<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/fmt" prefix="fmt" %>
<%
  request.setAttribute("activePage", "shop");
  request.setAttribute("pageTitle", "${sp.tenSanPham} — mochi.crochi");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
  <div class="view-fade">
    <section class="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      
      <!-- Đường dẫn quay lại (Breadcrumb) -->
      <nav class="text-xs text-mutedText mb-6 flex items-center gap-2">
        <a href="${pageContext.request.contextPath}/index.jsp" class="hover:text-charcoal">Trang chủ</a>
        <span>/</span>
        <a href="${pageContext.request.contextPath}/ProductController" class="hover:text-charcoal">Cửa hàng</a>
        <span>/</span>
        <span class="text-charcoal font-medium">${sp.tenSanPham}</span>
      </nav>

      <!-- Khung chi tiết 2 cột -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        <!-- Cột trái (6/12): Hình ảnh sản phẩm -->
        <div class="md:col-span-6 bg-studioBg aspect-square overflow-hidden border border-hairline">
          <img
            src="${pageContext.request.contextPath}/${not empty duongDanAnh ? duongDanAnh : 'images/logo.jpg'}"
            alt="${sp.tenSanPham}"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Cột phải (6/12): Thông tin & Nút mua hàng -->
        <div class="md:col-span-6 space-y-5">
          <c:if test="${not empty sp.loaiHang}">
            <span class="inline-block text-[11px] uppercase tracking-[0.2em] text-salmonDark font-semibold">
              ${sp.loaiHang}
            </span>
          </c:if>

          <h1 class="font-heading text-2xl sm:text-[26px] font-bold text-charcoal leading-snug">
            ${sp.tenSanPham}
          </h1>

          <div class="text-lg sm:text-xl font-bold text-charcoal">
            <fmt:formatNumber value="${sp.gia}" type="number" groupingUsed="true" />đ
          </div>

          <div class="border-t border-b border-hairline py-4 text-[13.5px] text-slateText leading-relaxed">
            <p>${not empty sp.moTa ? sp.moTa : 'Sản phẩm len thủ công tỉ mỉ từ studio mochi.crochi, chất liệu sợi cotton mềm mại an toàn.'}</p>
          </div>

          <!-- Trạng thái kho -->
          <div class="text-xs text-slateText">
            Tình trạng:
            <c:choose>
              <c:when test="${sp.soLuongTon > 0}">
                <span class="text-charcoal font-semibold">Còn hàng (${sp.soLuongTon} sản phẩm)</span>
              </c:when>
              <c:otherwise>
                <span class="text-salmonDark font-semibold">Tạm hết hàng</span>
              </c:otherwise>
            </c:choose>
          </div>

          <!-- Form Thêm vào giỏ hàng -->
          <c:if test="${sp.soLuongTon > 0}">
            <form action="${pageContext.request.contextPath}/CartController" method="post" class="pt-2 space-y-4">
              <input type="hidden" name="action" value="add" />
              <input type="hidden" name="id" value="${sp.sanPhamID}" />

              <div class="flex items-center gap-4">
                <label for="soLuong" class="text-xs font-medium text-charcoal">Số lượng:</label>
                <input
                  type="number"
                  id="soLuong"
                  name="soLuong"
                  value="1"
                  min="1"
                  max="${sp.soLuongTon}"
                  class="w-20 bg-ivorySubtle border border-hairline focus:border-salmonDark focus:outline-none px-3 py-2 text-center text-sm text-charcoal"
                />
              </div>

              <div class="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  class="flex-1 bg-salmon hover:bg-salmonDark text-ivory text-[13px] font-semibold py-3 px-6 rounded-full transition-colors cursor-pointer"
                >
                  Thêm vào giỏ hàng
                </button>
              </div>
            </form>
          </c:if>

          <!-- Cam kết nhỏ của studio -->
          <div class="bg-ivorySubtle border border-hairline p-4 text-xs text-slateText space-y-1.5 mt-6">
            <p>✦ Đóng gói cẩn thận trong hộp giấy thân thiện môi trường.</p>
            <p>✦ Với đơn đặt Chart PDF: Hệ thống gửi link tải ngay sau khi xác nhận.</p>
          </div>
        </div>

      </div>
    </section>
  </div>
</main>

<jsp:include page="common/footer.jsp" />