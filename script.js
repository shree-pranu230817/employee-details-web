const MOCK_DATA = {
    users: [
        { id: 1, username: 'admin', password: 'admin123', role: 'Admin', name: 'System Admin', img: 'https://i.pravatar.cc/150?u=admin' }
    ],
    employees: [],
    logs: [
        { id: 1, user: 'System', action: 'Initialize', details: 'System initialized successfully', time: 'Just now', type: 'system' }
    ],
    attendance: [],
    alerts: []
};

// --- State Management ---
let currentUser = null;
let currentPage = 'dashboard';

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadUsers(); // Load users from localStorage

    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', handleLogin);

    const signupForm = document.getElementById('signup-form');
    if (signupForm) signupForm.addEventListener('submit', handleSignUp);

    // Toggle between login and signup
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');
    const loginView = document.getElementById('login-view');
    const signupView = document.getElementById('signup-view');
    const loginHeaderP = document.querySelector('.login-header p');

    if (showSignup) {
        showSignup.onclick = (e) => {
            e.preventDefault();
            loginView.style.display = 'none';
            signupView.style.display = 'block';
            loginHeaderP.innerText = 'Create your account to join the system.';
        };
    }

    if (showLogin) {
        showLogin.onclick = (e) => {
            e.preventDefault();
            signupView.style.display = 'none';
            loginView.style.display = 'block';
            loginHeaderP.innerText = 'Welcome back! Please login to your account.';
        };
    }

    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.onclick = handleLogout;

    // Sidebar navigation
    const navItems = document.querySelectorAll('.sidebar-nav li');
    navItems.forEach(item => {
        item.onclick = () => {
            const page = item.getAttribute('data-page');
            navigateTo(page);
        };
    });

    // Modal close logic
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.getElementById('modal-container');
    if (modalClose) {
        modalClose.onclick = () => modalOverlay.classList.remove('active');
    }
    window.onclick = (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    };

    // Global search logic
    const globalSearch = document.getElementById('global-search');
    if (globalSearch) {
        globalSearch.addEventListener('input', (e) => handleSearch(e.target.value));
    }

    // Add Employee Button
    const addEmployeeBtn = document.getElementById('add-employee-btn');
    if (addEmployeeBtn) {
        addEmployeeBtn.onclick = showAddEmployeeModal;
    }

    // Check for saved session
    const savedUser = localStorage.getItem('edms_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainApp();
    }
}

function loadUsers() {
    const storedUsers = localStorage.getItem('edms_registered_users');
    if (storedUsers) {
        const parsed = JSON.parse(storedUsers);
        parsed.forEach(storedUser => {
            if (!MOCK_DATA.users.find(u => u.username === storedUser.username)) {
                MOCK_DATA.users.push(storedUser);
            }
        });
    }

    const storedEmployees = localStorage.getItem('edms_registered_employees');
    if (storedEmployees) {
        const parsed = JSON.parse(storedEmployees);
        parsed.forEach(storedEmp => {
            if (!MOCK_DATA.employees.find(e => e.name === storedEmp.name)) {
                MOCK_DATA.employees.push(storedEmp);
            }
        });
    }
}

// --- Auth Functions ---
function handleLogin(e) {
    e.preventDefault();
    const userVal = document.getElementById('username').value;
    const passVal = document.getElementById('password').value;

    const user = MOCK_DATA.users.find(u => u.username === userVal && u.password === passVal);

    if (user) {
        currentUser = user;
        localStorage.setItem('edms_user', JSON.stringify(user));
        showMainApp();
        showNotification('Success', `Welcome back, ${user.name}!`, 'success');
    } else {
        showNotification('Error', 'Invalid username or password', 'danger');
    }
}

