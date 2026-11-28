
package BO;

import DAO.HinhAnhSanPhamDAO;

public class HinhAnhSanPhamBO {

    public String getAnhChinh(int sanPhamID) {
        return HinhAnhSanPhamDAO.getAnhChinh(sanPhamID);
    }
}
