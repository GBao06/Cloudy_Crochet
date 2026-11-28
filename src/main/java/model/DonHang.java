package model;

import java.math.BigDecimal;
import java.sql.Timestamp;

public class DonHang {
	private int donHangID;
	private int taiKhoanID;
	private String hoTenNguoiNhan;
	private String soDienThoaiNhan;
	private String diaChiNhan;
	private BigDecimal tongTien;
	private String phuongThucThanhToan;
	private String trangThaiThanhToan;
	private String trangThaiDonHang;
	private String ghiChu;
	private Timestamp ngayDat;

	public DonHang() {
	}

	public DonHang(int donHangID, int taiKhoanID, String hoTenNguoiNhan, String soDienThoaiNhan,
			String diaChiNhan, BigDecimal tongTien, String phuongThucThanhToan,
			String trangThaiThanhToan, String trangThaiDonHang, String ghiChu, Timestamp ngayDat) {
		this.donHangID = donHangID;
		this.taiKhoanID = taiKhoanID;
		this.hoTenNguoiNhan = hoTenNguoiNhan;
		this.soDienThoaiNhan = soDienThoaiNhan;
		this.diaChiNhan = diaChiNhan;
		this.tongTien = tongTien;
		this.phuongThucThanhToan = phuongThucThanhToan;
		this.trangThaiThanhToan = trangThaiThanhToan;
		this.trangThaiDonHang = trangThaiDonHang;
		this.ghiChu = ghiChu;
		this.ngayDat = ngayDat;
	}

	public int getDonHangID() {
		return donHangID;
	}

	public void setDonHangID(int donHangID) {
		this.donHangID = donHangID;
	}

	public int getTaiKhoanID() {
		return taiKhoanID;
	}

	public void setTaiKhoanID(int taiKhoanID) {
		this.taiKhoanID = taiKhoanID;
	}

	public String getHoTenNguoiNhan() {
		return hoTenNguoiNhan;
	}

	public void setHoTenNguoiNhan(String hoTenNguoiNhan) {
		this.hoTenNguoiNhan = hoTenNguoiNhan;
	}

	public String getSoDienThoaiNhan() {
		return soDienThoaiNhan;
	}

	public void setSoDienThoaiNhan(String soDienThoaiNhan) {
		this.soDienThoaiNhan = soDienThoaiNhan;
	}

	public String getDiaChiNhan() {
		return diaChiNhan;
	}

	public void setDiaChiNhan(String diaChiNhan) {
		this.diaChiNhan = diaChiNhan;
	}

	public BigDecimal getTongTien() {
		return tongTien;
	}

	public void setTongTien(BigDecimal tongTien) {
		this.tongTien = tongTien;
	}

	public String getPhuongThucThanhToan() {
		return phuongThucThanhToan;
	}

	public void setPhuongThucThanhToan(String phuongThucThanhToan) {
		this.phuongThucThanhToan = phuongThucThanhToan;
	}

	public String getTrangThaiThanhToan() {
		return trangThaiThanhToan;
	}

	public void setTrangThaiThanhToan(String trangThaiThanhToan) {
		this.trangThaiThanhToan = trangThaiThanhToan;
	}

	public String getTrangThaiDonHang() {
		return trangThaiDonHang;
	}

	public void setTrangThaiDonHang(String trangThaiDonHang) {
		this.trangThaiDonHang = trangThaiDonHang;
	}

	// Getter phụ để tương thích nếu JSP gọi ${dh.trangThai}
	public String getTrangThai() {
		return trangThaiDonHang;
	}

	public String getGhiChu() {
		return ghiChu;
	}

	public void setGhiChu(String ghiChu) {
		this.ghiChu = ghiChu;
	}

	public Timestamp getNgayDat() {
		return ngayDat;
	}

	public void setNgayDat(Timestamp ngayDat) {
		this.ngayDat = ngayDat;
	}
}