function handleSignUp(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const role = document.getElementById('signup-role').value;

    if (MOCK_DATA.users.find(u => u.username === username)) {
        showNotification('Error', 'Username already exists', 'danger');
        return;
    }

    const newUser = {
        id: MOCK_DATA.users.length + 1,
        username,
        password,
        role,
        name,
        img: `https://i.pravatar.cc/150?u=${username}`
    };

    MOCK_DATA.users.push(newUser);

    // Also add to employees list
    const newEmployee = {
        id: MOCK_DATA.employees.length + 1,
        name: name,
        role: role,
        dept: 'Unassigned',
        salary: '$0',
        joined: new Date().toISOString().split('T')[0],
        status: 'Active',
        img: newUser.img
    };
    MOCK_DATA.employees.push(newEmployee);
    
    // Persist registered users and employees
    const storedUsers = JSON.parse(localStorage.getItem('edms_registered_users') || '[]');
    storedUsers.push(newUser);
    localStorage.setItem('edms_registered_users', JSON.stringify(storedUsers));

    const storedEmployees = JSON.parse(localStorage.getItem('edms_registered_employees') || '[]');
    storedEmployees.push(newEmployee);
    localStorage.setItem('edms_registered_employees', JSON.stringify(storedEmployees));

    addLog('System', 'New Sign Up', `${name} joined as ${role}`, 'system');

    showNotification('Success', 'Account created! You can now login.', 'success');
    
    // Switch to login view
    document.getElementById('show-login').click();
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('edms_user');
    document.getElementById('main-app').classList.remove('active');
    document.getElementById('login-screen').classList.add('active');
}

function showMainApp() {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('main-app').classList.add('active');
    
    // Set user info
    document.getElementById('current-user-name').innerText = currentUser.name;
    document.getElementById('current-user-role').innerText = currentUser.role;
    document.getElementById('current-user-img').src = currentUser.img;

    // RBAC visibility
    document.querySelectorAll('.admin-only').forEach(el => {
        el.style.display = currentUser.role === 'Admin' ? 'flex' : 'none';
    });
    document.querySelectorAll('.admin-hr-only').forEach(el => {
        el.style.display = (currentUser.role === 'Admin' || currentUser.role === 'HR') ? 'flex' : 'none';
    });

    navigateTo('dashboard');
    updateAlertBadge();
}

// --- Navigation ---
function navigateTo(page) {
    currentPage = page;
    
    // Update active nav
    document.querySelectorAll('.sidebar-nav li').forEach(li => {
        li.classList.toggle('active', li.getAttribute('data-page') === page);
    });

    renderPage();
}

function renderPage(filteredData = null) {
    const container = document.getElementById('page-content');
    
    switch(currentPage) {
        case 'dashboard':
            renderDashboard(container);
            break;
        case 'employees':
            renderEmployees(container, filteredData);
            break;
        case 'attendance':
            renderAttendance(container, filteredData);
            break;
        case 'logs':
            renderLogs(container, filteredData);
            break;
        default:
            container.innerHTML = '<h2>Settings</h2><p>Configuration panel.</p>';
    }
}

