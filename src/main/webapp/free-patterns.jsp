<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<% request.setAttribute("activePage", "contact"); %> <%-- Đổi thành 'guides' hoặc 'free-patterns' tùy trang --%>
<jsp:include page="common/header.jsp" />

<main class="flex-1">
   <div class="view-fade">

      <section class="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div class="text-center max-w-xl mx-auto mb-10">
          <span class="text-[11px] uppercase tracking-[0.22em] text-salmonDark font-semibold">Free Crochet Patterns</span>
          <h1 class="font-heading text-xl sm:text-2xl font-bold text-charcoal mt-1.5">
            Quà Tặng Chart Móc Mèo Mini Miễn Phí
          </h1>
          <p class="text-[13px] text-slateText mt-2 leading-relaxed">
            Dành tặng cộng đồng yêu len những bản hướng dẫn cơ bản dễ thực hiện trong 45 phút. Bạn có thể xem trực tiếp từng vòng mũi móc ngay bên dưới.
          </p>
        </div>

        <div id="free-patterns-grid" class="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <!-- Render 3 mẫu miễn phí -->
        </div>
      </section>
    </div>
</main>

<jsp:include page="common/footer.jsp" />