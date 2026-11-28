<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/fmt" prefix="fmt" %>

<%
  String currentStatus = request.getParameter("status");
  if (currentStatus == null || currentStatus.isEmpty()) {
    currentStatus = "ALL";
  }
  request.setAttribute("currentStatus", currentStatus);
  request.setAttribute("activePage", "orders");
  request.setAttribute("pageTitle", "Đơn hàng của tôi — mochi.crochi");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
  <div class="view-fade">
    <section class="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-16">
      
      <!-- Tiêu đề trang -->
      <div class="mb-7">
        <h1 class="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-wide">
          Đơn Hàng Của Tôi
        </h1>
        <p class="text-xs sm:text-[13px] text-mutedText mt-1">
          Theo dõi trạng thái và lịch sử các đơn hàng bạn đã đặt tại mochi.crochi
        </p>
      </div>

      <!-- Tabs lọc trạng thái dạng chữ phân cách bằng dấu "|" đồng bộ với trang Cửa hàng -->
      <div class="border-b border-hairline pb-3.5 mb-8">
        <div class="flex flex-wrap items-center gap-y-2 text-[13px]">
          <a href="${pageContext.request.contextPath}/OrdersController" class="pr-3 transition-colors ${currentStatus == 'ALL' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Tất cả</a>
          <span class="text-hairline">|</span>
          <a href="${pageContext.request.contextPath}/OrdersController?status=PENDING" class="px-3 transition-colors ${currentStatus == 'PENDING' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Chờ xác nhận</a>
          <span class="text-hairline">|</span>
          <a href="${pageContext.request.contextPath}/OrdersController?status=SHIPPING" class="px-3 transition-colors ${currentStatus == 'SHIPPING' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Đang giao</a>
          <span class="text-hairline">|</span>
          <a href="${pageContext.request.contextPath}/OrdersController?status=DELIVERED" class="px-3 transition-colors ${currentStatus == 'DELIVERED' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Đã giao</a>
          <span class="text-hairline">|</span>
          <a href="${pageContext.request.contextPath}/OrdersController?status=CANCELLED" class="pl-3 transition-colors ${currentStatus == 'CANCELLED' ? 'text-salmonDark font-semibold' : 'text-slateText hover:text-charcoal'}">Đã hủy</a>
        </div>
      </div>

      <!-- Danh sách đơn hàng -->
      <c:choose>
        <c:when test="${empty dsDonHang}">
          <div class="bg-ivorySubtle border border-hairline py-16 px-6 text-center space-y-4">
            <h2 class="font-heading text-base font-bold text-charcoal">Chưa có đơn hàng nào</h2>
            <p class="text-xs text-slateText max-w-md mx-auto">
              Bạn chưa có đơn hàng nào trong mục này. Hãy khám phá bộ sưu tập len thủ công của chúng mình nhé!
            </p>
            <div class="pt-2">
              <a
                href="${pageContext.request.contextPath}/ProductController"
                class="inline-block bg-salmon hover:bg-salmonDark text-ivory text-xs font-semibold px-7 py-2.5 rounded-full transition-colors"
              >
                Khám phá Cửa hàng
              </a>
            </div>
          </div>
        </c:when>

        <c:otherwise>
          <div class="space-y-4">
            <c:forEach var="dh" items="${dsDonHang}">
              <article class="bg-ivorySubtle border border-hairline p-5 sm:p-6">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                  <div>
                    <span class="font-heading text-sm font-bold text-charcoal">Đơn hàng #${dh.donHangID}</span>
                    <span class="text-xs text-mutedText ml-2">${dh.ngayDat}</span>
                  </div>
                  <span class="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-salmon/15 text-salmonDark">
                    ${dh.trangThai}
                  </span>
                </div>

                <div class="pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div class="text-xs text-slateText">
                    Tổng thanh toán:
                    <strong class="text-base font-bold text-charcoal ml-1">
                      <fmt:formatNumber value="${dh.tongTien}" type="number" groupingUsed="true" />đ
                    </strong>
                  </div>
                  <a
                    href="${pageContext.request.contextPath}/ProductController"
                    class="border border-hairline hover:border-salmonDark bg-ivory text-charcoal text-xs font-medium px-4 py-2 rounded-full transition-colors"
                  >
                    Tiếp tục mua sắm
                  </a>
                </div>
              </article>
            </c:forEach>
          </div>
        </c:otherwise>
      </c:choose>

    </section>
  </div>
</main>

<jsp:include page="common/footer.jsp" />