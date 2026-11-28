package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import model.SanPham;

import java.io.IOException;

import BO.HinhAnhSanPhamBO;
import BO.SanPhamBO;

/**
 * Servlet implementation class ProductDetailController
 */
@WebServlet("/ProductDetailController")
public class ProductDetailController extends HttpServlet {
	private static final long serialVersionUID = 1L;

	/**
	 * @see HttpServlet#HttpServlet()
	 */
	public ProductDetailController() {
		super();
		// TODO Auto-generated constructor stub
	}

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse
	 *      response)
	 */
	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {

		request.setCharacterEncoding("UTF-8");

		String id = request.getParameter("id");

		if (id == null || id.trim().isEmpty()) {
			response.sendRedirect(request.getContextPath() + "/ProductController");
			return;
		}

		try {
			int sanPhamID = Integer.parseInt(id);

			SanPhamBO spbo = new SanPhamBO();
			SanPham sp = spbo.getById(sanPhamID);

			if (sp == null) {
				response.sendError(HttpServletResponse.SC_NOT_FOUND, "Khong tim thay san pham");
				return;
			}

			HinhAnhSanPhamBO habo = new HinhAnhSanPhamBO();
			String duongDanAnh = habo.getAnhChinh(sanPhamID);

			request.setAttribute("sp", sp);
			request.setAttribute("duongDanAnh", duongDanAnh);

			request.getRequestDispatcher("/product-detail.jsp").forward(request, response);

		} catch (NumberFormatException e) {
			response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Ma san pham khong hop le");
		}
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
