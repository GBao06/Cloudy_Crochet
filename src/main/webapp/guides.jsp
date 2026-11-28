<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<% request.setAttribute("activePage", "contact"); %> <%-- Đổi thành 'guides' hoặc 'free-patterns' tùy trang --%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
 <div class="view-fade">

      <section class="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16 space-y-10">
        <div class="text-center">
          <span class="text-[11px] uppercase tracking-[0.22em] text-salmonDark font-semibold">Studio Notes</span>
          <h1 class="font-heading text-xl sm:text-2xl font-bold text-charcoal mt-1.5">
            Cẩm Nang Móc Thú Bông Mochi
          </h1>
          <p class="text-[13px] text-slateText mt-2">
            Những ghi chú nhỏ từ xưởng mochi.crochi giúp mũi móc của bạn tròn đều và sắc nét
          </p>
        </div>

        <!-- Bảng ký hiệu mũi móc cơ bản -->
        <div class="bg-ivorySubtle p-6 sm:p-8">
          <h2 class="font-heading text-base font-bold text-charcoal mb-4">1. Bảng Ký Hiệu Mũi Móc (US Terms)</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
            <div class="flex justify-between py-2 border-b border-hairline">
              <span class="font-semibold text-charcoal">MR (Magic Ring)</span>
              <span class="text-slateText">Vòng tròn ma thuật</span>
            </div>
            <div class="flex justify-between py-2 border-b border-hairline">
              <span class="font-semibold text-charcoal">sc (Single Crochet)</span>
              <span class="text-slateText">Mũi móc đơn (mũi X)</span>
            </div>
            <div class="flex justify-between py-2 border-b border-hairline">
              <span class="font-semibold text-charcoal">inc (Increase)</span>
              <span class="text-slateText">Tăng mũi (2 mũi đơn chung chân)</span>
            </div>
            <div class="flex justify-between py-2 border-b border-hairline">
              <span class="font-semibold text-charcoal">dec (Invisible Decrease)</span>
              <span class="text-slateText">Giảm mũi tàng hình (mũi A)</span>
            </div>
            <div class="flex justify-between py-2 border-b border-hairline">
              <span class="font-semibold text-charcoal">ch (Chain)</span>
              <span class="text-slateText">Mũi bính</span>
            </div>
            <div class="flex justify-between py-2 border-b border-hairline">
              <span class="font-semibold text-charcoal">sl st (Slip Stitch)</span>
              <span class="text-slateText">Mũi dời / mũi trượt</span>
            </div>
          </div>
        </div>

        <!-- 3 mẹo tạo dáng mèo tròn mochi -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 text-[13px]">
          <div class="border-t border-hairline pt-4">
            <span class="text-salmonDark font-semibold text-xs">01 / Kim &amp; Sợi</span>
            <h3 class="font-heading font-bold text-charcoal mt-1 mb-1.5">Chọn kim nhỏ hơn cỡ sợi</h3>
            <p class="text-slateText leading-relaxed">
              Sử dụng kim móc 2.2mm – 2.5mm với sợi cotton 4 ply giúp các mũi chữ V khít chặt, không bị lộ bông gòn bên trong.
            </p>
          </div>
          <div class="border-t border-hairline pt-4">
            <span class="text-salmonDark font-semibold text-xs">02 / Mũi Chữ X</span>
            <h3 class="font-heading font-bold text-charcoal mt-1 mb-1.5">Kỹ thuật Yarn Under</h3>
            <p class="text-slateText leading-relaxed">
              Lấy len từ dưới kim (Yarn Under) tạo nên bề mặt mũi chữ X vuông vắn, đặc trưng của các bé mèo amigurumi Nhật Bản.
            </p>
          </div>
          <div class="border-t border-hairline pt-4">
            <span class="text-salmonDark font-semibold text-xs">03 / Thêu Biểu Cảm</span>
            <h3 class="font-heading font-bold text-charcoal mt-1 mb-1.5">Đặt mắt thấp &amp; gần mũi</h3>
            <p class="text-slateText leading-relaxed">
              Đặt đôi mắt hạt cườm 5mm ở hàng 11–12 và thêu mũi hồng ngay giữa hai mắt để gương mặt mèo toát lên nét ngây thơ.
            </p>
          </div>
        </div>
      </section>
    </div>
</main>

<jsp:include page="common/footer.jsp" />