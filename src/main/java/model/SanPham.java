package model;

import java.math.BigDecimal;
import java.sql.Timestamp;

public class SanPham {
	private int sanPhamID;
	private int danhMucID;
	private String tenSanPham;
	private String moTa;
	private BigDecimal gia;
	private int soLuongTon;
	private String loaiHang;
	private boolean trangThai;
	private Timestamp ngayTao;
	
	
	
	public SanPham() {
	}
	public SanPham(int sanPhamID, int danhMucID, String tenSanPham, String moTa, BigDecimal gia, int soLuongTon,
			String loaiHang, boolean trangThai, Timestamp ngayTao) {
		this.sanPhamID = sanPhamID;
		this.danhMucID = danhMucID;
		this.tenSanPham = tenSanPham;
		this.moTa = moTa;
		this.gia = gia;
		this.soLuongTon = soLuongTon;
		this.loaiHang = loaiHang;
		this.trangThai = trangThai;
		this.ngayTao = ngayTao;
	}
	
	@Override
	public String toString() {
		return "SanPham [sanPhamID=" + sanPhamID + ", danhMucID=" + danhMucID + ", tenSanPham=" + tenSanPham + ", moTa="
				+ moTa + ", gia=" + gia + ", soLuongTon=" + soLuongTon + ", loaiHang=" + loaiHang + ", trangThai="
				+ trangThai + ", ngayTao=" + ngayTao + "]";
	}
	public int getSanPhamID() {
		return sanPhamID;
	}
	public void setSanPhamID(int sanPhamID) {
		this.sanPhamID = sanPhamID;
	}
	public int getDanhMucID() {
		return danhMucID;
	}
	public void setDanhMucID(int danhMucID) {
		this.danhMucID = danhMucID;
	}
	public String getTenSanPham() {
		return tenSanPham;
	}
	public void setTenSanPham(String tenSanPham) {
		this.tenSanPham = tenSanPham;
	}
	public String getMoTa() {
		return moTa;
	}
	public void setMoTa(String moTa) {
		this.moTa = moTa;
	}
	public BigDecimal getGia() {
		return gia;
	}
	public void setGia(BigDecimal gia) {
		this.gia = gia;
	}
	public int getSoLuongTon() {
		return soLuongTon;
	}
	public void setSoLuongTon(int soLuongTon) {
		this.soLuongTon = soLuongTon;
	}
	public String getLoaiHang() {
		return loaiHang;
	}
	public void setLoaiHang(String loaiHang) {
		this.loaiHang = loaiHang;
	}
	public boolean isTrangThai() {
		return trangThai;
	}
	public void setTrangThai(boolean trangThai) {
		this.trangThai = trangThai;
	}
	public Timestamp getNgayTao() {
		return ngayTao;
	}
	public void setNgayTao(Timestamp ngayTao) {
		this.ngayTao = ngayTao;
	}
	
}	
