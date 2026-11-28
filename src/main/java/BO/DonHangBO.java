package BO;

import java.math.BigDecimal;
import java.util.List;

import DAO.DonHangDAO;
import model.CartItem;
import model.DonHang;

public class DonHangBO {

	public int datHang(int taiKhoanID, String hoTen, String soDienThoai, String diaChi,
			String ghiChu, String phuongThucTT, List<CartItem> gioHang) {

		if (gioHang == null || gioHang.isEmpty()) {
			throw new IllegalArgumentException("Giỏ hàng đang trống.");
		}

		if (hoTen == null || hoTen.trim().isEmpty()
				|| soDienThoai == null || soDienThoai.trim().isEmpty()
				|| diaChi == null || diaChi.trim().isEmpty()) {
			throw new IllegalArgumentException("Vui lòng nhập đầy đủ thông tin nhận hàng.");
		}

		if (phuongThucTT == null || phuongThucTT.trim().isEmpty()) {
			phuongThucTT = "COD";
		}

		BigDecimal tongTien = BigDecimal.ZERO;
		for (CartItem item : gioHang) {
			if (item.getThanhTien() != null) {
				tongTien = tongTien.add(item.getThanhTien());
			}
		}

		DonHang dh = new DonHang();
		dh.setTaiKhoanID(taiKhoanID);
		dh.setHoTenNguoiNhan(hoTen.trim());
		dh.setSoDienThoaiNhan(soDienThoai.trim());
		dh.setDiaChiNhan(diaChi.trim());
		dh.setTongTien(tongTien);
		dh.setPhuongThucThanhToan(phuongThucTT);
		dh.setGhiChu(ghiChu == null ? "" : ghiChu.trim());

		return DonHangDAO.taoDonHang(dh, gioHang);
	}

	public List<DonHang> getByTaiKhoan(int taiKhoanID, String status) {
		return DonHangDAO.getByTaiKhoan(taiKhoanID, status);
	}
}