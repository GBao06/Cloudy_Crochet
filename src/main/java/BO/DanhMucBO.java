
package BO;

import java.util.List;

import DAO.DanhMucDAO;
import model.DanhMuc;

public class DanhMucBO {

    public List<DanhMuc> getAll() {
        return DanhMucDAO.getAll();
    }
}
