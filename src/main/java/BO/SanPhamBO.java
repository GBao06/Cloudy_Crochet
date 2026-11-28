package BO;

import java.util.List;

import DAO.SanPhamDAO;
import model.SanPham;

public class SanPhamBO {

	public List<SanPham> getAll() {
		return SanPhamDAO.getAll();
	}

	public List<SanPham> searchByName(String keyword) {
		return SanPhamDAO.searchByName(keyword);
	}

	public List<SanPham> getByDanhMuc(int danhMucID) {
		return SanPhamDAO.getByDanhMuc(danhMucID);
	}

	public List<SanPham> searchByNameAndDanhMuc(String trim, int danhMucID) {
		return SanPhamDAO.searchByNameAndDanhMuc(trim, danhMucID);
	}

	public SanPham getById(int sanPhamID) {
		return SanPhamDAO.getById(sanPhamID);
	}

}