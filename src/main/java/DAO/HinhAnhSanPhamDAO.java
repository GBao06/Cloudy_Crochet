
package DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import database.DBConnection;

public class HinhAnhSanPhamDAO {

    public static String getAnhChinh(int sanPhamID) {
        String sql = "SELECT TOP 1 DuongDanAnh "
                   + "FROM HinhAnhSanPham "
                   + "WHERE SanPhamID = ? AND LaAnhChinh = 1";

        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(sql);

            ps.setInt(1, sanPhamID);

            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                return rs.getString("DuongDanAnh");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
}
