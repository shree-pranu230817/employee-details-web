<%@ include file="header.jsp" %>
<%@ page import="java.sql.*, common.DBConnection" %>

<div class="container animate-fade">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
        <h1>Employee Directory</h1>
        <div style="display: flex; gap: 10px;">
            <input type="text" id="searchInput" placeholder="Search by name or ID..." style="width: 250px;">
            <button class="btn btn-primary" onclick="exportCSV()"><i class="fas fa-file-export"></i> Export CSV</button>
        </div>
    </div>

    <% if(request.getParameter("msg") != null) { %>
        <div style="background: #dcfce7; color: #166534; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;" id="toast">
            <%= request.getParameter("msg") %>
        </div>
        <script>setTimeout(() => document.getElementById('toast').style.display='none', 3000)</script>
    <% } %>

    <div class="card" style="padding: 1rem; overflow-x: auto;">
        <table id="empTable">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <%
                    try (Connection conn = DBConnection.getConnection()) {
                        ResultSet rs = conn.createStatement().executeQuery("SELECT * FROM emp");
                        while(rs.next()) {
                %>
                <tr>
                    <td><%= rs.getInt("eno") %></td>
                    <td><strong><%= rs.getString("name") %></strong></td>
                    <td><%= rs.getInt("age") %></td>
                    <td><%= rs.getString("designation") %></td>
                    <td>$<%= String.format("%.2f", rs.getDouble("salary")) %></td>
                    <td style="display: flex; gap: 10px;">
                        <a href="editEmployee.jsp?eno=<%= rs.getInt("eno") %>" style="color: var(--primary)"><i class="fas fa-edit"></i></a>
                        <form action="EmployeeServlet" method="post" onsubmit="return confirm('Delete this record?')">
                            <input type="hidden" name="action" value="delete">
                            <input type="hidden" name="eno" value="<%= rs.getInt("eno") %>">
                            <button type="submit" style="background:none; border:none; color: var(--secondary); cursor:pointer;"><i class="fas fa-trash"></i></button>
                        </form>
                    </td>
                </tr>
                <%
                        }
                    } catch(Exception e) { e.printStackTrace(); }
                %>
            </tbody>
        </table>
    </div>
</div>

<script>
    // Search Functionality
    document.getElementById('searchInput').addEventListener('keyup', function() {
        let filter = this.value.toLowerCase();
        let rows = document.querySelectorAll('#empTable tbody tr');
        rows.forEach(row => {
            let text = row.innerText.toLowerCase();
            row.style.display = text.includes(filter) ? '' : 'none';
        });
    });

    // CSV Export
    function exportCSV() {
        let rows = document.querySelectorAll('#empTable tr');
        let csv = [];
        rows.forEach(row => {
            let rowData = [];
            row.querySelectorAll('td, th').forEach(cell => rowData.push(cell.innerText));
            csv.push(rowData.join(','));
        });
        let csvContent = "data:text/csv;charset=utf-8," + csv.join("\n");
        let encodedUri = encodeURI(csvContent);
        let link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "employees.csv");
        document.body.appendChild(link);
        link.click();
    }
</script>
</body>
</html>
