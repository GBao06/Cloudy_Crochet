package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import model.CartItem;

import java.io.IOException;
import java.util.List;

import BO.DonHangBO;

@WebServlet("/CheckoutController")
public class CheckoutController extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public CheckoutController() {
		super();
	}

	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {
		response.sendRedirect(request.getContextPath() + "/CartController?action=view");
	}

	@Override
	@SuppressWarnings("unchecked")
	protected void doPost(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {

		request.setCharacterEncoding("UTF-8");
		HttpSession session = request.getSession(false);

		if (session == null || session.getAttribute("taiKhoanID") == null) {
			response.sendRedirect(request.getContextPath() + "/LoginController");
			return;
		}

		int taiKhoanID = (Integer) session.getAttribute("taiKhoanID");
		List<CartItem> gioHang = (List<CartItem>) session.getAttribute("gioHang");

		String hoTen = request.getParameter("hoTen");
		String soDienThoai = request.getParameter("soDienThoai");
		String diaChi = request.getParameter("diaChi");
		String ghiChu = request.getParameter("ghiChu");
		String phuongThucTT = request.getParameter("phuongThucTT");

		try {
			DonHangBO dhbo = new DonHangBO();
			int donHangID = dhbo.datHang(taiKhoanID, hoTen, soDienThoai, diaChi, ghiChu, phuongThucTT, gioHang);

			session.removeAttribute("gioHang");
			session.setAttribute("orderMessage", "Đặt hàng thành công! Mã đơn hàng của bạn là #DH-" + donHangID);

			response.sendRedirect(request.getContextPath() + "/OrdersController");

		} catch (IllegalArgumentException e) {
			session.setAttribute("cartMessage", e.getMessage());
			response.sendRedirect(request.getContextPath() + "/CartController?action=view");
		} catch (RuntimeException e) {
			log("Lỗi khi đặt hàng", e);
			session.setAttribute("cartMessage", "Có lỗi xảy ra khi xử lý đơn hàng. Vui lòng thử lại.");
			response.sendRedirect(request.getContextPath() + "/CartController?action=view");
		}
	}
}