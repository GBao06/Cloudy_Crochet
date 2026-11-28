/* Modal chi tiết sản phẩm (chọn Chart PDF hoặc Thú bông thành phẩm) */
let selectedModalVariant = 'pdf';

function openProductModal(productId) {
  const item = CATALOG.find(p => p.id === productId);
  if (!item) return;

  selectedModalVariant = 'pdf';
  const modal = document.getElementById('product-modal');
  const body = document.getElementById('product-modal-body');

  body.innerHTML = `
    <div class="sm:col-span-6 aspect-square bg-studioBg overflow-hidden">
      ${getProductStudioSVG(item.artType)}
    </div>

    <div class="sm:col-span-6 space-y-4 text-[13px]">
      <div>
        <span class="text-[11px] uppercase tracking-[0.18em] text-salmonDark font-semibold">
          ${item.difficulty} ${item.bestseller ? '• Bestseller' : ''}
        </span>
        <h3 class="font-heading text-lg font-bold text-charcoal mt-1 leading-snug">
          ${item.name}
        </h3>
        <p id="modal-variant-price" class="text-base font-semibold text-charcoal mt-1.5">
          ${formatPrice(item.pdfPrice)}
        </p>
      </div>

      <p class="text-slateText leading-relaxed text-xs">
        ${item.desc}
      </p>

      <!-- Chọn phiên bản: Chart PDF hoặc Thú Bông Thành Phẩm -->
      <div class="space-y-2 pt-1">
        <span class="block text-xs font-medium text-charcoal">Chọn phiên bản:</span>
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            id="var-btn-pdf"
            onclick="switchModalVariant('${item.id}', 'pdf')"
            class="border border-salmonDark bg-salmon/10 text-charcoal py-2 px-3 text-left transition-colors cursor-pointer"
          >
            <span class="block text-xs font-semibold">Chart PDF Hướng Dẫn</span>
            <span class="block text-[11px] text-mutedText mt-0.5">${formatPrice(item.pdfPrice)} • Tải ngay</span>
          </button>
          <button
            type="button"
            id="var-btn-plush"
            onclick="switchModalVariant('${item.id}', 'plush')"
            class="border border-hairline bg-ivory text-slateText py-2 px-3 text-left transition-colors cursor-pointer"
          >
            <span class="block text-xs font-semibold">Thú Bông Thành Phẩm</span>
            <span class="block text-[11px] text-mutedText mt-0.5">${formatPrice(item.plushPrice)} • Đan tay</span>
          </button>
        </div>
      </div>

      <!-- Thông số kỹ thuật studio -->
      <div class="border-t border-hairline pt-3 space-y-1 text-[11.5px] text-slateText">
        <p><strong class="text-charcoal font-medium">Kim móc khuyên dùng:</strong> ${item.hookSize}</p>
        <p><strong class="text-charcoal font-medium">Chất liệu sợi:</strong> ${item.yarn}</p>
        <p><strong class="text-charcoal font-medium">Tài liệu:</strong> ${item.pages}</p>
      </div>

      <button
        type="button"
        onclick="addToCart('${item.id}', selectedModalVariant); closeProductModal();"
        class="w-full bg-salmon hover:bg-salmonDark text-ivory font-semibold py-2.5 rounded-full transition-colors cursor-pointer"
      >
        Thêm vào giỏ hàng
      </button>
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function switchModalVariant(productId, variant) {
  const item = CATALOG.find(p => p.id === productId);
  if (!item) return;
  selectedModalVariant = variant;

  const pdfBtn = document.getElementById('var-btn-pdf');
  const plushBtn = document.getElementById('var-btn-plush');
  const priceEl = document.getElementById('modal-variant-price');

  if (variant === 'pdf') {
    pdfBtn.className = 'border border-salmonDark bg-salmon/10 text-charcoal py-2 px-3 text-left transition-colors cursor-pointer';
    plushBtn.className = 'border border-hairline bg-ivory text-slateText py-2 px-3 text-left transition-colors cursor-pointer';
    priceEl.textContent = formatPrice(item.pdfPrice);
  } else {
    plushBtn.className = 'border border-salmonDark bg-salmon/10 text-charcoal py-2 px-3 text-left transition-colors cursor-pointer';
    pdfBtn.className = 'border border-hairline bg-ivory text-slateText py-2 px-3 text-left transition-colors cursor-pointer';
    priceEl.textContent = formatPrice(item.plushPrice);
  }
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}
