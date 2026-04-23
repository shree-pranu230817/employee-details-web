// --- DBConnection.java ---
package com.edms.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {
    private static final String URL = "jdbc:mysql://localhost:3306/edms_db";
    private static final String USER = "root";
    private static final String PASS = "password";

    public static Connection getConnection() throws SQLException {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            return DriverManager.getConnection(URL, USER, PASS);
        } catch (ClassNotFoundException e) {
            throw new SQLException("MySQL Driver not found", e);
        }
    }
}

// --- EmployeeDAO.java ---
package com.edms.dao;

import com.edms.model.Employee;
import com.edms.util.DBConnection;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class EmployeeDAO {
    public List<Employee> getAllEmployees(int offset, int limit) {
        List<Employee> list = new ArrayList<>();
        String sql = "SELECT * FROM employees LIMIT ? OFFSET ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, limit);
            ps.setInt(2, offset);
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                // Map result set to Employee object
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return list;
    }

    public boolean addEmployee(Employee emp, int actorId) {
        String sql = "INSERT INTO employees (...) VALUES (...)";
        String logSql = "INSERT INTO activity_logs (user_id, action, details) VALUES (?, ?, ?)";
        // Implementation with Transaction management
        return true;
    }
}

// --- DashboardServlet.java ---
package com.edms.controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;

@WebServlet("/dashboard")
public class DashboardServlet extends HttpServlet {
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("user") == null) {
            response.sendRedirect("login.jsp");
            return;
        }

        String role = (String) session.getAttribute("role");
        // Business logic based on role
        if ("Admin".equals(role)) {
            // Load admin stats
        } else if ("HR".equals(role)) {
            // Load HR specific views
        }

        request.getRequestDispatcher("dashboard.jsp").forward(request, response);
    }
}
