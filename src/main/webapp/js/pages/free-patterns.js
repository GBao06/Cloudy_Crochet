/* Mẫu miễn phí: danh sách + modal xem công thức từng vòng */

function renderFreePatterns() {
  const grid = document.getElementById('free-patterns-grid');
  grid.innerHTML = FREE_PATTERNS.map(fp => `
    <article class="group flex flex-col">
      <div onclick="openFreePatternModal('${fp.id}')" class="studio-thumb aspect-square bg-studioBg overflow-hidden cursor-pointer">
        ${getProductStudioSVG(fp.artType)}
      </div>
      <div class="pt-3 text-center space-y-1.5">
        <h3 class="text-[13px] font-medium text-charcoal">${fp.name}</h3>
        <p class="text-[11.5px] text-mutedText">Kim ${fp.hook} • Thời gian ${fp.time}</p>
        <div class="pt-1">
          <button
            type="button"
            onclick="openFreePatternModal('${fp.id}')"
            class="text-xs font-semibold text-salmonDark hover:underline underline-offset-4 cursor-pointer"
          >
            Xem hướng dẫn miễn phí →
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

function openFreePatternModal(fpId) {
  const fp = FREE_PATTERNS.find(f => f.id === fpId);
  if (!fp) return;

  const body = document.getElementById('free-pattern-modal-body');
  body.innerHTML = `
    <div class="space-y-4 text-[13px]">
      <div>
        <span class="text-[11px] uppercase tracking-[0.2em] text-salmonDark font-semibold">Free Mini Pattern</span>
        <h3 class="font-heading text-lg font-bold text-charcoal mt-0.5">${fp.name}</h3>
        <p class="text-xs text-mutedText">Kim móc ${fp.hook} • Sợi cotton sữa 4 ply • ${fp.time}</p>
      </div>

      <div class="bg-ivorySubtle p-4 space-y-2 text-xs text-slateText leading-relaxed">
        ${fp.rounds.map(r => `<p class="border-b border-hairline pb-1.5 last:border-none last:pb-0">${r}</p>`).join('')}
      </div>

      <div class="text-center pt-1">
        <button
          type="button"
          onclick="showToast('✦ Đã lưu bản ghi chú ${fp.name}!'); closeFreePatternModal();"
          class="bg-salmon hover:bg-salmonDark text-ivory text-xs font-semibold px-6 py-2 rounded-full transition-colors cursor-pointer"
        >
          Lưu công thức vào máy
        </button>
      </div>
    </div>
  `;

  const modal = document.getElementById('free-pattern-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeFreePatternModal() {
  const modal = document.getElementById('free-pattern-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

renderFreePatterns();