// --- Page Renderers ---
function renderDashboard(container) {
    const today = new Date().toISOString().split('T')[0];
    const presentToday = MOCK_DATA.attendance.filter(a => a.date === today).length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon" style="background: #e0e7ff; color: #4f46e5;"><i class="fas fa-users"></i></div>
                <div class="stat-info"><h3>${MOCK_DATA.employees.length}</h3><p>Total Employees</p></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #dcfce7; color: #10b981;"><i class="fas fa-calendar-day"></i></div>
                <div class="stat-info"><h3>${presentToday}</h3><p>Present Today</p></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #fee2e2; color: #ef4444;"><i class="fas fa-history"></i></div>
                <div class="stat-info"><h3>${MOCK_DATA.logs.length}</h3><p>Total Activities</p></div>
            </div>
        </div>
        <div class="dashboard-charts" style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
            <div class="data-table-container">
                <div class="table-header">
                    <h3>Recent Activity</h3>
                    <button class="btn-primary" style="padding: 6px 12px; font-size: 12px;">View All</button>
                </div>
                <div id="logs-mini-list"></div>
            </div>
            <div class="data-table-container">
                <h3>System Status</h3>
                <div style="padding: 20px; text-align: center;">
                    <i class="fas fa-check-circle" style="font-size: 48px; color: var(--success); margin-bottom: 15px;"></i>
                    <p>All systems operational</p>
                </div>
            </div>
        </div>
    `;

    renderLogsMini();
}

function renderEmployees(container, data = null) {
    const employeeData = data || MOCK_DATA.employees;
    
    let rows = employeeData.map(emp => `
        <tr>
            <td>
                <div class="emp-cell">
                    <img src="${emp.img}" alt="">
                    <div>
                        <div style="font-weight: 600;">${emp.name}</div>
                        <div style="font-size: 11px; color: var(--text-muted);">EMP-${1000 + emp.id}</div>
                    </div>
                </div>
            </td>
            <td>${emp.dept}</td>
            <td>${emp.role}</td>
            <td>${emp.joined}</td>
            <td><span class="status-badge ${emp.status === 'Active' ? 'status-active' : 'status-inactive'}">${emp.status}</span></td>
            <td>
                <div class="actions-cell">
                    <button class="btn-tbl btn-edit" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-tbl btn-delete" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');

    container.innerHTML = `
        <div class="data-table-container">
            <div class="table-header">
                <div>
                    <h2>Employees</h2>
                    <p style="font-size: 13px; color: var(--text-muted);">Manage all employee records and profiles.</p>
                </div>
                <div style="display:flex; gap: 10px;">
                    <button class="btn-icon" title="Filter"><i class="fas fa-filter"></i></button>
                    <button class="btn-icon" title="Export CSV" id="export-csv"><i class="fas fa-file-csv"></i></button>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Department</th>
                        <th>Role</th>
                        <th>Joined</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>${rows || '<tr><td colspan="6" style="text-align:center; padding: 40px;">No employees found matching your search.</td></tr>'}</tbody>
            </table>
            <div class="pagination" style="margin-top: 20px; display:flex; justify-content: space-between; align-items:center;">
                <p style="font-size: 12px; color: var(--text-muted);">Showing ${employeeData.length} of ${MOCK_DATA.employees.length} entries</p>
                <div style="display:flex; gap: 5px;">
                    <button class="btn-icon" style="width:30px; height:30px;"><i class="fas fa-chevron-left"></i></button>
                    <button class="btn-icon" style="width:30px; height:30px; background: var(--primary); color: white; border:none;">1</button>
                    <button class="btn-icon" style="width:30px; height:30px;"><i class="fas fa-chevron-right"></i></button>
                </div>
            </div>
        </div>
    `;

    const exportBtn = document.getElementById('export-csv');
    if (exportBtn) exportBtn.onclick = exportToCSV;
}

function renderAttendance(container, data = null) {
    const isEmployee = currentUser.role === 'Employee';
    const attendanceData = data || MOCK_DATA.attendance;
    const today = new Date().toISOString().split('T')[0];
    const myAttendanceRecords = MOCK_DATA.attendance.filter(a => a.empId === currentUser.id);
    const hasClockedIn = myAttendanceRecords.some(a => a.date === today && a.checkIn);
    const hasClockedOut = myAttendanceRecords.some(a => a.date === today && a.checkOut);

    let rows = attendanceData.map(att => {
        const emp = MOCK_DATA.employees.find(e => e.id === att.empId) || { name: 'Unknown' };
        if (isEmployee && att.empId !== currentUser.id) return '';
        return `
            <tr>
                <td>${att.date}</td>
                <td>${isEmployee ? 'You' : emp.name}</td>
                <td>${att.checkIn || '-'}</td>
                <td>${att.checkOut || '-'}</td>
                <td><span class="status-badge ${att.status === 'Present' ? 'status-active' : 'status-inactive'}">${att.status}</span></td>
            </tr>
        `;
    }).join('');

    container.innerHTML = `
        <div class="attendance-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
            <div>
                <h2>Attendance Tracking</h2>
                <p style="color: var(--text-muted); font-size: 14px;">Monitor daily presence and clocking history.</p>
            </div>
            ${isEmployee ? `
                <div class="clock-actions">
                    <button class="btn-primary" id="clock-in-btn" ${hasClockedIn ? 'disabled style="background: var(--success);"' : ''}>
                        <i class="fas fa-sign-in-alt"></i> ${hasClockedIn ? 'Clocked In' : 'Clock In'}
                    </button>
                    <button class="btn-primary" id="clock-out-btn" ${!hasClockedIn || hasClockedOut ? 'disabled' : 'style="background: var(--danger);"'}>
                        <i class="fas fa-sign-out-alt"></i> ${hasClockedOut ? 'Clocked Out' : 'Clock Out'}
                    </button>
                </div>
            ` : ''}
        </div>
        <div class="data-table-container">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Employee</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>${rows || '<tr><td colspan="5" style="text-align:center; padding: 40px;">No attendance records found.</td></tr>'}</tbody>
            </table>
        </div>
    `;

    if (isEmployee) {
        document.getElementById('clock-in-btn').onclick = () => {
            const now = new Date();
            const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            MOCK_DATA.attendance.push({
                id: MOCK_DATA.attendance.length + 1,
                empId: currentUser.id,
                date: today,
                checkIn: time,
                checkOut: null,
                status: 'Present'
            });
            addLog(currentUser.name, 'Clocked In', `Clocked in at ${time}`, 'user');
            showNotification('Success', 'Clocked in successfully', 'success');
            renderAttendance(container);
        };
        document.getElementById('clock-out-btn').onclick = () => {
            const now = new Date();
            const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const record = MOCK_DATA.attendance.find(a => a.date === today && a.empId === currentUser.id);
            if (record) record.checkOut = time;
            addLog(currentUser.name, 'Clocked Out', `Clocked out at ${time}`, 'user');
            showNotification('Success', 'Clocked out successfully', 'success');
            renderAttendance(container);
        };
    }
}


