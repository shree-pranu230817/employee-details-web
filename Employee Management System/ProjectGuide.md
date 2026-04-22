# Employee Database Management System 🚀

This project demonstrates the evolution of a data management system, starting from a basic **JDBC Console Application** to a modern, feature-rich **Full-stack Web Application**.

---

## 📂 Project Structure

```text
/Employee Management System
├── Temp2.java              # JDBC Console Application
├── setup.sql               # Database Initialization Script
├── /webapp                 # Frontend & JSP
│   ├── index.jsp           # Login Page
│   ├── dashboard.jsp       # SaaS Dashboard
│   ├── viewEmployee.jsp    # Employee Table (Search/CSV)
│   ├── addEmployee.jsp     # Add Form
│   ├── editEmployee.jsp    # Edit Form
│   ├── header.jsp          # Common Layout
│   └── /css/style.css      # Premium UI Styles
├── /src                    # Backend Code
│   ├── common/DBConnection.java
│   ├── models/Employee.java
│   └── servlets/EmployeeServlet.java
└── README.md               # Documentation
```

---

## 🔹 PART 1: JDBC CONSOLE APPLICATION (Eclipse Setup)

### Step 1: Create Project
1. Open **Eclipse** → File → New → **Java Project**.
2. Name: `JDBC_Demo`.
3. Click **Finish** (Skip module-info.java).

### Step 2: Add MySQL JDBC Driver
1. Right-click project → **Build Path** → **Configure Build Path**.
2. Go to **Libraries** → **Add External JARs**.
3. Select `mysql-connector-j-x.x.x.jar`.
4. Apply and Close.

### Step 3: Configure Database
1. Run the `setup.sql` in your MySQL Workbench or CLI to create the `employee_db` database.
2. In `Temp2.java`, ensure the URL/User/Password matches your local MySQL setup.

### Step 4: Run
- Right-click `Temp2.java` → **Run As** → **Java Application**.
- Use the console menu to perform CRUD.

---

## 🔹 PART 2: FULL-STACK WEB APPLICATION

### Tech Stack
- **Frontend**: JSP, CSS3 (Modern SaaS UI), FontAwesome, Chart.js
- **Backend**: Java Servlets, JDBC
- **Database**: MySQL
- **Server**: Apache Tomcat 9/10

### Advanced Features Included
- ✅ **Dashboard**: Real-time stats & graphs (Age distribution).
- ✅ **Dark Mode**: Smooth toggle for eye comfort.
- ✅ **Export to CSV**: Download employee data directly.
- ✅ **Live Search**: Filter employees instantly in the UI.
- ✅ **Success Toasts**: Notifications on CRUD actions.
- ✅ **Responsive**: Works on mobile and desktop.

### Tomcat Setup Guide (Eclipse)
1. Window → Preferences → Server → **Runtime Environments**.
2. Add → **Apache Tomcat v9.0** (or your version) → Select installation path.
3. Right-click Web Project → **Run On Server**.

---

## 🛠 Troubleshooting Table

| Error | Cause | Solution |
| :--- | :--- | :--- |
| `ClassNotFoundException` | JDBC driver missing | Right-click Project -> Build Path -> Add External JAR (MySQL Connector). |
| `Communications link failure` | MySQL not running | Start MySQL service from Services.msc or XAMPP. |
| `Access denied for root` | Wrong credentials | Update `DBConnection.java` with correct password. |
| `404 Not Found` | Context path error | Ensure your servlet `@WebServlet("/EmployeeServlet")` matches the form action. |
| `SQL Syntax Error` | DB not initialized | Run the `setup.sql` script first. |

---

## 🏁 Final Goal Reached
We have successfully transformed a simple terminal-based program into a high-end web platform using industry-standard patterns (MVC).
