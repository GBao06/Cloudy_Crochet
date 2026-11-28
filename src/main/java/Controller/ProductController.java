package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import model.SanPham;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import BO.SanPhamBO;
import BO.DanhMucBO;
import BO.HinhAnhSanPhamBO;
import model.DanhMuc;
/**
 * Servlet implementation class ProductController
 */
@WebServlet("/ProductController")
public class ProductController extends HttpServlet {
	private static final long serialVersionUID = 1L;

	/**
	 * @see HttpServlet#HttpServlet()
	 */
	public ProductController() {
		super();
		// TODO Auto-generated constructor stub
	}

	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {

		request.setCharacterEncoding("UTF-8");

		String keyword = request.getParameter("keyword");
		String maDanhMuc = request.getParameter("danhMucID");

		SanPhamBO spbo = new SanPhamBO();
		List<SanPham> ds;

		if (maDanhMuc != null && !maDanhMuc.trim().isEmpty()) {
		    int danhMucID = Integer.parseInt(maDanhMuc);

		    if (keyword != null && !keyword.trim().isEmpty()) {
		        ds = spbo.searchByNameAndDanhMuc(
		            keyword.trim(), danhMucID
		        );
		    } else {
		        ds = spbo.getByDanhMuc(danhMucID);
		    }
		} else if (keyword != null && !keyword.trim().isEmpty()) {
		    ds = spbo.searchByName(keyword.trim());
		} else {
		    ds = spbo.getAll();
		}

		request.setAttribute("dsSanPham", ds);
		
		// Lấy ảnh chính của từng sản phẩm
		HinhAnhSanPhamBO habo = new HinhAnhSanPhamBO();

		Map<Integer, String> dsAnh = new HashMap<>();

		for (SanPham sp : ds) {
		    String duongDanAnh = habo.getAnhChinh(sp.getSanPhamID());
		    dsAnh.put(sp.getSanPhamID(), duongDanAnh);
		}

		request.setAttribute("dsAnh", dsAnh);
		
		request.setAttribute("keyword", keyword);
		request.setAttribute("danhMucID", maDanhMuc);
		
		DanhMucBO dmbo = new DanhMucBO();
		List<DanhMuc> dsDanhMuc = dmbo.getAll();

		request.setAttribute("dsDanhMuc", dsDanhMuc);
		request.getRequestDispatcher("/products.jsp").forward(request, response);
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse
	 *      response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
