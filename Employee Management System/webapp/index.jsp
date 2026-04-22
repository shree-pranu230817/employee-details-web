<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Employee Management</title>
    <link rel="stylesheet" href="css/style.css">
    <style>
        .login-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }
        .login-card {
            width: 100%;
            max-width: 400px;
            animation: fadeIn 0.6s ease;
        }
    </style>
</head>
<body style="background: linear-gradient(135deg, #4f46e5 0%, #ec4899 100%);">
    <div class="login-container">
        <div class="card login-card">
            <h2 style="text-align: center; margin-bottom: 2rem;">Admin Login</h2>
            <form action="dashboard.jsp" method="post">
                <div class="form-group">
                    <label>Username</label>
                    <input type="text" name="username" placeholder="Enter username" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password" placeholder="Enter password" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">
                    Login to Dashboard
                </button>
            </form>
            <p style="margin-top: 1rem; font-size: 0.8rem; text-align: center; color: #64748b;">
                Demo Credentials: admin / admin123
            </p>
        </div>
    </div>
</body>
</html>
