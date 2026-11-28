package model;

import java.sql.Timestamp;

public class TaiKhoan {
    private int taiKhoanID;
    private String hoTen;
    private String email;
    private String matKhauHash;
    private String soDienThoai;
    private String vaiTro;
    private boolean trangThai;
    private Timestamp ngayTao;
    
    
    
	public TaiKhoan(int taiKhoanID, String hoTen, String email, String matKhauHash, String soDienThoai, String vaiTro,
			boolean trangThai, Timestamp ngayTao) {
		this.taiKhoanID = taiKhoanID;
		this.hoTen = hoTen;
		this.email = email;
		this.matKhauHash = matKhauHash;
		this.soDienThoai = soDienThoai;
		this.vaiTro = vaiTro;
		this.trangThai = trangThai;
		this.ngayTao = ngayTao;
	}
	public TaiKhoan() {
		// TODO Auto-generated constructor stub
	}
	public int getTaiKhoanID() {
		return taiKhoanID;
	}
	public void setTaiKhoanID(int taiKhoanID) {
		this.taiKhoanID = taiKhoanID;
	}
	public String getHoTen() {
		return hoTen;
	}
	public void setHoTen(String hoTen) {
		this.hoTen = hoTen;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getMatKhauHash() {
		return matKhauHash;
	}
	public void setMatKhauHash(String matKhauHash) {
		this.matKhauHash = matKhauHash;
	}
	public String getSoDienThoai() {
		return soDienThoai;
	}
	public void setSoDienThoai(String soDienThoai) {
		this.soDienThoai = soDienThoai;
	}
	public String getVaiTro() {
		return vaiTro;
	}
	public void setVaiTro(String vaiTro) {
		this.vaiTro = vaiTro;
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
