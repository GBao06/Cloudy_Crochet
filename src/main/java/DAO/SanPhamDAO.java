package DAO;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

import database.DBConnection;
import model.SanPham;

public class SanPhamDAO {
	public static List<SanPham> getAll() {
		List<SanPham> ds = new ArrayList<>();

		String sql = "SELECT SanPhamID,DanhMucID ,TenSanPham,MoTa,Gia,SoLuongTon,LoaiHang,TrangThai,NgayTao\r\n"
				+ "FROM SanPham";
		try (Connection con = DBConnection.getConnection();
				PreparedStatement pt = con.prepareStatement(sql);
				ResultSet rs = pt.executeQuery();) {

			while (rs.next()) {
				int spId = rs.getInt(1);
				int dmId = rs.getInt(2);
				String tenSp = rs.getString(3);
				String mota = rs.getString(4);
				BigDecimal gia = rs.getBigDecimal(5);
				int slton = rs.getInt(6);
				String loaiHang = rs.getString(7);
				boolean tt = rs.getBoolean(8);
				Timestamp ngaytao = rs.getTimestamp(9);
				SanPham sp = new SanPham(spId, dmId, tenSp, mota, gia, slton, loaiHang, tt, ngaytao);
				ds.add(sp);
			}
		} catch (SQLException e) {
			throw new RuntimeException("Loi truy van SanPham: " + e.getMessage(), e);
		}

		return ds;
	}

	public static List<SanPham> searchByName(String keyword) {
		List<SanPham> ds = new ArrayList<>();

		String sql = "SELECT SanPhamID, DanhMucID, TenSanPham, MoTa, "
				+ "Gia, SoLuongTon, LoaiHang, TrangThai, NgayTao " + "FROM SanPham " + "WHERE TenSanPham LIKE ?";

		try (Connection con = DBConnection.getConnection(); PreparedStatement pt = con.prepareStatement(sql)) {

			pt.setString(1, "%" + keyword + "%");

			try (ResultSet rs = pt.executeQuery()) {
				while (rs.next()) {
					SanPham sp = new SanPham(rs.getInt("SanPhamID"), rs.getInt("DanhMucID"), rs.getString("TenSanPham"),
							rs.getString("MoTa"), rs.getBigDecimal("Gia"), rs.getInt("SoLuongTon"),
							rs.getString("LoaiHang"), rs.getBoolean("TrangThai"), rs.getTimestamp("NgayTao"));

					ds.add(sp);
				}
			}

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return ds;
	}

	public static List<SanPham> getByDanhMuc(int danhMucID) {
		List<SanPham> ds = new ArrayList<>();

		String sql = "SELECT SanPhamID, DanhMucID, TenSanPham, MoTa, "
				+ "Gia, SoLuongTon, LoaiHang, TrangThai, NgayTao " + "FROM SanPham WHERE DanhMucID = ?";

		try (Connection con = DBConnection.getConnection(); PreparedStatement pt = con.prepareStatement(sql)) {

			pt.setInt(1, danhMucID);

			try (ResultSet rs = pt.executeQuery()) {
				while (rs.next()) {
					SanPham sp = new SanPham(rs.getInt("SanPhamID"), rs.getInt("DanhMucID"), rs.getString("TenSanPham"),
							rs.getString("MoTa"), rs.getBigDecimal("Gia"), rs.getInt("SoLuongTon"),
							rs.getString("LoaiHang"), rs.getBoolean("TrangThai"), rs.getTimestamp("NgayTao"));

					ds.add(sp);
				}
			}

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return ds;
	}

	public static List<SanPham> searchByNameAndDanhMuc(String keyword, int danhMucID) {

		List<SanPham> ds = new ArrayList<>();

		String sql = "SELECT SanPhamID, DanhMucID, TenSanPham, MoTa, "
				+ "Gia, SoLuongTon, LoaiHang, TrangThai, NgayTao " + "FROM SanPham "
				+ "WHERE TenSanPham LIKE ? AND DanhMucID = ?";

		try (Connection con = DBConnection.getConnection(); PreparedStatement pt = con.prepareStatement(sql)) {

			pt.setString(1, "%" + keyword + "%");
			pt.setInt(2, danhMucID);

			try (ResultSet rs = pt.executeQuery()) {
				while (rs.next()) {
					SanPham sp = new SanPham(rs.getInt("SanPhamID"), rs.getInt("DanhMucID"), rs.getString("TenSanPham"),
							rs.getString("MoTa"), rs.getBigDecimal("Gia"), rs.getInt("SoLuongTon"),
							rs.getString("LoaiHang"), rs.getBoolean("TrangThai"), rs.getTimestamp("NgayTao"));

					ds.add(sp);
				}
			}

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return ds;
	}

	public static SanPham getById(int sanPhamID) {

		String sql = "SELECT SanPhamID, DanhMucID, TenSanPham, MoTa, "
				+ "Gia, SoLuongTon, LoaiHang, TrangThai, NgayTao " + "FROM SanPham " + "WHERE SanPhamID = ?";

		try (Connection con = DBConnection.getConnection(); PreparedStatement pt = con.prepareStatement(sql)) {

			pt.setInt(1, sanPhamID);

			try (ResultSet rs = pt.executeQuery()) {
				if (rs.next()) {
					return new SanPham(rs.getInt("SanPhamID"), rs.getInt("DanhMucID"), rs.getString("TenSanPham"),
							rs.getString("MoTa"), rs.getBigDecimal("Gia"), rs.getInt("SoLuongTon"),
							rs.getString("LoaiHang"), rs.getBoolean("TrangThai"), rs.getTimestamp("NgayTao"));
				}
			}

		} catch (SQLException e) {
			throw new RuntimeException("Loi truy van chi tiet san pham: " + e.getMessage(), e);
		}

		return null;
	}

}