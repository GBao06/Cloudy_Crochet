<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/fmt" prefix="fmt" %>
<%@ page import="java.util.List, java.math.BigDecimal, model.CartItem" %>

<%
  // Tính tổng tiền và dọn dẹp thông báo tạm trong session
  List<CartItem> gioHang = (List<CartItem>) session.getAttribute("gioHang");
  BigDecimal tongTien = BigDecimal.ZERO;
  if (gioHang != null) {
    for (CartItem item : gioHang) {
      if (item.getThanhTien() != null) {
        tongTien = tongTien.add(item.getThanhTien());
      }
    }
  }
  request.setAttribute("tongTien", tongTien);

  String cartMessage = (String) session.getAttribute("cartMessage");
  if (cartMessage != null) {
    request.setAttribute("cartMessage", cartMessage);
    session.removeAttribute("cartMessage");
  }

  request.setAttribute("activePage", "cart");
  request.setAttribute("pageTitle", "Giỏ hàng & Đặt hàng — mochi.crochi");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
  <div class="view-fade">
    <section class="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-16">
      
      <!-- Tiêu đề trang -->
      <div class="mb-8">
        <h1 class="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-wide">
          Giỏ Hàng &amp; Thanh Toán
        </h1>
        <p class="text-xs sm:text-[13px] text-mutedText mt-1">
          Kiểm tra lại các mẫu len và điền thông tin nhận hàng của bạn
        </p>
      </div>

      <!-- Thông báo thao tác giỏ hàng -->
      <c:if test="${not empty cartMessage}">
        <div class="mb-6 px-4 py-3 bg-salmon/15 border border-salmonDark/30 text-salmonDark text-xs font-medium">
          ${cartMessage}
        </div>
      </c:if>

      <c:choose>
        <%-- TRƯỜNG HỢP 1: GIỎ HÀNG TRỐNG --%>
        <c:when test="${empty sessionScope.gioHang}">
          <div class="bg-ivorySubtle border border-hairline py-16 px-6 text-center space-y-4">
            <div class="w-12 h-12 mx-auto rounded-full bg-ivory border border-hairline flex items-center justify-center text-salmonDark">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 8h11l.9 11.5H5.6L6.5 8z" />
                <path stroke-linecap="round" d="M9.5 8V6a2.5 2.5 0 015 0v2" />
              </svg>
            </div>
            <h2 class="font-heading text-base font-bold text-charcoal">Giỏ hàng của bạn đang trống</h2>
            <p class="text-xs text-slateText max-w-md mx-auto leading-relaxed">
              Ghé qua cửa hàng để chọn cho mình những bản hướng dẫn móc len PDF hoặc các bé mèo len thủ công xinh xắn nhé.
            </p>
            <div class="pt-2">
              <a
                href="${pageContext.request.contextPath}/ProductController"
                class="inline-block bg-salmon hover:bg-salmonDark text-ivory text-xs font-semibold px-7 py-2.5 rounded-full transition-colors"
              >
                Tiếp tục mua sắm
              </a>
            </div>
          </div>
        </c:when>

        <%-- TRƯỜNG HỢP 2: CÓ SẢN PHẨM TRONG GIỎ --%>
        <c:otherwise>
          <form action="${pageContext.request.contextPath}/CheckoutController" method="post">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <!-- CỘT TRÁI (7/12): Danh sách sản phẩm + Form thông tin giao hàng -->
              <div class="lg:col-span-7 space-y-8">
                
                <!-- 1. Danh sách sản phẩm -->
                <div class="bg-ivorySubtle border border-hairline p-5 sm:p-6">
                  <h2 class="font-heading text-sm font-bold uppercase tracking-wider text-charcoal pb-3 border-b border-hairline">
                    Sản phẩm đã chọn (${sessionScope.gioHang.size()})
                  </h2>

                  <div class="divide-y divide-hairline">
                    <c:forEach var="item" items="${sessionScope.gioHang}">
                      <div class="py-4 flex items-center justify-between gap-4">
                        <div class="flex items-center gap-3.5 min-w-0">
                          <!-- Icon đại diện sản phẩm -->
                          <a
                            href="${pageContext.request.contextPath}/ProductDetailController?id=${item.sanPham.sanPhamID}"
                            class="w-14 h-14 bg-studioBg border border-hairline shrink-0 flex items-center justify-center text-salmonDark"
                          >
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M5 10c4 2 10 2 14 0M5 14c4 2 10 2 14 0" />
                            </svg>
                          </a>

                          <div class="min-w-0">
                            <a
                              href="${pageContext.request.contextPath}/ProductDetailController?id=${item.sanPham.sanPhamID}"
                              class="font-heading text-sm font-bold text-charcoal hover:text-salmonDark transition-colors block truncate"
                            >
                              ${item.sanPham.tenSanPham}
                            </a>
                            <p class="text-xs text-mutedText mt-0.5">
                              Đơn giá: <fmt:formatNumber value="${item.sanPham.gia}" type="number" groupingUsed="true" />đ
                              <span class="mx-1.5">•</span>
                              SL: <strong class="text-charcoal">${item.soLuong}</strong>
                            </p>
                          </div>
                        </div>

                        <div class="flex items-center gap-4 shrink-0">
                          <span class="text-sm font-bold text-charcoal">
                            <fmt:formatNumber value="${item.thanhTien}" type="number" groupingUsed="true" />đ
                          </span>

                          <!-- Nút xóa gọi CartController?action=remove&id=... -->
                          <a
                            href="${pageContext.request.contextPath}/CartController?action=remove&id=${item.sanPham.sanPhamID}"
                            title="Xóa khỏi giỏ"
                            class="text-mutedText hover:text-salmonDark transition-colors p-1"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </c:forEach>
                  </div>

                  <div class="pt-3 border-t border-hairline">
                    <a href="${pageContext.request.contextPath}/ProductController" class="text-xs font-medium text-salmonDark hover:underline">
                      ← Tiếp tục chọn thêm mẫu khác
                    </a>
                  </div>
                </div>

                <!-- 2. Thông tin nhận hàng -->
                <div class="bg-ivorySubtle border border-hairline p-5 sm:p-6 space-y-4 text-[13px]">
                  <h2 class="font-heading text-sm font-bold uppercase tracking-wider text-charcoal pb-3 border-b border-hairline">
                    Thông tin nhận hàng
                  </h2>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label for="hoTen" class="block text-charcoal font-medium mb-1.5">Họ và tên *</label>
                      <input
                        type="text"
                        id="hoTen"
                        name="hoTen"
                        value="${sessionScope.hoTen}"
                        required
                        placeholder="Nguyễn Thảo Vy"
                        class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2 text-charcoal"
                      />
                    </div>

                    <div>
                      <label for="soDienThoai" class="block text-charcoal font-medium mb-1.5">Số điện thoại *</label>
                      <input
                        type="tel"
                        id="soDienThoai"
                        name="soDienThoai"
                        required
                        placeholder="09xx xxx xxx"
                        class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2 text-charcoal"
                      />
                    </div>
                  </div>

                  <div>
                    <label for="diaChi" class="block text-charcoal font-medium mb-1.5">Địa chỉ giao hàng (hoặc Email nhận file PDF) *</label>
                    <input
                      type="text"
                      id="diaChi"
                      name="diaChi"
                      required
                      placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành..."
                      class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2 text-charcoal"
                    />
                  </div>

                  <div>
                    <label for="ghiChu" class="block text-charcoal font-medium mb-1.5">Ghi chú cho studio (tùy chọn)</label>
                    <textarea
                      id="ghiChu"
                      name="ghiChu"
                      rows="2"
                      placeholder="Ví dụ: Gói quà giúp mình, giao giờ hành chính..."
                      class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2 text-charcoal"
                    ></textarea>
                  </div>

                  <div class="pt-2">
                    <span class="block text-charcoal font-medium mb-2">Phương thức thanh toán</span>
                    <div class="space-y-2">
                      <label class="flex items-center gap-2.5 p-3 bg-ivory border border-hairline cursor-pointer">
                        <input type="radio" name="phuongThucTT" value="COD" checked class="accent-salmonDark" />
                        <span>Thanh toán khi nhận hàng (COD)</span>
                      </label>
                      <label class="flex items-center gap-2.5 p-3 bg-ivory border border-hairline cursor-pointer">
                        <input type="radio" name="phuongThucTT" value="BANK" class="accent-salmonDark" />
                        <span>Chuyển khoản ngân hàng</span>
                      </label>
                    </div>
                  </div>
                </div>

              </div>

              <!-- CỘT PHẢI (5/12): Tóm tắt đơn hàng -->
              <aside class="lg:col-span-5 bg-ivorySubtle border border-hairline p-5 sm:p-6 space-y-4 sticky top-24">
                <h2 class="font-heading text-sm font-bold uppercase tracking-wider text-charcoal pb-3 border-b border-hairline">
                  Tóm tắt đơn hàng
                </h2>

                <div class="space-y-2 text-[13px]">
                  <div class="flex justify-between text-slateText">
                    <span>Tạm tính (${sessionScope.gioHang.size()} sản phẩm)</span>
                    <span class="font-medium text-charcoal">
                      <fmt:formatNumber value="${tongTien}" type="number" groupingUsed="true" />đ
                    </span>
                  </div>
                  <div class="flex justify-between text-slateText">
                    <span>Phí vận chuyển</span>
                    <span class="text-salmonDark font-medium">Miễn phí</span>
                  </div>
                </div>

                <div class="border-t border-hairline pt-3 flex justify-between items-baseline">
                  <span class="text-sm font-bold text-charcoal">Tổng cộng</span>
                  <span class="text-xl font-bold text-salmonDark">
                    <fmt:formatNumber value="${tongTien}" type="number" groupingUsed="true" />đ
                  </span>
                </div>

                <button
                  type="submit"
                  class="w-full bg-salmon hover:bg-salmonDark text-ivory text-[13px] font-semibold py-3 rounded-full transition-colors cursor-pointer"
                >
                  Xác nhận đặt hàng
                </button>

                <p class="text-[11px] text-mutedText text-center leading-relaxed">
                  ✦ Đơn từ 299.000đ tự động được tặng kèm Chart PDF Mèo Mini từ mochi.crochi.
                </p>
              </aside>

            </div>
          </form>
        </c:otherwise>
      </c:choose>

    </section>
  </div>
</main>

<jsp:include page="common/footer.jsp" />