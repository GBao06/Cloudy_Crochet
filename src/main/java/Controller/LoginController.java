package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import model.TaiKhoan;

import java.io.IOException;

import DAO.TaiKhoanDAO;

/**
 * Servlet implementation class LoginController
 */
@WebServlet("/LoginController")
public class LoginController extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public LoginController() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */

    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        request.getRequestDispatcher("/login.jsp")
               .forward(request, response);
    }

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");

        String email = request.getParameter("email");
        String matKhau = request.getParameter("matKhau");

        if (email == null || email.trim().isEmpty()
                || matKhau == null || matKhau.isEmpty()) {

            request.setAttribute("message", "Vui lòng nhập email và mật khẩu.");
            request.getRequestDispatcher("/login.jsp")
                   .forward(request, response);
            return;
        }

        try {
            TaiKhoan tk = TaiKhoanDAO.timTaiKhoanTheoEmail(email.trim());

            if (tk == null ||
                !org.mindrot.jbcrypt.BCrypt.checkpw(
                    matKhau, tk.getMatKhauHash())) {

                request.setAttribute("message", "Email hoặc mật khẩu không đúng.");
                request.getRequestDispatcher("/login.jsp")
                       .forward(request, response);
                return;
            }

            // Đăng nhập thành công: tạo session mới
            HttpSession session = request.getSession();
            request.changeSessionId();

            session.setAttribute("taiKhoan", tk);
            session.setAttribute("taiKhoanID", tk.getTaiKhoanID());
            session.setAttribute("hoTen", tk.getHoTen());
            session.setAttribute("vaiTro", tk.getVaiTro());

            // Điều hướng theo vai trò
            if ("ADMIN".equalsIgnoreCase(tk.getVaiTro())) {
                response.sendRedirect(
                    request.getContextPath() + "/admin/dashboard.jsp");
            } else {
                response.sendRedirect(
                    request.getContextPath() + "/ProductController");
            }

        } catch (RuntimeException e) {
            log("Lỗi đăng nhập", e);
            request.setAttribute(
                "message", "Không thể đăng nhập lúc này. Vui lòng thử lại.");
            request.getRequestDispatcher("/login.jsp")
                   .forward(request, response);
        }
    }

}
