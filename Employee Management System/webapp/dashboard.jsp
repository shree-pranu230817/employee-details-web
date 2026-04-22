<%@ include file="header.jsp" %>
<%@ page import="java.sql.*, common.DBConnection" %>

<div class="container">
    <h1 class="animate-fade">Dashboard</h1>
    <p style="margin-bottom: 2rem;">Overview of your employee statistics.</p>

    <%
        int totalEmp = 0;
        double avgSalary = 0;
        try (Connection conn = DBConnection.getConnection()) {
            ResultSet rs = conn.createStatement().executeQuery("SELECT COUNT(*) FROM emp");
            if(rs.next()) totalEmp = rs.getInt(1);
            
            ResultSet rs2 = conn.createStatement().executeQuery("SELECT AVG(salary) FROM emp");
            if(rs2.next()) avgSalary = rs2.getDouble(1);
        } catch(Exception e) {}
    %>

    <div class="stats-grid">
        <div class="stat-card animate-fade" style="animation-delay: 0.1s;">
            <span>Total Employees</span>
            <span class="stat-value"><%= totalEmp %></span>
        </div>
        <div class="stat-card animate-fade" style="animation-delay: 0.2s; background: linear-gradient(45deg, #ec4899, #f43f5e);">
            <span>Avg. Salary</span>
            <span class="stat-value">$<%= String.format("%.0f", avgSalary) %></span>
        </div>
        <div class="stat-card animate-fade" style="animation-delay: 0.3s; background: linear-gradient(45deg, #10b981, #34d399);">
            <span>Departments</span>
            <span class="stat-value">4</span>
        </div>
    </div>

    <div class="card animate-fade" style="margin-top: 2rem; animation-delay: 0.4s;">
        <h3>Employee Age Distribution</h3>
        <div style="height: 300px;">
            <canvas id="ageChart"></canvas>
        </div>
    </div>
</div>

<script>
    const ctx = document.getElementById('ageChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['18-25', '26-35', '36-45', '46-55', '56+'],
            datasets: [{
                label: 'Number of Employees',
                data: [5, 12, 7, 3, 2], // Hardcoded for demo, normally fetched from DB
                backgroundColor: '#4f46e5',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            }
        }
    });

    // Dark mode toggle
    const toggle = document.getElementById('theme-toggle');
    toggle.addEventListener('click', () => {
        const body = document.body;
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            toggle.innerText = '🌙';
        } else {
            body.setAttribute('data-theme', 'dark');
            toggle.innerText = '☀️';
        }
    });
</script>

</body>
</html>