function addLog(user, action, details, type) {
    MOCK_DATA.logs.unshift({
        id: MOCK_DATA.logs.length + 1,
        user,
        action,
        details,
        time: 'Just now',
        type
    });
}

function addAlert(title, message, severity) {
    MOCK_DATA.alerts.unshift({
        id: MOCK_DATA.alerts.length + 1,
        title,
        message,
        time: 'Just now',
        severity
    });
    updateAlertBadge();
}

function updateAlertBadge() {
    const badge = document.querySelector('.badge');
    if (badge) {
        badge.innerText = MOCK_DATA.alerts.length;
        badge.style.display = MOCK_DATA.alerts.length > 0 ? 'flex' : 'none';
    }
}

function renderLogs(container, data = null) {
    const logData = data || MOCK_DATA.logs;
    
    let rows = logData.map(log => `
        <div class="log-item" style="padding: 16px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; animation: fadeIn 0.3s forwards;">
            <div style="display: flex; gap: 15px; align-items: center;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: ${log.type === 'system' ? '#e0e7ff' : '#fef9c3'}; display: flex; align-items: center; justify-content: center; color: ${log.type === 'system' ? '#4f46e5' : '#ca8a04'};">
                    <i class="fas ${log.type === 'system' ? 'fa-robot' : 'fa-user'}"></i>
                </div>
                <div>
                    <span style="font-weight: 600;">${log.user}</span> 
                    <span style="color: var(--text-muted);">: ${log.action}</span>
                    <p style="font-size: 13px; color: var(--text-muted); margin-top: 2px;">${log.details}</p>
                </div>
            </div>
            <span style="font-size: 11px; color: var(--text-muted);">${log.time}</span>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="data-table-container">
            <div class="table-header">
                <div>
                    <h2>Activity History</h2>
                    <p style="font-size: 13px; color: var(--text-muted);">Comprehensive audit trail of all system activities.</p>
                </div>
                <div style="display:flex; gap: 10px;">
                    <button class="btn-icon" title="Filter System"><i class="fas fa-filter"></i></button>
                    <button class="btn-icon" title="Clear Logs"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
            <div style="background: white; border-radius: 8px; margin-top: 20px; max-height: 600px; overflow-y: auto;">
                ${rows || '<p style="padding: 40px; text-align:center; color: var(--text-muted);">No logs found matching your search.</p>'}
            </div>
        </div>
    `;
}

// --- Logic Functions ---
function handleSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
        renderPage();
        return;
    }

    let filtered = null;
    switch(currentPage) {
        case 'employees':
            filtered = MOCK_DATA.employees.filter(e => 
                e.name.toLowerCase().includes(q) || 
                e.dept.toLowerCase().includes(q) || 
                e.role.toLowerCase().includes(q)
            );
            break;
        case 'attendance':
            filtered = MOCK_DATA.attendance.filter(a => {
                const emp = MOCK_DATA.employees.find(e => e.id === a.empId);
                return (emp && emp.name.toLowerCase().includes(q)) || 
                       a.date.includes(q) || 
                       a.status.toLowerCase().includes(q);
            });
            break;
        case 'logs':
            filtered = MOCK_DATA.logs.filter(l => 
                l.user.toLowerCase().includes(q) || 
                l.action.toLowerCase().includes(q) || 
                l.details.toLowerCase().includes(q)
            );
            break;
    }
    
    renderPage(filtered);
}

