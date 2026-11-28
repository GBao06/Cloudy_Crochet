package DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import database.DBConnection;
import model.TaiKhoan;

public class TaiKhoanDAO {

	public static boolean kiemTraEmail(String email) {
		String sql = "SELECT COUNT(*) FROM dbo.TaiKhoan WHERE Email = ?";

		try (Connection conn = DBConnection.getConnection(); PreparedStatement ps = conn.prepareStatement(sql)) {

			ps.setString(1, email);

			try (ResultSet rs = ps.executeQuery()) {
				if (rs.next()) {
					return rs.getInt(1) > 0;
				}
			}

		} catch (SQLException e) {
			throw new RuntimeException("Lỗi kiểm tra email: " + e.getMessage(), e);
		}

		return false;
	}

	public static boolean dangKy(String hoTen, String email, String soDienThoai, String matKhau) {

		if (kiemTraEmail(email)) {
			return false;
		}

		String sql = "INSERT INTO dbo.TaiKhoan " + "(HoTen, Email, MatKhauHash, SoDienThoai, VaiTro, TrangThai) "
				+ "VALUES (?, ?, ?, ?, 'CUSTOMER', 1)";

		String matKhauHash = org.mindrot.jbcrypt.BCrypt.hashpw(matKhau, org.mindrot.jbcrypt.BCrypt.gensalt(12));

		try (Connection conn = DBConnection.getConnection(); PreparedStatement ps = conn.prepareStatement(sql)) {

			ps.setString(1, hoTen);
			ps.setString(2, email);
			ps.setString(3, matKhauHash);
			ps.setString(4, soDienThoai);

			return ps.executeUpdate() > 0;

		} catch (SQLException e) {
			throw new RuntimeException("Lỗi đăng ký tài khoản: " + e.getMessage(), e);
		}
	}

	public static TaiKhoan timTaiKhoanTheoEmail(String email) {
		String sql = "SELECT * FROM dbo.TaiKhoan " + "WHERE Email = ? AND TrangThai = 1";

		try (Connection conn = DBConnection.getConnection(); PreparedStatement ps = conn.prepareStatement(sql)) {

			ps.setString(1, email);

			try (ResultSet rs = ps.executeQuery()) {
				if (rs.next()) {
					TaiKhoan tk = new TaiKhoan();

					tk.setTaiKhoanID(rs.getInt("TaiKhoanID"));
					tk.setHoTen(rs.getString("HoTen"));
					tk.setEmail(rs.getString("Email"));
					tk.setMatKhauHash(rs.getString("MatKhauHash"));
					tk.setSoDienThoai(rs.getString("SoDienThoai"));
					tk.setVaiTro(rs.getString("VaiTro"));
					tk.setTrangThai(rs.getBoolean("TrangThai"));
					tk.setNgayTao(rs.getTimestamp("NgayTao"));

					return tk;
				}
			}

		} catch (SQLException e) {
			throw new RuntimeException("Lỗi tìm tài khoản: " + e.getMessage(), e);
		}

		return null;
	}
}