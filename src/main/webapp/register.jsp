<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<%
  request.setAttribute("activePage", "account");
  request.setAttribute("pageTitle", "Đăng ký tài khoản — mochi.crochi");
%>
<jsp:include page="common/header.jsp" />

<main class="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
  <div class="w-full max-w-lg view-fade">
    
    <!-- Tiêu đề phía trên -->
    <div class="text-center mb-7">
      <span class="font-logo text-xl font-bold text-charcoal block">mochi.crochi</span>
      <p class="text-xs text-mutedText mt-1">Tạo tài khoản mới để lưu trữ các bản hướng dẫn móc len yêu thích</p>
    </div>

    <!-- Khung Form Đăng Ký -->
    <section class="bg-ivorySubtle border border-hairline p-6 sm:p-8">
      <h1 class="font-heading text-lg font-bold text-charcoal text-center mb-6">
        Đăng Ký Thành Viên
      </h1>

      <!-- Hiển thị thông báo lỗi hoặc thành công từ RegisterController -->
      <c:if test="${not empty message}">
        <div class="mb-5 px-4 py-3 bg-salmon/15 border border-salmonDark/30 text-salmonDark text-xs font-medium leading-relaxed">
          ${message}
          <c:if test="${message.contains('thành công')}">
            <a href="${pageContext.request.contextPath}/LoginController" class="underline font-bold ml-1">Đăng nhập ngay →</a>
          </c:if>
        </div>
      </c:if>

      <form action="${pageContext.request.contextPath}/RegisterController" method="post" class="space-y-4 text-[13px]">
        <div>
          <label for="hoTen" class="block text-charcoal font-medium mb-1.5">Họ và tên *</label>
          <input
            type="text"
            id="hoTen"
            name="hoTen"
            required
            placeholder="Nguyễn Thảo Vy"
            class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="email" class="block text-charcoal font-medium mb-1.5">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="thaovy@gmail.com"
              class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
            />
          </div>

          <div>
            <label for="soDienThoai" class="block text-charcoal font-medium mb-1.5">Số điện thoại</label>
            <input
              type="tel"
              id="soDienThoai"
              name="soDienThoai"
              placeholder="09xx xxx xxx"
              class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="matKhau" class="block text-charcoal font-medium mb-1.5">Mật khẩu *</label>
            <input
              type="password"
              id="matKhau"
              name="matKhau"
              required
              minlength="8"
              placeholder="Tối thiểu 8 ký tự"
              class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
            />
          </div>

          <div>
            <label for="xacNhanMatKhau" class="block text-charcoal font-medium mb-1.5">Nhập lại mật khẩu *</label>
            <input
              type="password"
              id="xacNhanMatKhau"
              name="xacNhanMatKhau"
              required
              minlength="8"
              placeholder="Nhập lại mật khẩu"
              class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal placeholder:text-mutedText"
            />
          </div>
        </div>

        <button
          type="submit"
          class="w-full bg-salmon hover:bg-salmonDark text-ivory font-semibold py-2.5 rounded-full transition-colors mt-2 cursor-pointer"
        >
          Tạo tài khoản
        </button>
      </form>

      <!-- Liên kết chuyển sang Đăng nhập -->
      <div class="border-t border-hairline mt-6 pt-5 text-center space-y-2 text-xs text-slateText">
        <p>
          Đã có tài khoản?
          <a href="${pageContext.request.contextPath}/LoginController" class="text-salmonDark font-semibold hover:underline ml-1">
            Đăng nhập ngay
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