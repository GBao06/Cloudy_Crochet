/* Cấu hình Tailwind CDN (màu thương hiệu + font) — nạp ngay sau script Tailwind */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ivory: '#FAF9F6',        // Nền trắng ngà chủ đạo
        ivorySubtle: '#F3F2EE',  // Bề mặt phụ / Footer
        studioBg: '#EAE9E5',     // Phông nền studio ảnh sản phẩm
        hairline: '#E6E4DF',     // Đường kẻ mảnh phân tách
        salmon: '#F4A29E',       // Màu nhấn DUY NHẤT (Hồng cá hồi / san hô nhạt)
        salmonDark: '#E58C87',   // Sắc đậm khi active / hover
        charcoal: '#3D3B3A',     // Chữ tiêu đề & logo (không dùng đen tuyệt đối)
        slateText: '#6E6B69',    // Chữ tên sản phẩm & mô tả
        mutedText: '#9B9794',    // Chữ giá & chú thích phụ
      },
      fontFamily: {
        round: ['Nunito', 'Plus Jakarta Sans', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Nunito', 'sans-serif'],
      },
    },
  },
};
