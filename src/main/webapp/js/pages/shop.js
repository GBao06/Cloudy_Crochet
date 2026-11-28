/* Cửa hàng: tab lọc theo độ khó + lưới 4 cột */

let activeShopTab = 'All Products';

const SHOP_TABS = ['All Products', 'Beginner', 'Easy', 'Intermediate', 'Bestseller'];

function renderShopTabs() {
  const container = document.getElementById('shop-filter-tabs');
  container.innerHTML = SHOP_TABS.map((tab, index) => {
    const isActive = tab === activeShopTab;
    const separator = index < SHOP_TABS.length - 1
      ? `<span class="text-hairline mx-2.5 sm:mx-4 select-none">|</span>`
      : '';

    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        onclick="selectShopTab('${tab}')"
        class="transition-colors cursor-pointer ${
          isActive
            ? 'text-salmonDark font-semibold'
            : 'text-slateText hover:text-charcoal font-normal'
        }"
      >
        ${tab}
      </button>
      ${separator}
    `;
  }).join('');
}

function selectShopTab(tab) {
  activeShopTab = tab;
  renderShopTabs();
  renderShopGrid();
}

function renderShopGrid() {
  const grid = document.getElementById('shop-products-grid');
  let filtered = CATALOG;

  if (activeShopTab === 'Bestseller') {
    filtered = CATALOG.filter(p => p.bestseller);
  } else if (activeShopTab !== 'All Products') {
    filtered = CATALOG.filter(p => p.difficulty === activeShopTab);
  }

  grid.innerHTML = filtered
    .map(item => createGalleryCardHTML(item))
    .join('');
}

renderShopTabs();
renderShopGrid();
