<%@ include file="header.jsp" %>
<%@ page import="java.sql.*, common.DBConnection" %>

<%
    int eno = Integer.parseInt(request.getParameter("eno"));
    String name = "", designation = "";
    int age = 0;
    double salary = 0;

    try (Connection conn = DBConnection.getConnection()) {
        PreparedStatement pstmt = conn.prepareStatement("SELECT * FROM emp WHERE eno = ?");
        pstmt.setInt(1, eno);
        ResultSet rs = pstmt.executeQuery();
        if (rs.next()) {
            name = rs.getString("name");
            age = rs.getInt("age");
            designation = rs.getString("designation");
            salary = rs.getDouble("salary");
        }
    } catch (Exception e) {}
%>

<div class="container animate-fade">
    <div style="max-width: 600px; margin: 0 auto;">
        <h1>Edit Employee</h1>
        <p style="margin-bottom: 2rem;">Updating details for ID: <%= eno %></p>

        <div class="card">
            <form action="EmployeeServlet" method="post">
                <input type="hidden" name="action" value="update">
                <input type="hidden" name="eno" value="<%= eno %>">
                
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" name="name" value="<%= name %>" required>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label>Age</label>
                        <input type="number" name="age" value="<%= age %>" required>
                    </div>
                    <div class="form-group">
                        <label>Designation</label>
                        <input type="text" name="designation" value="<%= designation %>" required>
                    </div>
                </div>

                <div class="form-group">
                    <label>Salary ($)</label>
                    <input type="number" step="0.01" name="salary" value="<%= salary %>" required>
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">
                    <i class="fas fa-save"></i> Save Changes
                </button>
                <a href="viewEmployee.jsp" style="display:block; text-align:center; margin-top:1rem; text-decoration:none; color:#64748b;">Cancel</a>
            </form>
        </div>
    </div>
</div>
</body>
</html>
