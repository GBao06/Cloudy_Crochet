/* Thẻ sản phẩm dạng gallery — dùng ở Trang chủ và Cửa hàng */
function createGalleryCardHTML(item, extraWrapperClass = '') {
  return `
    <article class="group flex flex-col ${extraWrapperClass}">
      <!-- Ảnh vuông tỉ lệ 1:1, KHÔNG viền, KHÔNG đổ bóng -->
      <div
        onclick="openProductModal('${item.id}')"
        class="studio-thumb relative aspect-square w-full bg-studioBg overflow-hidden cursor-pointer"
      >
        ${getProductStudioSVG(item.artType)}

        <!-- Nút thao tác nhẹ nhàng hiện lên ở đáy ảnh khi di chuột -->
        <div class="absolute inset-x-0 bottom-0 p-2.5 flex justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onclick="event.stopPropagation(); addToCart('${item.id}', 'pdf')"
            class="bg-ivory/95 hover:bg-salmon text-charcoal hover:text-ivory text-[11px] font-medium px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            + Thêm Chart PDF
          </button>
        </div>
      </div>

      <!-- Tên và giá căn giữa phía dưới bằng chữ nhỏ thanh thoát màu xám -->
      <div onclick="openProductModal('${item.id}')" class="pt-3 text-center cursor-pointer px-1">
        <h3 class="text-[13px] font-medium text-slateText group-hover:text-charcoal transition-colors leading-snug line-clamp-2">
          ${item.name}
        </h3>
        <p class="text-[12px] text-mutedText mt-1">
          ${formatPrice(item.pdfPrice)}
        </p>
      </div>
    </article>
  `;
}
