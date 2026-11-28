// -----------------------------------------------------------------------
// BỘ DỰNG ẢNH STUDIO SVG CHẤT LƯỢNG CAO (NỀN XÁM NHẠT ĐỒNG NHẤT + VÂN MÓC)
// -----------------------------------------------------------------------
// Hàm vẽ 1 bé mèo chibi chuẩn tỉ lệ mochi.crochi (đầu tròn to, mắt hạt cườm nhỏ, râu mảnh, vân mũi móc)
function drawChibiCat({ x, y, scale = 1, fur = '#F5EAD6', patch = null, belly = '#F9F8F5', sleeping = false, scarf = false }) {
  const patchSVG = patch === 'calico'
    ? `<path d="M-24 -26 C-12 -32 -4 -20 -12 -10 C-18 -4 -28 -12 -24 -26 Z" fill="#D9825B" />
       <path d="M10 -24 C22 -28 28 -14 18 -8 C10 -4 4 -16 10 -24 Z" fill="#424043" />`
    : patch === 'tuxedo'
    ? `<path d="M-8 -6 L0 -14 L8 -6 L12 18 L-12 18 Z" fill="#F9F8F5" />`
    : patch === 'lilac-ears'
    ? `<path d="M-23 -20 L-19 -34 L-9 -24 Z" fill="#9E95A8" />
       <path d="M23 -20 L19 -34 L9 -24 Z" fill="#9E95A8" />`
    : '';

  const eyesSVG = sleeping
    ? `<path d="M-13 -9 Q-9.5 -6 -6 -9" fill="none" stroke="#3D3B3A" stroke-width="1.5" stroke-linecap="round" />
       <path d="M6 -9 Q9.5 -6 13 -9" fill="none" stroke="#3D3B3A" stroke-width="1.5" stroke-linecap="round" />`
    : `<circle cx="-9.5" cy="-9.5" r="2.3" fill="#3D3B3A" />
       <circle cx="-10.2" cy="-10.3" r="0.75" fill="#FAF9F6" />
       <circle cx="9.5" cy="-9.5" r="2.3" fill="#3D3B3A" />
       <circle cx="8.8" cy="-10.3" r="0.75" fill="#FAF9F6" />`;

  const scarfSVG = scarf
    ? `<path d="M-18 4 Q0 9 18 4" fill="none" stroke="#F4A29E" stroke-width="4.5" stroke-linecap="round" />
       <path d="M8 5 L11 16" fill="none" stroke="#F4A29E" stroke-width="4" stroke-linecap="round" />`
    : '';

  return `
    <g transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Bóng tiếp xúc mềm dưới đáy -->
      <ellipse cx="0" cy="31" rx="26" ry="6" fill="url(#studio-shadow)" />

      <!-- Đuôi nhỏ cong nhẹ bên phải -->
      <path d="M18 22 Q30 18 28 8" fill="none" stroke="${patch === 'lilac-ears' ? '#9E95A8' : fur}" stroke-width="6.5" stroke-linecap="round" />
      <path d="M18 22 Q30 18 28 8" fill="none" stroke="url(#crochet-stitch-tex)" stroke-width="6.5" stroke-linecap="round" />

      <!-- Thân tròn mochi -->
      <ellipse cx="0" cy="14" rx="22" ry="17" fill="${fur}" />
      <ellipse cx="0" cy="16" rx="12" ry="11" fill="${belly}" opacity="0.85" />
      <ellipse cx="0" cy="14" rx="22" ry="17" fill="url(#crochet-stitch-tex)" />

      <!-- Hai chân trước nhỏ xinh -->
      <ellipse cx="-9" cy="26" rx="5.5" ry="4.2" fill="${fur}" />
      <ellipse cx="9" cy="26" rx="5.5" ry="4.2" fill="${fur}" />

      <!-- Đầu tròn to chibi liền tai bo tròn -->
      <path d="M-24 -12 C-25 -22 -22 -34 -18 -34 C-14 -34 -10 -26 -8 -24 C-3 -25 3 -25 8 -24 C10 -26 14 -34 18 -34 C22 -34 25 -22 24 -12 C27 -4 25 6 0 6 C-25 6 -27 -4 -24 -12 Z" fill="${fur}" />
      ${patchSVG}
      <!-- Phủ vân mũi móc cận cảnh lên đầu -->
      <path d="M-24 -12 C-25 -22 -22 -34 -18 -34 C-14 -34 -10 -26 -8 -24 C-3 -25 3 -25 8 -24 C10 -26 14 -34 18 -34 C22 -34 25 -22 24 -12 C27 -4 25 6 0 6 C-25 6 -27 -4 -24 -12 Z" fill="url(#crochet-stitch-tex)" />

      ${scarfSVG}

      <!-- Mắt hạt cườm đen nhỏ xíu -->
      ${eyesSVG}

      <!-- Mũi hồng thêu chỉ mảnh & miệng chữ w tối giản -->
      <ellipse cx="0" cy="-6.2" rx="1.9" ry="1.2" fill="#E58C87" />
      <path d="M-3.2 -3.8 Q-1.6 -2.2 0 -4.2 Q1.6 -2.2 3.2 -3.8" fill="none" stroke="#3D3B3A" stroke-width="1.15" stroke-linecap="round" />

      <!-- Râu mèo 2 nét mảnh mỗi bên -->
      <path d="M-16 -7.5 L-22 -8.5 M-16 -4.5 L-22 -4" stroke="#3D3B3A" stroke-opacity="0.55" stroke-width="0.9" stroke-linecap="round" />
      <path d="M16 -7.5 L22 -8.5 M16 -4.5 L22 -4" stroke="#3D3B3A" stroke-opacity="0.55" stroke-width="0.9" stroke-linecap="round" />
    </g>
  `;
}

