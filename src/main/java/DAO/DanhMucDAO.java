
package DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import database.DBConnection;
import model.DanhMuc;

public class DanhMucDAO {

    public static List<DanhMuc> getAll() {
        List<DanhMuc> ds = new ArrayList<>();

        String sql = "SELECT DanhMucID, TenDanhMuc, MoTa, TrangThai "
                   + "FROM DanhMuc "
                   + "WHERE TrangThai = 1";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement pt = con.prepareStatement(sql);
             ResultSet rs = pt.executeQuery()) {

            while (rs.next()) {
                DanhMuc dm = new DanhMuc(
                    rs.getInt("DanhMucID"),
                    rs.getString("TenDanhMuc"),
                    rs.getString("MoTa"),
                    rs.getBoolean("TrangThai")
                );

                ds.add(dm);
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return ds;
    }
}
