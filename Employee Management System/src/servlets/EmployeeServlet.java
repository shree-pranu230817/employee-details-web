import java.io.IOException;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import common.DBConnection;
import models.Employee;

@WebServlet("/EmployeeServlet")
public class EmployeeServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String action = request.getParameter("action");
        if ("add".equals(action)) {
            addEmployee(request, response);
        } else if ("update".equals(action)) {
            updateEmployee(request, response);
        } else if ("delete".equals(action)) {
            deleteEmployee(request, response);
        }
    }

    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String action = request.getParameter("action");
        if ("view".equals(action)) {
            listEmployees(request, response);
        }
    }

    private void addEmployee(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String name = request.getParameter("name");
        int age = Integer.parseInt(request.getParameter("age"));
        String designation = request.getParameter("designation");
        double salary = Double.parseDouble(request.getParameter("salary"));

        try (Connection conn = DBConnection.getConnection()) {
            String sql = "INSERT INTO emp (name, age, designation, salary) VALUES (?, ?, ?, ?)";
            PreparedStatement pstmt = conn.prepareStatement(sql);
            pstmt.setString(1, name);
            pstmt.setInt(2, age);
            pstmt.setString(3, designation);
            pstmt.setDouble(4, salary);
            pstmt.executeUpdate();
            response.sendRedirect("viewEmployee.jsp?msg=Employee Added Successfully");
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    private void updateEmployee(HttpServletRequest request, HttpServletResponse response) throws IOException {
        int eno = Integer.parseInt(request.getParameter("eno"));
        String name = request.getParameter("name");
        int age = Integer.parseInt(request.getParameter("age"));
        String designation = request.getParameter("designation");
        double salary = Double.parseDouble(request.getParameter("salary"));

        try (Connection conn = DBConnection.getConnection()) {
            String sql = "UPDATE emp SET name=?, age=?, designation=?, salary=? WHERE eno=?";
            PreparedStatement pstmt = conn.prepareStatement(sql);
            pstmt.setString(1, name);
            pstmt.setInt(2, age);
            pstmt.setString(3, designation);
            pstmt.setDouble(4, salary);
            pstmt.setInt(5, eno);
            pstmt.executeUpdate();
            response.sendRedirect("viewEmployee.jsp?msg=Employee Updated Successfully");
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    private void deleteEmployee(HttpServletRequest request, HttpServletResponse response) throws IOException {
        int eno = Integer.parseInt(request.getParameter("eno"));
        try (Connection conn = DBConnection.getConnection()) {
            String sql = "DELETE FROM emp WHERE eno=?";
            PreparedStatement pstmt = conn.prepareStatement(sql);
            pstmt.setInt(1, eno);
            pstmt.executeUpdate();
            response.sendRedirect("viewEmployee.jsp?msg=Employee Deleted Successfully");
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    private void listEmployees(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        List<Employee> list = new ArrayList<>();
        try (Connection conn = DBConnection.getConnection()) {
            String sql = "SELECT * FROM emp";
            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery(sql);
            while (rs.next()) {
                list.add(new Employee(
                    rs.getInt("eno"),
                    rs.getString("name"),
                    rs.getInt("age"),
                    rs.getString("designation"),
                    rs.getDouble("salary")
                ));
            }
            request.setAttribute("employeeList", list);
            request.getRequestDispatcher("viewEmployee.jsp").forward(request, response);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
