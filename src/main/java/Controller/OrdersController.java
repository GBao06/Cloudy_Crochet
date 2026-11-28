package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import model.DonHang;

import java.io.IOException;
import java.util.List;

import BO.DonHangBO;

@WebServlet("/OrdersController")
public class OrdersController extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public OrdersController() {
		super();
	}

	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {

		HttpSession session = request.getSession(false);
		if (session == null || session.getAttribute("taiKhoanID") == null) {
			response.sendRedirect(request.getContextPath() + "/LoginController");
			return;
		}

		int taiKhoanID = (Integer) session.getAttribute("taiKhoanID");
		String status = request.getParameter("status");

		DonHangBO dhbo = new DonHangBO();
		List<DonHang> dsDonHang = dhbo.getByTaiKhoan(taiKhoanID, status);
		request.setAttribute("dsDonHang", dsDonHang);

		String orderMessage = (String) session.getAttribute("orderMessage");
		if (orderMessage != null) {
			request.setAttribute("orderMessage", orderMessage);
			session.removeAttribute("orderMessage");
		}

		request.getRequestDispatcher("/order.jsp").forward(request, response);
	}

	@Override
	protected void doPost(HttpServletRequest request, HttpServletResponse response)
			throws ServletException, IOException {
		doGet(request, response);
	}
}