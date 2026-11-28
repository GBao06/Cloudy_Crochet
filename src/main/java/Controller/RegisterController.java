package Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

import DAO.TaiKhoanDAO;

/**
 * Servlet implementation class RegisterController
 */
@WebServlet("/RegisterController")
public class RegisterController extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public RegisterController() {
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

        request.getRequestDispatcher("/register.jsp")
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

        String hoTen = request.getParameter("hoTen");
        String email = request.getParameter("email");
        String soDienThoai = request.getParameter("soDienThoai");
        String matKhau = request.getParameter("matKhau");
        String xacNhanMatKhau = request.getParameter("xacNhanMatKhau");

        if (hoTen == null || email == null || matKhau == null
                || xacNhanMatKhau == null
                || hoTen.trim().isEmpty()
                || email.trim().isEmpty()
                || matKhau.isEmpty()
                || xacNhanMatKhau.isEmpty()) {

            request.setAttribute("message", "Vui lòng nhập đầy đủ thông tin.");
            request.getRequestDispatcher("/register.jsp")
                   .forward(request, response);
            return;
        }

        if (!matKhau.equals(xacNhanMatKhau)) {
            request.setAttribute("message", "Mật khẩu xác nhận không khớp.");
            request.getRequestDispatcher("/register.jsp")
                   .forward(request, response);
            return;
        }

        if (matKhau.length() < 8) {
            request.setAttribute("message", "Mật khẩu phải có ít nhất 8 ký tự.");
            request.getRequestDispatcher("/register.jsp")
                   .forward(request, response);
            return;
        }

        try {
            boolean thanhCong = TaiKhoanDAO.dangKy(
                    hoTen.trim(),
                    email.trim(),
                    soDienThoai == null ? "" : soDienThoai.trim(),
                    matKhau
            );

            if (thanhCong) {
                request.setAttribute(
                    "message", "Đăng ký thành công! Bạn có thể đăng nhập."
                );
            } else {
                request.setAttribute(
                    "message", "Email này đã được đăng ký."
                );
            }

        } catch (RuntimeException e) {
            log("Lỗi đăng ký tài khoản", e);
            request.setAttribute(
                "message", "Có lỗi xảy ra khi đăng ký. Vui lòng thử lại."
            );
        }

        request.getRequestDispatcher("/register.jsp")
               .forward(request, response);
    }

}
