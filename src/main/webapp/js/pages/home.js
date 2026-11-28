/* Trang chủ: hero carousel, lưới "Các mẫu nổi bật", hàng "Phổ biến nhất" */

let currentHeroIndex = 0;
let heroTimer = null;

function renderHeroCarousel() {
  const track = document.getElementById('hero-track');
  const dots = document.getElementById('hero-dots');

  track.innerHTML = [0, 1, 2].map(idx => `
    <div onclick="navigateTo('shop')" class="w-full shrink-0 cursor-pointer" title="Xem bộ sưu tập tại Cửa hàng">
      ${getHeroStudioSVG(idx)}
    </div>
  `).join('');

  dots.innerHTML = [0, 1, 2].map(idx => `
    <button
      type="button"
      onclick="goToHeroSlide(${idx})"
      aria-label="Ảnh studio ${idx + 1}"
      class="w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
        idx === currentHeroIndex ? 'bg-salmonDark scale-125' : 'bg-hairline hover:bg-mutedText'
      }"
    ></button>
  `).join('');
}

function goToHeroSlide(idx) {
  currentHeroIndex = idx;
  const track = document.getElementById('hero-track');
  track.style.transform = `translateX(-${currentHeroIndex * 100}%)`;

  const dotBtns = document.getElementById('hero-dots').querySelectorAll('button');
  dotBtns.forEach((btn, i) => {
    btn.className = `w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
      i === currentHeroIndex ? 'bg-salmonDark scale-125' : 'bg-hairline hover:bg-mutedText'
    }`;
  });
}

function startHeroAuto() {
  stopHeroAuto();
  heroTimer = setInterval(() => {
    goToHeroSlide((currentHeroIndex + 1) % 3);
  }, 4500);
}

function stopHeroAuto() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function pauseHeroAuto() {
  stopHeroAuto();
}

function resumeHeroAuto() {
  startHeroAuto();
}

function renderHomeSections() {
  // Lưới đúng 2 cột x 3 hàng = 6 sản phẩm nổi bật
  const featuredItems = CATALOG.filter(p => p.featured).slice(0, 6);
  document.getElementById('home-featured-grid').innerHTML = featuredItems
    .map(item => createGalleryCardHTML(item))
    .join('');

  // 1 hàng ngang duy nhất cho Sản Phẩm Phổ Biến Nhất
  const popularItems = CATALOG.filter(p => p.popular);
  document.getElementById('home-popular-row').innerHTML = popularItems
    .map(item => createGalleryCardHTML(item, 'w-[200px] sm:w-[225px] shrink-0'))
    .join('');
}

function scrollPopularHorizontal(delta) {
  const row = document.getElementById('home-popular-row');
  if (row) row.scrollBy({ left: delta, behavior: 'smooth' });
}

renderHeroCarousel();
startHeroAuto();
renderHomeSections();
