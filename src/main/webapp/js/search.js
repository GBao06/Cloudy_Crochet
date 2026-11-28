/* Tìm kiếm mẫu móc */
function openSearchModal() {
  const modal = document.getElementById('search-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  const input = document.getElementById('search-input');
  input.value = '';
  handleSearchInput('');
  setTimeout(() => input.focus(), 50);
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handleSearchInput(query) {
  const q = query.trim().toLowerCase();
  const results = CATALOG.filter(p =>
    !q ||
    p.name.toLowerCase().includes(q) ||
    p.yarn.toLowerCase().includes(q) ||
    p.difficulty.toLowerCase().includes(q)
  );

  const list = document.getElementById('search-results-list');
  if (results.length === 0) {
    list.innerHTML = `<p class="py-8 text-center text-xs text-mutedText">Không tìm thấy mẫu mèo phù hợp với "${query}".</p>`;
    return;
  }

  list.innerHTML = results.map(p => `
    <div
      onclick="closeSearchModal(); openProductModal('${p.id}');"
      class="py-2.5 flex items-center justify-between gap-3 hover:bg-ivorySubtle px-2 transition-colors cursor-pointer"
    >
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-11 h-11 bg-studioBg shrink-0 overflow-hidden">
          ${getProductStudioSVG(p.artType)}
        </div>
        <div class="min-w-0">
          <p class="text-xs font-medium text-charcoal truncate">${p.name}</p>
          <p class="text-[11px] text-mutedText">${p.difficulty} • ${formatPrice(p.pdfPrice)}</p>
        </div>
      </div>
      <span class="text-[11px] text-salmonDark shrink-0">Xem →</span>
    </div>
  `).join('');
}
