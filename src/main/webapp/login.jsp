<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<%
  request.setAttribute("activePage", "account");
  request.setAttribute("pageTitle", "Đăng nhập — mochi.crochi");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
  <div class="w-full max-w-md view-fade">
    
    <!-- Tiêu đề phía trên -->
    <div class="text-center mb-7">
      <span class="font-logo text-xl font-bold text-charcoal block">mochi.crochi</span>
      <p class="text-xs text-mutedText mt-1">Đăng nhập để theo dõi đơn hàng và lưu thư viện chart PDF của bạn</p>
    </div>

    <!-- Khung Form Đăng Nhập -->
    <section class="bg-ivorySubtle border border-hairline p-6 sm:p-8">
      <h1 class="font-heading text-lg font-bold text-charcoal text-center mb-6">
        Đăng Nhập Tài Khoản
      </h1>

      <!-- Hiển thị thông báo lỗi từ LoginController -->
      <c:if test="${not empty message}">
        <div class="mb-5 px-4 py-3 bg-salmon/15 border border-salmonDark/30 text-salmonDark text-xs font-medium leading-relaxed">
          ${message}
        </div>
      </c:if>

      <form action="${pageContext.request.contextPath}/LoginController" method="post" class="space-y-4 text-[13px]">
        <div>
          <label for="email" class="block text-charcoal font-medium mb-1.5">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="ban@example.com"
            class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
          />
        </div>

        <div>
          <label for="matKhau" class="block text-charcoal font-medium mb-1.5">Mật khẩu *</label>
          <input
            type="password"
            id="matKhau"
            name="matKhau"
            required
            placeholder="••••••••"
            class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-salmon hover:bg-salmonDark text-ivory font-semibold py-2.5 rounded-full transition-colors mt-2 cursor-pointer"
        >
          Đăng nhập
        </button>
      </form>

      <!-- Liên kết chuyển sang Đăng ký -->
      <div class="border-t border-hairline mt-6 pt-5 text-center space-y-2 text-xs text-slateText">
        <p>
          Chưa có tài khoản thành viên?
          <a href="${pageContext.request.contextPath}/RegisterController" class="text-salmonDark font-semibold hover:underline ml-1">
            Đăng ký ngay
          </a>
        </p>
        <p>
          <a href="${pageContext.request.contextPath}/ProductController" class="text-mutedText hover:text-charcoal transition-colors">
            ← Quay lại cửa hàng
          </a>
        </p>
      </div>
    </section>

  </div>
</main>

<jsp:include page="common/footer.jsp" />