// Dựng khung ảnh vuông Studio 1:1 cho từng sản phẩm (kèm watermark "mochi.crochi")
function getProductStudioSVG(artType) {
  let sceneContent = '';

  switch (artType) {
    case 'box-family':
      // Gia đình 4 bé mèo ngồi chen chúc trong hộp giấy kraft thủ công
      sceneContent = `
        <ellipse cx="150" cy="242" rx="95" ry="14" fill="url(#studio-shadow)" />
        <!-- Mặt sau hộp giấy Kraft -->
        <rect x="66" y="138" width="168" height="96" rx="3" fill="#C9B299" />
        <!-- 2 bé mèo hàng sau thò đầu lên -->
        ${drawChibiCat({ x: 115, y: 138, scale: 1.02, fur: '#F5EAD6' })}
        ${drawChibiCat({ x: 185, y: 138, scale: 1.02, fur: '#424043', patch: 'tuxedo', belly: '#F9F8F5' })}
        <!-- 2 bé mèo hàng trước -->
        ${drawChibiCat({ x: 112, y: 162, scale: 1.06, fur: '#D9825B' })}
        ${drawChibiCat({ x: 186, y: 162, scale: 1.06, fur: '#9E95A8' })}
        <!-- Mặt trước hộp giấy Kraft -->
        <rect x="64" y="168" width="172" height="68" rx="2" fill="#D6C1A9" />
        <path d="M64 168 L52 184 L224 184 L236 168 Z" fill="#DFCCB6" />
        <text x="150" y="212" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10" font-weight="700" letter-spacing="2" fill="#7D6954" opacity="0.75">mochi.crochi</text>
      `;
      break;

    case 'stack-trio':
      // 3 bé mèo xếp chồng lên nhau: Cam đất dưới -> Trắng bông giữa -> Xám tím lilac trên đỉnh
      sceneContent = `
        ${drawChibiCat({ x: 150, y: 204, scale: 1.32, fur: '#D9825B' })}
        ${drawChibiCat({ x: 150, y: 146, scale: 1.12, fur: '#F9F8F5' })}
        ${drawChibiCat({ x: 150, y: 96, scale: 0.92, fur: '#9E95A8' })}
      `;
      break;

    case 'duo-cream-black':
      // Bé mèo kem sữa & mèo đen tuxedo ngồi cạnh nhau
      sceneContent = `
        ${drawChibiCat({ x: 112, y: 176, scale: 1.32, fur: '#F5EAD6' })}
        ${drawChibiCat({ x: 188, y: 178, scale: 1.28, fur: '#424043', patch: 'tuxedo', belly: '#F9F8F5' })}
      `;
      break;

    case 'calico-yarn':
      // Mèo tam thể ngồi cạnh cuộn len kem nhỏ
      sceneContent = `
        ${drawChibiCat({ x: 138, y: 174, scale: 1.42, fur: '#F9F8F5', patch: 'calico' })}
        <!-- Cuộn len kem mini -->
        <g transform="translate(208, 198)">
          <ellipse cx="0" cy="16" rx="20" ry="5" fill="url(#studio-shadow)" />
          <circle cx="0" cy="0" r="17" fill="#F5EAD6" />
          <circle cx="0" cy="0" r="17" fill="url(#crochet-stitch-tex)" />
          <path d="M-12 -6 Q0 -13 12 -6 M-14 3 Q0 10 14 3" fill="none" stroke="#D5C7B2" stroke-width="1.3" stroke-linecap="round" />
        </g>
      `;
      break;

    case 'pocket-trio':
      // Bộ 3 mèo con bỏ túi ngồi hàng ngang thân thiết
      sceneContent = `
        ${drawChibiCat({ x: 86, y: 184, scale: 1.05, fur: '#F9F8F5' })}
        ${drawChibiCat({ x: 150, y: 180, scale: 1.12, fur: '#F5EAD6' })}
        ${drawChibiCat({ x: 214, y: 184, scale: 1.05, fur: '#9E95A8' })}
      `;
      break;

    case 'sleeping-pair':
      // Mèo xám tím lilac & mèo cam đất ngủ say cạnh nhau
      sceneContent = `
        ${drawChibiCat({ x: 114, y: 182, scale: 1.28, fur: '#9E95A8', sleeping: true })}
        ${drawChibiCat({ x: 188, y: 184, scale: 1.24, fur: '#D9825B', sleeping: true })}
      `;
      break;

    case 'scarf-cream':
      // Bé mèo kem sữa đeo khăn cổ hồng cá hồi nhạt
      sceneContent = `
        ${drawChibiCat({ x: 150, y: 174, scale: 1.56, fur: '#F5EAD6', scarf: true })}
      `;
      break;

    case 'ginger-family':
      // Gia đình 4 bé mèo cam đất
      sceneContent = `
        ${drawChibiCat({ x: 120, y: 162, scale: 1.24, fur: '#D9825B' })}
        ${drawChibiCat({ x: 182, y: 165, scale: 1.18, fur: '#E0936F' })}
        ${drawChibiCat({ x: 96, y: 202, scale: 0.88, fur: '#F5EAD6' })}
        ${drawChibiCat({ x: 154, y: 204, scale: 0.86, fur: '#D9825B' })}
      `;
      break;

    case 'black-pillow':
      // Bé mèo đen than bên gối trắng bông
      sceneContent = `
        <g transform="translate(192, 194)">
          <ellipse cx="0" cy="18" rx="26" ry="5" fill="url(#studio-shadow)" />
          <rect x="-24" y="-16" width="48" height="32" rx="10" fill="#F9F8F5" />
          <rect x="-24" y="-16" width="48" height="32" rx="10" fill="url(#crochet-stitch-tex)" />
        </g>
        ${drawChibiCat({ x: 132, y: 174, scale: 1.45, fur: '#424043', belly: '#555356' })}
      `;
      break;

    case 'white-lilac':
      // Mèo trắng bông tai xám tím lilac
      sceneContent = `
        ${drawChibiCat({ x: 150, y: 174, scale: 1.56, fur: '#F9F8F5', patch: 'lilac-ears' })}
      `;
      break;

    case 'mochi-tray':
      // Khay 3 bé mèo bánh mochi
      sceneContent = `
        <ellipse cx="150" cy="222" rx="105" ry="12" fill="url(#studio-shadow)" />
        <rect x="52" y="186" width="196" height="32" rx="4" fill="#DFCCB6" />
        ${drawChibiCat({ x: 92, y: 172, scale: 0.98, fur: '#F9F8F5' })}
        ${drawChibiCat({ x: 150, y: 172, scale: 0.98, fur: '#F5EAD6' })}
        ${drawChibiCat({ x: 208, y: 172, scale: 0.98, fur: '#D9825B' })}
        <rect x="52" y="192" width="196" height="26" rx="3" fill="#D4BFA7" />
      `;
      break;

    case 'lilac-mini':
    default:
      // Mèo xám tím lilac mini
      sceneContent = `
        ${drawChibiCat({ x: 150, y: 176, scale: 1.52, fur: '#9E95A8' })}
      `;
      break;
  }

  return `
    <svg viewBox="0 0 300 300" class="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
      <!-- Phông studio xám nhạt ánh sáng mềm -->
      <rect width="300" height="300" fill="url(#studio-backdrop)" />
      <!-- Đường chân trời bàn chụp studio mờ nhẹ -->
      <line x1="0" y1="226" x2="300" y2="226" stroke="#3D3B3A" stroke-opacity="0.06" stroke-width="1" />
      ${sceneContent}
      <!-- Watermark tinh tế ở góc dưới bên phải -->
      <text x="286" y="287" text-anchor="end" font-family="Nunito, sans-serif" font-size="10.5" font-weight="600" fill="#3D3B3A" opacity="0.38">
        mochi.crochi
      </text>
    </svg>
  `;
}

