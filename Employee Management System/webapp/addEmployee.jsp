<%@ include file="header.jsp" %>

<div class="container animate-fade">
    <div style="max-width: 600px; margin: 0 auto;">
        <h1>Add New Employee</h1>
        <p style="margin-bottom: 2rem;">Fill in the details to register a new member.</p>

        <div class="card">
            <form action="EmployeeServlet" method="post">
                <input type="hidden" name="action" value="add">
                
                <div class="form-group">
                    <label><i class="fas fa-user-tag"></i> Full Name</label>
                    <input type="text" name="name" placeholder="E.g. John Doe" required>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label><i class="fas fa-calendar-alt"></i> Age</label>
                        <input type="number" name="age" placeholder="Age" required>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-briefcase"></i> Designation</label>
                        <input type="text" name="designation" placeholder="E.g. Manager" required>
                    </div>
                </div>

                <div class="form-group">
                    <label><i class="fas fa-money-bill-wave"></i> Salary ($)</label>
                    <input type="number" step="0.01" name="salary" placeholder="Monthly Salary" required>
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 1rem;">
                    <i class="fas fa-plus"></i> Add Employee
                </button>
            </form>
        </div>
    </div>
</div>
</body>
</html>
