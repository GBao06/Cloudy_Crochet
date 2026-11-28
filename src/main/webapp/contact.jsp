<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<% request.setAttribute("activePage", "contact"); %> <%-- Đổi thành 'guides' hoặc 'free-patterns' tùy trang --%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
     <div class="view-fade">

      <section class="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div class="text-center mb-8">
          <span class="text-[11px] uppercase tracking-[0.22em] text-salmonDark font-semibold">Custom Order &amp; Inquiry</span>
          <h1 class="font-heading text-xl sm:text-2xl font-bold text-charcoal mt-1.5">
            Liên Hệ Với mochi.crochi
          </h1>
          <p class="text-[13px] text-slateText mt-2">
            Bạn muốn đặt đan một bé mèo theo màu lông thú cưng của mình hoặc cần hỗ trợ đọc chart PDF? Hãy nhắn cho tụi mình nhé.
          </p>
        </div>

        <form onsubmit="handleContactSubmit(event)" class="bg-ivorySubtle p-6 sm:p-8 space-y-4 text-[13px]">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-charcoal font-medium mb-1">Tên của bạn *</label>
              <input type="text" id="contact-name" required placeholder="VD: Minh Anh" class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal" />
            </div>
            <div>
              <label class="block text-charcoal font-medium mb-1">Email phản hồi *</label>
              <input type="email" id="contact-email" required placeholder="ban@example.com" class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal" />
            </div>
          </div>

          <div>
            <label class="block text-charcoal font-medium mb-1">Chủ đề quan tâm</label>
            <select id="contact-topic" class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal">
              <option>Đặt đan thú bông mèo theo màu lông riêng</option>
              <option>Hỏi đáp kỹ thuật về Chart PDF</option>
              <option>Đặt hộp quà tặng sinh nhật kèm thiệp</option>
            </select>
          </div>

          <div>
            <label class="block text-charcoal font-medium mb-1">Lời nhắn của bạn *</label>
            <textarea id="contact-msg" rows="4" required placeholder="Mô tả màu lông bé mèo bạn yêu thích (kem, cam đất, đen tuxedo, xám tím lilac...)" class="w-full bg-ivory border border-hairline focus:border-salmonDark focus:outline-none px-3.5 py-2.5 text-charcoal"></textarea>
          </div>

          <div class="pt-1 text-center">
            <button type="submit" class="bg-salmon hover:bg-salmonDark text-ivory font-semibold px-8 py-2.5 rounded-full transition-colors cursor-pointer">
              Gửi lời nhắn tới studio
            </button>
          </div>
        </form>
      </section>
    </div>
</main>

<jsp:include page="common/footer.jsp" />