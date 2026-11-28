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

import BO.HinhAnhSanPhamBO;
import BO.SanPhamBO;

/**
 * Servlet điều khiển Trang chủ (index.jsp)
 */
@WebServlet(urlPatterns = {"", "/HomeController"})
public class HomeController extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public HomeController() {
		super();
	}

	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {

		request.setCharacterEncoding("UTF-8");

		// 1. Lấy danh sách toàn bộ sản phẩm từ BO
		SanPhamBO spbo = new SanPhamBO();
		List<SanPham> dsSanPham = spbo.getAll();

		// 2. Lấy ảnh chính tương ứng cho từng sản phẩm
		HinhAnhSanPhamBO habo = new HinhAnhSanPhamBO();
		Map<Integer, String> dsAnh = new HashMap<>();

		if (dsSanPham != null) {
			for (SanPham sp : dsSanPham) {
				String duongDanAnh = habo.getAnhChinh(sp.getSanPhamID());
				dsAnh.put(sp.getSanPhamID(), duongDanAnh);
			}
		}

		// 3. Gửi dữ liệu sang trang chủ index.jsp
		request.setAttribute("dsSanPham", dsSanPham);
		request.setAttribute("dsAnh", dsAnh);

		request.getRequestDispatcher("/index.jsp").forward(request, response);
	}

	@Override
	protected void doPost(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {
		doGet(request, response);
	}
}