<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>

  <!-- FOOTER -->
  <footer id="footer-about" class="bg-ivorySubtle border-t border-hairline mt-auto">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">

        <!-- Cột 1: Câu chuyện thương hiệu -->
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

        <!-- Cột 2: Liên kết nhanh -->
        <div class="md:col-span-3 space-y-2.5">
          <h3 class="font-heading text-xs font-bold uppercase tracking-wider text-charcoal">Điều Hướng</h3>
          <ul class="space-y-2 text-[13px] text-slateText">
            <li><a href="${pageContext.request.contextPath}/HomeController" class="hover:text-salmonDark transition-colors">Trang chủ</a></li>
            <li><a href="${pageContext.request.contextPath}/ProductController" class="hover:text-salmonDark transition-colors">Cửa hàng</a></li>
            <li><a href="${pageContext.request.contextPath}/free-patterns.jsp" class="hover:text-salmonDark transition-colors">Mẫu miễn phí</a></li>
            <li><a href="${pageContext.request.contextPath}/guides.jsp" class="hover:text-salmonDark transition-colors">Hướng dẫn đan móc</a></li>
            <li><a href="${pageContext.request.contextPath}/contact.jsp" class="hover:text-salmonDark transition-colors">Liên hệ đặt riêng</a></li>
          </ul>
        </div>

        <!-- Cột 3: Thông tin Studio -->
        <div class="md:col-span-4 space-y-2.5">
          <h3 class="font-heading text-xs font-bold uppercase tracking-wider text-charcoal">Studio &amp; Kết Nối</h3>
          <ul class="space-y-1.5 text-[13px] text-slateText">
            <li>Studio: Tầng 2, 48 Đường Hoa Trà, Phú Nhuận, TP. HCM</li>
            <li>Email: hello@mochicrochi.studio</li>
            <li>Giờ làm việc: 09:30 – 19:30 (Thứ 2 – Thứ 7)</li>
          </ul>
          <div class="pt-2 flex items-center gap-4 text-xs font-medium text-charcoal">
            <a href="#" class="hover:text-salmonDark underline underline-offset-4 decoration-hairline hover:decoration-salmonDark transition-colors">Instagram</a>
            <a href="#" class="hover:text-salmonDark underline underline-offset-4 decoration-hairline hover:decoration-salmonDark transition-colors">Pinterest</a>
            <a href="#" class="hover:text-salmonDark underline underline-offset-4 decoration-hairline hover:decoration-salmonDark transition-colors">Ravelry</a>
          </div>
        </div>

      </div>

      <div class="border-t border-hairline mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-mutedText">
        <p>© 2026 mochi.crochi - CROCHET -. All patterns &amp; designs are for personal use.</p>
        <p>Handcrafted with calm &amp; yarn.</p>
      </div>
    </div>
  </footer>

  <!-- MODAL TÌM KIẾM (Gửi thẳng form GET tới ProductController?keyword=...) -->
  <div id="search-modal" class="fixed inset-0 z-50 hidden items-start justify-center pt-16 sm:pt-24 p-4 bg-charcoal/40 backdrop-blur-[2px]">
    <div class="bg-ivory w-full max-w-lg border border-hairline p-5 sm:p-6">
      <form action="${pageContext.request.contextPath}/ProductController" method="get" class="flex items-center justify-between border-b border-hairline pb-3">
        <div class="flex items-center gap-2.5 flex-1">
          <svg class="w-4 h-4 text-mutedText shrink-0" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path stroke-linecap="round" d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="text"
            name="keyword"
            id="search-input"
            value="${keyword}"
            placeholder="Nhập tên sản phẩm rồi nhấn Enter..."
            class="w-full bg-transparent text-sm text-charcoal placeholder:text-mutedText focus:outline-none"
          />
        </div>
        <button
          type="button"
          onclick="document.getElementById('search-modal').classList.add('hidden'); document.getElementById('search-modal').classList.remove('flex');"
          class="text-xs text-mutedText hover:text-charcoal ml-3 cursor-pointer"
        >Đóng</button>
      </form>
    </div>
  </div>

</body>
</html>