function showAddEmployeeModal() {
    const modal = document.getElementById('modal-container');
    const body = document.getElementById('modal-body');
    
    body.innerHTML = `
        <h2 style="margin-bottom: 20px;">Add New Employee</h2>
        <form id="add-employee-form">
            <div class="input-group">
                <label>Full Name</label>
                <input type="text" id="new-emp-name" placeholder="John Doe" required style="width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 4px;">
            </div>
            <div class="input-group">
                <label>Department</label>
                <select id="new-emp-dept" required style="width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 4px;">
                    <option value="Engineering">Engineering</option>
                    <option value="HR">HR</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Finance">Finance</option>
                    <option value="Sales">Sales</option>
                </select>
            </div>
            <div class="input-group">
                <label>Role</label>
                <input type="text" id="new-emp-role" placeholder="Senior Developer" required style="width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 4px;">
            </div>
            <div style="display: flex; gap: 10px; margin-top: 20px;">
                <button type="submit" class="btn-primary">Save Employee</button>
                <button type="button" class="btn-secondary modal-close-btn" style="padding: 10px 20px; background: #e2e8f0; border: none; border-radius: 4px; cursor: pointer;">Cancel</button>
            </div>
        </form>
    `;
    
    modal.classList.add('active');
    
    document.getElementById('add-employee-form').onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('new-emp-name').value;
        const dept = document.getElementById('new-emp-dept').value;
        const role = document.getElementById('new-emp-role').value;
        
        const newEmp = {
            id: MOCK_DATA.employees.length + 1,
            name,
            dept,
            role,
            joined: new Date().toISOString().split('T')[0],
            status: 'Active',
            img: `https://i.pravatar.cc/150?u=${name}`
        };
        
        MOCK_DATA.employees.push(newEmp);
        addLog(currentUser.name, 'Added Employee', `Created record for ${name}`, 'user');
        showNotification('Success', 'New employee record created', 'success');
        modal.classList.remove('active');
        renderPage();
    };

    body.querySelector('.modal-close-btn').onclick = () => modal.classList.remove('active');
}

function renderLogsMini() {
    const list = document.getElementById('logs-mini-list');
    if (!list) return;

    list.innerHTML = MOCK_DATA.logs.slice(0, 3).map(log => `
        <div style="padding: 12px 0; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between;">
            <div>
                <div style="font-size: 13px; font-weight: 500;">${log.action}</div>
                <div style="font-size: 11px; color: var(--text-muted);">${log.user}</div>
            </div>
            <div style="font-size: 10px; color: var(--text-muted);">${log.time}</div>
        </div>
    `).join('');
}

// --- Charts ---
function initChart() {
    const ctx = document.getElementById('deptChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Eng', 'HR', 'Mark', 'Fin'],
            datasets: [{
                data: [45, 15, 20, 20],
                backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } },
            cutout: '70%'
        }
    });
}

// --- Utilities ---
function showNotification(title, msg, type) {
    const container = document.getElementById('notification-container');
    const toast = document.createElement('div');
    toast.style.cssText = `
        background: white; border-left: 4px solid var(--${type});
        padding: 15px 25px; border-radius: 8px; box-shadow: var(--shadow-lg);
        margin-bottom: 10px; animation: slideIn 0.3s forwards;
        position: fixed; top: 20px; right: 20px; z-index: 2000;
    `;
    toast.innerHTML = `<strong>${title}</strong><p style="font-size: 13px;">${msg}</p>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 500); }, 3000);
}

function exportToCSV() {
    let csv = 'ID,Name,Department,Role,Joined,Status\n';
    MOCK_DATA.employees.forEach(emp => {
        csv += `${emp.id},${emp.name},${emp.dept},${emp.role},${emp.joined},${emp.status}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'employees.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showNotification('Exported', 'Employee data downloaded as CSV', 'success');
}
