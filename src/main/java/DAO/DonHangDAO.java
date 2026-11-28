package DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import database.DBConnection;
import model.CartItem;
import model.DonHang;

public class DonHangDAO {

	public static int taoDonHang(DonHang dh, List<CartItem> gioHang) {
		String sqlDonHang = "INSERT INTO DonHang "
				+ "(TaiKhoanID, HoTenNguoiNhan, SoDienThoaiNhan, DiaChiNhan, TongTien, "
				+ "PhuongThucThanhToan, TrangThaiThanhToan, TrangThaiDonHang, GhiChu) "
				+ "VALUES (?, ?, ?, ?, ?, ?, 'UNPAID', 'PENDING', ?)";

		String sqlChiTiet = "INSERT INTO ChiTietDonHang "
				+ "(DonHangID, SanPhamID, TenSanPham, DonGia, SoLuong, ThanhTien) "
				+ "VALUES (?, ?, ?, ?, ?, ?)";

		String sqlTruTonKho = "UPDATE SanPham "
				+ "SET SoLuongTon = CASE WHEN SoLuongTon >= ? THEN SoLuongTon - ? ELSE 0 END "
				+ "WHERE SanPhamID = ?";

		Connection con = null;
		try {
			con = DBConnection.getConnection();
			con.setAutoCommit(false);

			int donHangID = -1;

			// 1. Thêm bản ghi vào DonHang
			try (PreparedStatement ptDH = con.prepareStatement(sqlDonHang, Statement.RETURN_GENERATED_KEYS)) {
				ptDH.setInt(1, dh.getTaiKhoanID());
				ptDH.setString(2, dh.getHoTenNguoiNhan());
				ptDH.setString(3, dh.getSoDienThoaiNhan());
				ptDH.setString(4, dh.getDiaChiNhan());
				ptDH.setBigDecimal(5, dh.getTongTien());
				ptDH.setString(6, dh.getPhuongThucThanhToan());
				ptDH.setString(7, dh.getGhiChu());

				ptDH.executeUpdate();

				try (ResultSet rs = ptDH.getGeneratedKeys()) {
					if (rs.next()) {
						donHangID = rs.getInt(1);
					}
				}
			}

			if (donHangID == -1) {
				con.rollback();
				throw new SQLException("Không lấy được mã DonHangID sau khi tạo.");
			}

			// 2. Thêm từng sản phẩm vào ChiTietDonHang & cập nhật tồn kho
			try (PreparedStatement ptCT = con.prepareStatement(sqlChiTiet);
					PreparedStatement ptTon = con.prepareStatement(sqlTruTonKho)) {

				for (CartItem item : gioHang) {
					ptCT.setInt(1, donHangID);
					ptCT.setInt(2, item.getSanPham().getSanPhamID());
					ptCT.setString(3, item.getSanPham().getTenSanPham());
					ptCT.setBigDecimal(4, item.getSanPham().getGia());
					ptCT.setInt(5, item.getSoLuong());
					ptCT.setBigDecimal(6, item.getThanhTien());
					ptCT.addBatch();

					ptTon.setInt(1, item.getSoLuong());
					ptTon.setInt(2, item.getSoLuong());
					ptTon.setInt(3, item.getSanPham().getSanPhamID());
					ptTon.addBatch();
				}

				ptCT.executeBatch();
				ptTon.executeBatch();
			}

			con.commit();
			return donHangID;

		} catch (SQLException e) {
			if (con != null) {
				try {
					con.rollback();
				} catch (SQLException ex) {
					ex.printStackTrace();
				}
			}
			throw new RuntimeException("Lỗi tạo đơn hàng: " + e.getMessage(), e);
		} finally {
			if (con != null) {
				try {
					con.setAutoCommit(true);
					con.close();
				} catch (SQLException e) {
					e.printStackTrace();
				}
			}
		}
	}

	public static List<DonHang> getByTaiKhoan(int taiKhoanID, String status) {
		List<DonHang> ds = new ArrayList<>();
		boolean locTrangThai = (status != null && !status.trim().isEmpty() && !"ALL".equalsIgnoreCase(status));

		String sql = "SELECT DonHangID, TaiKhoanID, HoTenNguoiNhan, SoDienThoaiNhan, DiaChiNhan, "
				+ "TongTien, PhuongThucThanhToan, TrangThaiThanhToan, TrangThaiDonHang, GhiChu, NgayDat "
				+ "FROM DonHang WHERE TaiKhoanID = ? "
				+ (locTrangThai ? "AND TrangThaiDonHang = ? " : "")
				+ "ORDER BY NgayDat DESC";

		try (Connection con = DBConnection.getConnection();
				PreparedStatement pt = con.prepareStatement(sql)) {

			pt.setInt(1, taiKhoanID);
			if (locTrangThai) {
				pt.setString(2, status.toUpperCase());
			}

			try (ResultSet rs = pt.executeQuery()) {
				while (rs.next()) {
					DonHang dh = new DonHang(
							rs.getInt("DonHangID"),
							rs.getInt("TaiKhoanID"),
							rs.getString("HoTenNguoiNhan"),
							rs.getString("SoDienThoaiNhan"),
							rs.getString("DiaChiNhan"),
							rs.getBigDecimal("TongTien"),
							rs.getString("PhuongThucThanhToan"),
							rs.getString("TrangThaiThanhToan"),
							rs.getString("TrangThaiDonHang"),
							rs.getString("GhiChu"),
							rs.getTimestamp("NgayDat"));
					ds.add(dh);
				}
			}
		} catch (SQLException e) {
			throw new RuntimeException("Lỗi truy vấn danh sách đơn hàng: " + e.getMessage(), e);
		}

		return ds;
	}
}