<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Employee Management System</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <div class="bg-gradient"></div>
    <nav>
        <div class="logo">EMP.SaaS</div>
        <div class="nav-links">
            <a href="dashboard.jsp"><i class="fas fa-chart-line"></i> Dashboard</a>
            <a href="addEmployee.jsp"><i class="fas fa-user-plus"></i> Add</a>
            <a href="viewEmployee.jsp"><i class="fas fa-users"></i> View</a>
            <button class="theme-toggle" id="theme-toggle">🌙</button>
            <a href="index.jsp" style="color:red"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
    </nav>
