package models;

public class Employee {
    private int eno;
    private String name;
    private int age;
    private String designation;
    private double salary;

    public Employee(int eno, String name, int age, String designation, double salary) {
        this.eno = eno;
        this.name = name;
        this.age = age;
        this.designation = designation;
        this.salary = salary;
    }

    // Getters and Setters
    public int getEno() { return eno; }
    public void setEno(int eno) { this.eno = eno; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }
}
