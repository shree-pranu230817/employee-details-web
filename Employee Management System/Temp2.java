import java.sql.*;
import java.util.Scanner;

public class Temp2 {
    // Database credentials
    static final String DB_URL = "jdbc:mysql://localhost:3306/employee_db";
    static final String USER = "root";
    static final String PASS = "root";

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Connection conn = null;

        try {
            // 1. Register JDBC driver
            Class.forName("com.mysql.cj.jdbc.Driver");

            // 2. Open login connection
            conn = DriverManager.getConnection(DB_URL, USER, PASS);

            while (true) {
                System.out.println("\n--- EMPLOYEE DATABASE SYSTEM ---");
                System.out.println("1. Insert Employee");
                System.out.println("2. Delete Employee");
                System.out.println("3. Update Employee");
                System.out.println("4. Display All Records");
                System.out.println("5. Exit");
                System.out.print("Enter choice: ");
                int choice = sc.nextInt();

                switch (choice) {
                    case 1: // Insert
                        System.out.print("Enter ID: ");
                        int eno = sc.nextInt();
                        System.out.print("Enter Name: ");
                        sc.nextLine(); // consume newline
                        String name = sc.nextLine();
                        System.out.print("Enter Age: ");
                        int age = sc.nextInt();

                        String query = "INSERT INTO emp (eno, name, age) VALUES (?, ?, ?)";
                        PreparedStatement pstmt = conn.prepareStatement(query);
                        pstmt.setInt(1, eno);
                        pstmt.setString(2, name);
                        pstmt.setInt(3, age);
                        pstmt.executeUpdate();
                        System.out.println("Record Inserted!");
                        break;

                    case 2: // Delete
                        System.out.print("Enter Employee ID to delete: ");
                        int delId = sc.nextInt();
                        String delQuery = "DELETE FROM emp WHERE eno = ?";
                        PreparedStatement delStmt = conn.prepareStatement(delQuery);
                        delStmt.setInt(1, delId);
                        int deleted = delStmt.executeUpdate();
                        if (deleted > 0) System.out.println("Record Deleted!");
                        else System.out.println("Record not found.");
                        break;

                    case 3: // Update
                        System.out.print("Enter Employee ID to update: ");
                        int upId = sc.nextInt();
                        System.out.print("Enter New Name: ");
                        sc.nextLine();
                        String upName = sc.nextLine();
                        System.out.print("Enter New Age: ");
                        int upAge = sc.nextInt();

                        String upQuery = "UPDATE emp SET name = ?, age = ? WHERE eno = ?";
                        PreparedStatement upStmt = conn.prepareStatement(upQuery);
                        upStmt.setString(1, upName);
                        upStmt.setInt(2, upAge);
                        upStmt.setInt(3, upId);
                        upStmt.executeUpdate();
                        System.out.println("Record Updated!");
                        break;

                    case 4: // Display
                        String selQuery = "SELECT * FROM emp";
                        Statement stmt = conn.createStatement();
                        ResultSet rs = stmt.executeQuery(selQuery);
                        System.out.println("\nID\tName\tAge");
                        while (rs.next()) {
                            System.out.println(rs.getInt("eno") + "\t" + rs.getString("name") + "\t" + rs.getInt("age"));
                        }
                        break;

                    case 5:
                        System.out.println("Exiting...");
                        conn.close();
                        System.exit(0);

                    default:
                        System.out.println("Invalid choice!");
                }
            }
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            sc.close();
        }
    }
}
