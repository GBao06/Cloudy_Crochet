package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import model.CartItem;
import model.SanPham;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import BO.SanPhamBO;

/**
 * Servlet implementation class CartController
 */
@WebServlet("/CartController")
public class CartController extends HttpServlet {
	private static final long serialVersionUID = 1L;

	/**
	 * @see HttpServlet#HttpServlet()
	 */
	public CartController() {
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
		
		HttpSession session = request.getSession(false);

		if (session == null || session.getAttribute("taiKhoanID") == null) {
		    response.sendRedirect(
		        request.getContextPath() + "/LoginController");
		    return;
		}
		String action = request.getParameter("action");

		if ("add".equals(action)) {
			themVaoGio(request, response);
		} else if ("remove".equals(action)) {
			xoaKhoiGio(request, response);
		}else if ("view".equals(action)) {
		    request.getRequestDispatcher("/cart.jsp")
		           .forward(request, response);
		} else {
		    response.sendRedirect(
		        request.getContextPath() + "/CartController?action=view"
		    );
		}

	}

	@SuppressWarnings("unchecked")
	private void themVaoGio(HttpServletRequest request, HttpServletResponse response) throws IOException {

		HttpSession session = request.getSession();

		try {
			int sanPhamID = Integer.parseInt(request.getParameter("id"));

			SanPhamBO spbo = new SanPhamBO();
			SanPham sp = spbo.getById(sanPhamID);

			if (sp == null || sp.getSoLuongTon() <= 0) {
				session.setAttribute("cartMessage", "Sản phẩm không tồn tại hoặc đã hết hàng.");
				response.sendRedirect(request.getContextPath() + "/ProductController");
				return;
			}

			List<CartItem> gioHang = (List<CartItem>) session.getAttribute("gioHang");

			if (gioHang == null) {
				gioHang = new ArrayList<>();
			}

			CartItem itemTimThay = null;

			for (CartItem item : gioHang) {
				if (item.getSanPham().getSanPhamID() == sanPhamID) {
					itemTimThay = item;
					break;
				}
			}

			if (itemTimThay != null) {
				if (itemTimThay.getSoLuong() < sp.getSoLuongTon()) {
					itemTimThay.setSoLuong(itemTimThay.getSoLuong() + 1);
					session.setAttribute("cartMessage", "Đã tăng số lượng sản phẩm.");
				} else {
					session.setAttribute("cartMessage", "Số lượng vượt quá hàng tồn kho.");
				}
			} else {
				gioHang.add(new CartItem(sp, 1));
				session.setAttribute("cartMessage", "Đã thêm sản phẩm vào giỏ hàng.");
			}

			session.setAttribute("gioHang", gioHang);

			response.sendRedirect(request.getContextPath() + "/CartController?action=view");

		} catch (NumberFormatException e) {
			response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Mã sản phẩm không hợp lệ.");
		}
	}

	@SuppressWarnings("unchecked")
	private void xoaKhoiGio(HttpServletRequest request, HttpServletResponse response) throws IOException {

		HttpSession session = request.getSession(false);

		if (session != null) {
			List<CartItem> gioHang = (List<CartItem>) session.getAttribute("gioHang");

			String id = request.getParameter("id");

			if (gioHang != null && id != null) {
				try {
					int sanPhamID = Integer.parseInt(id);

					gioHang.removeIf(item -> item.getSanPham().getSanPhamID() == sanPhamID);

					session.setAttribute("gioHang", gioHang);
					session.setAttribute("cartMessage", "Đã xóa sản phẩm khỏi giỏ hàng.");

				} catch (NumberFormatException e) {
					response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Mã sản phẩm không hợp lệ.");
					return;
				}
			}
		}

		response.sendRedirect(request.getContextPath() + "/CartController?action=view");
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