// Dựng 3 ảnh toàn chiều ngang cho Hero Carousel (gần như không chữ, chỉ có cảnh studio gia đình mèo & watermark nhỏ)
function getHeroStudioSVG(slideIdx) {
  let groupArt = '';
  if (slideIdx === 0) {
    // Slide 1: Gia đình 4 bé mèo trong hộp giấy Kraft đặt giữa studio rộng
    groupArt = `
      <ellipse cx="450" cy="322" rx="185" ry="18" fill="url(#studio-shadow)" />
      <rect x="295" y="180" width="310" height="134" rx="4" fill="#C9B299" />
      ${drawChibiCat({ x: 382, y: 180, scale: 1.48, fur: '#F5EAD6' })}
      ${drawChibiCat({ x: 518, y: 180, scale: 1.48, fur: '#424043', patch: 'tuxedo', belly: '#F9F8F5' })}
      ${drawChibiCat({ x: 378, y: 214, scale: 1.55, fur: '#D9825B' })}
      ${drawChibiCat({ x: 522, y: 214, scale: 1.55, fur: '#9E95A8' })}
      <rect x="292" y="224" width="316" height="90" rx="3" fill="#D6C1A9" />
      <path d="M292 224 L274 246 L626 246 L608 224 Z" fill="#DFCCB6" />
    `;
  } else if (slideIdx === 1) {
    // Slide 2: Hai tháp mèo xếp chồng ngồi cạnh nhau (Gia đình 5 bé mèo đủ các tông màu lông)
    groupArt = `
      ${drawChibiCat({ x: 365, y: 266, scale: 1.72, fur: '#D9825B' })}
      ${drawChibiCat({ x: 365, y: 192, scale: 1.45, fur: '#F9F8F5' })}
      ${drawChibiCat({ x: 365, y: 130, scale: 1.18, fur: '#9E95A8' })}
      ${drawChibiCat({ x: 530, y: 268, scale: 1.68, fur: '#F5EAD6' })}
      ${drawChibiCat({ x: 530, y: 196, scale: 1.38, fur: '#424043', patch: 'tuxedo', belly: '#F9F8F5' })}
    `;
  } else {
    // Slide 3: Bốn bé mèo quây quần bên cuộn len kem & tách trà gốm Nhật
    groupArt = `
      ${drawChibiCat({ x: 280, y: 262, scale: 1.56, fur: '#F9F8F5', patch: 'calico' })}
      ${drawChibiCat({ x: 392, y: 266, scale: 1.48, fur: '#9E95A8' })}
      ${drawChibiCat({ x: 508, y: 266, scale: 1.48, fur: '#F5EAD6', scarf: true })}
      ${drawChibiCat({ x: 620, y: 262, scale: 1.56, fur: '#D9825B' })}
      <!-- Tách trà gốm & cuộn len ở tiền cảnh -->
      <g transform="translate(450, 294)">
        <ellipse cx="0" cy="16" rx="26" ry="5" fill="url(#studio-shadow)" />
        <path d="M-16 -8 H16 L13 10 C12 14 -12 14 -13 10 Z" fill="#F9F8F5" />
        <path d="M15 -4 C22 -4 22 6 14 6" fill="none" stroke="#F9F8F5" stroke-width="2.5" />
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 900 380" class="w-full h-[230px] sm:h-[320px] md:h-[380px] object-cover block" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="900" height="380" fill="url(#studio-backdrop)" />
      <line x1="0" y1="305" x2="900" y2="305" stroke="#3D3B3A" stroke-opacity="0.06" stroke-width="1" />
      ${groupArt}
      <text x="876" y="362" text-anchor="end" font-family="Nunito, sans-serif" font-size="12" font-weight="600" fill="#3D3B3A" opacity="0.4">
        mochi.crochi
      </text>
    </svg>
  `;
}
