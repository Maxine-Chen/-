const API_BASE = "http://localhost:8080/api";

let currentUser = null;

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function toggleLoginForm() {
    const type = document.querySelector('input[name="loginType"]:checked').value;
    document.getElementById('adminLogin').style.display = type === 'admin' ? 'block' : 'none';
    document.getElementById('userLogin').style.display = type === 'user' ? 'block' : 'none';
}

function login() {
    console.log('Login function called');
    try {
        const type = document.querySelector('input[name="loginType"]:checked').value;
        console.log('Login type:', type);

        if (type === 'admin') {
            console.log('Getting admin user...');
            const userElement = document.getElementById('adminUser');
            console.log('adminUser element:', userElement);
            const user = userElement ? userElement.value : '';
            console.log('Admin login attempt - user:', user);

            console.log('Getting admin password...');
            const pwdElement = document.getElementById('adminPwd');
            console.log('adminPwd element:', pwdElement);
            const pwd = pwdElement ? pwdElement.value : '';
            console.log('Admin login attempt - pwd length:', pwd.length);

            if (user === 'admin' && pwd === '123456') {
                console.log('✓ Login successful!');
                currentUser = { type: 'admin', no: 'admin' };
                afterLogin();
            } else {
                console.log('✗ Login failed - user:', user, 'pwd:', pwd);
                alert('管理员账号或密码错误\n账号: ' + user + '\n密码长度: ' + pwd.length);
            }
        } else {
            console.log('Getting user number...');
            const noElement = document.getElementById('userNo');
            console.log('userNo element:', noElement);
            const no = noElement ? noElement.value : '';
            console.log('User login attempt:', no);

            if (no) {
                console.log('✓ Login successful!');
                currentUser = { type: 'user', no };
                afterLogin();
            } else {
                alert('请输入学工号');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('登录过程出错: ' + error.message);
    }
}

function afterLogin() {
    try {
        console.log('[afterLogin] starting, currentUser =', currentUser);
        // 显示导航栏
        const nav = document.getElementById('nav');
        if (nav) {
            nav.style.display = 'block';
        }
        // 管理员显示所有菜单
        if (currentUser && currentUser.type === 'admin') {
            ['nav-student','nav-dept','nav-major','nav-class','nav-rp'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.style.display = '';
            });
        }
        // 强制切到首页
        console.log('[afterLogin] switching to homePage');
        showPage('homePage');
        // 更新 hash（不依赖其回调结果）
        if (location.hash !== '#home') {
            location.hash = '#home';
        }
        console.log('[afterLogin] done');
    } catch (e) {
        console.error('[afterLogin] error:', e);
        alert('登录后跳转失败：' + (e && e.message ? e.message : e));
    }
}

function logout() {
    currentUser = null;
    document.getElementById('nav').style.display = 'none';
    showPage('loginPage');
    location.hash = '';
}

window.addEventListener('hashchange', () => {
    const hash = location.hash.replace('#', '');
    if (!currentUser) {
        showPage('loginPage');
        return;
    }
    switch(hash) {
        case 'students':
            if (currentUser.type === 'admin') loadStudents();
            break;
        case 'departments':
            if (currentUser.type === 'admin') loadDepartments();
            break;
        case 'majors':
            if (currentUser.type === 'admin') loadMajors();
            break;
        case 'classes':
            if (currentUser.type === 'admin') loadClasses();
            break;
        case 'rp':
            if (currentUser.type === 'admin') loadRP();
            break;
        case 'query':
            loadQuery();
            break;
        default:
            showPage('homePage');
    }
});

// ==================== 学生管理 ====================
async function loadStudents() {
    showPage('studentPage');
    try {
        const res = await fetch(`${API_BASE}/students`);
        const data = await res.json();
        const tbody = document.getElementById('studentTableBody');
        tbody.innerHTML = '';
        data.forEach(s => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${s.studentNo || ''}</td>
                <td>${s.studentName || ''}</td>
                <td>${s.gender || ''}</td>
                <td>${s.classId || ''}</td>
                <td>
                    <div class="btn-group">
                        <button class="btn-sm" onclick="editStudent(${s.id})">编辑</button>
                        <button class="btn-sm btn-danger" onclick="deleteStudent(${s.id})">删除</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        alert('加载学生信息失败：' + e.message);
    }
}

function editStudent(id) {
    if (id) {
        fetch(`${API_BASE}/students/${id}`)
            .then(r => r.json())
            .then(s => {
                document.getElementById('stuId').value = s.id || '';
                document.getElementById('stuNo').value = s.studentNo || '';
                document.getElementById('stuName').value = s.studentName || '';
                document.getElementById('stuGender').value = s.gender || '';
                document.getElementById('stuClassId').value = s.classId || '';
                document.getElementById('studentModalTitle').textContent = '编辑学生';
                openModal('studentModal');
            })
            .catch(e => alert('加载学生信息失败：' + e.message));
    } else {
        document.getElementById('stuId').value = '';
        document.getElementById('stuNo').value = '';
        document.getElementById('stuName').value = '';
        document.getElementById('stuGender').value = '';
        document.getElementById('stuClassId').value = '';
        document.getElementById('studentModalTitle').textContent = '新增学生';
        openModal('studentModal');
    }
}

function saveStudent() {
    const id = document.getElementById('stuId').value;
    const data = {
        studentNo: document.getElementById('stuNo').value,
        studentName: document.getElementById('stuName').value,
        gender: document.getElementById('stuGender').value,
        classId: parseInt(document.getElementById('stuClassId').value) || null
    };

    if (!data.studentNo || !data.studentName) {
        alert('请填写必要信息');
        return;
    }

    const url = id ? `${API_BASE}/students/${id}` : `${API_BASE}/students`;
    const method = id ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(() => {
        closeModal('studentModal');
        loadStudents();
        alert('保存成功');
    })
    .catch(e => alert('保存失败：' + e.message));
}

function deleteStudent(id) {
    if (confirm('确定删除该学生吗？')) {
        fetch(`${API_BASE}/students/${id}`, { method: 'DELETE' })
            .then(() => {
                loadStudents();
                alert('删除成功');
            })
            .catch(e => alert('删除失败：' + e.message));
    }
}

// ==================== 学院管理 ====================
async function loadDepartments() {
    showPage('departmentPage');
    try {
        const res = await fetch(`${API_BASE}/departments`);
        const data = await res.json();
        const tbody = document.getElementById('departmentTableBody');
        tbody.innerHTML = '';
        data.forEach(d => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${d.deptCode || ''}</td>
                <td>${d.deptName || ''}</td>
                <td>
                    <div class="btn-group">
                        <button class="btn-sm" onclick="editDepartment(${d.id})">编辑</button>
                        <button class="btn-sm btn-danger" onclick="deleteDepartment(${d.id})">删除</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        alert('加载学院信息失败：' + e.message);
    }
}

function editDepartment(id) {
    if (id) {
        fetch(`${API_BASE}/departments/${id}`)
            .then(r => r.json())
            .then(d => {
                document.getElementById('deptId').value = d.id || '';
                document.getElementById('deptCode').value = d.deptCode || '';
                document.getElementById('deptName').value = d.deptName || '';
                openModal('departmentModal');
            })
            .catch(e => alert('加载学院信息失败：' + e.message));
    } else {
        document.getElementById('deptId').value = '';
        document.getElementById('deptCode').value = '';
        document.getElementById('deptName').value = '';
        openModal('departmentModal');
    }
}

function saveDepartment() {
    const id = document.getElementById('deptId').value;
    const data = {
        deptCode: document.getElementById('deptCode').value,
        deptName: document.getElementById('deptName').value
    };

    if (!data.deptCode || !data.deptName) {
        alert('请填写完整信息');
        return;
    }

    const url = id ? `${API_BASE}/departments/${id}` : `${API_BASE}/departments`;
    const method = id ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(() => {
        closeModal('departmentModal');
        loadDepartments();
        alert('保存成功');
    })
    .catch(e => alert('保存失败：' + e.message));
}

function deleteDepartment(id) {
    if (confirm('确定删除该学院吗？')) {
        fetch(`${API_BASE}/departments/${id}`, { method: 'DELETE' })
            .then(() => {
                loadDepartments();
                alert('删除成功');
            })
            .catch(e => alert('删除失败：' + e.message));
    }
}

// ==================== 专业管理 ====================
async function loadMajors() {
    showPage('majorPage');
    try {
        const res = await fetch(`${API_BASE}/majors`);
        const data = await res.json();
        const tbody = document.getElementById('majorTableBody');
        tbody.innerHTML = '';
        data.forEach(m => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${m.majorCode || ''}</td>
                <td>${m.majorName || ''}</td>
                <td>${m.deptId || ''}</td>
                <td>
                    <div class="btn-group">
                        <button class="btn-sm" onclick="editMajor(${m.id})">编辑</button>
                        <button class="btn-sm btn-danger" onclick="deleteMajor(${m.id})">删除</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        alert('加载专业信息失败：' + e.message);
    }
}

function editMajor(id) {
    if (id) {
        fetch(`${API_BASE}/majors/${id}`)
            .then(r => r.json())
            .then(m => {
                document.getElementById('majorId').value = m.id || '';
                document.getElementById('majorCode').value = m.majorCode || '';
                document.getElementById('majorName').value = m.majorName || '';
                document.getElementById('majorDeptId').value = m.deptId || '';
                openModal('majorModal');
            })
            .catch(e => alert('加载专业信息失败：' + e.message));
    } else {
        document.getElementById('majorId').value = '';
        document.getElementById('majorCode').value = '';
        document.getElementById('majorName').value = '';
        document.getElementById('majorDeptId').value = '';
        openModal('majorModal');
    }
}

function saveMajor() {
    const id = document.getElementById('majorId').value;
    const data = {
        majorCode: document.getElementById('majorCode').value,
        majorName: document.getElementById('majorName').value,
        deptId: parseInt(document.getElementById('majorDeptId').value) || null
    };

    if (!data.majorCode || !data.majorName || !data.deptId) {
        alert('请填写完整信息');
        return;
    }

    const url = id ? `${API_BASE}/majors/${id}` : `${API_BASE}/majors`;
    const method = id ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(() => {
        closeModal('majorModal');
        loadMajors();
        alert('保存成功');
    })
    .catch(e => alert('保存失败：' + e.message));
}

function deleteMajor(id) {
    if (confirm('确定删除该专业吗？')) {
        fetch(`${API_BASE}/majors/${id}`, { method: 'DELETE' })
            .then(() => {
                loadMajors();
                alert('删除成功');
            })
            .catch(e => alert('删除失败：' + e.message));
    }
}

// ==================== 班级管理 ====================
async function loadClasses() {
    showPage('classPage');
    try {
        const res = await fetch(`${API_BASE}/classes`);
        const data = await res.json();
        const tbody = document.getElementById('classTableBody');
        tbody.innerHTML = '';
        data.forEach(c => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${c.classCode || ''}</td>
                <td>${c.className || ''}</td>
                <td>${c.majorId || ''}</td>
                <td>
                    <div class="btn-group">
                        <button class="btn-sm" onclick="editClass(${c.id})">编辑</button>
                        <button class="btn-sm btn-danger" onclick="deleteClass(${c.id})">删除</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        alert('加载班级信息失败：' + e.message);
    }
}

function editClass(id) {
    if (id) {
        fetch(`${API_BASE}/classes/${id}`)
            .then(r => r.json())
            .then(c => {
                document.getElementById('classId').value = c.id || '';
                document.getElementById('classCode').value = c.classCode || '';
                document.getElementById('className').value = c.className || '';
                document.getElementById('classMajorId').value = c.majorId || '';
                openModal('classModal');
            })
            .catch(e => alert('加载班级信息失败：' + e.message));
    } else {
        document.getElementById('classId').value = '';
        document.getElementById('classCode').value = '';
        document.getElementById('className').value = '';
        document.getElementById('classMajorId').value = '';
        openModal('classModal');
    }
}

function saveClass() {
    const id = document.getElementById('classId').value;
    const data = {
        classCode: document.getElementById('classCode').value,
        className: document.getElementById('className').value,
        majorId: parseInt(document.getElementById('classMajorId').value) || null
    };

    if (!data.classCode || !data.className || !data.majorId) {
        alert('请填写完整信息');
        return;
    }

    const url = id ? `${API_BASE}/classes/${id}` : `${API_BASE}/classes`;
    const method = id ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(() => {
        closeModal('classModal');
        loadClasses();
        alert('保存成功');
    })
    .catch(e => alert('保存失败：' + e.message));
}

function deleteClass(id) {
    if (confirm('确定删除该班级吗？')) {
        fetch(`${API_BASE}/classes/${id}`, { method: 'DELETE' })
            .then(() => {
                loadClasses();
                alert('删除成功');
            })
            .catch(e => alert('删除失败：' + e.message));
    }
}

// ==================== 奖惩管理 ====================
async function loadRP() {
    showPage('rpPage');
    try {
        const res = await fetch(`${API_BASE}/rp`);
        const data = await res.json();
        const tbody = document.getElementById('rpTableBody');
        tbody.innerHTML = '';
        data.forEach(r => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${r.studentId || ''}</td>
                <td>${r.rpType || ''}</td>
                <td>${r.title || ''}</td>
                <td>${r.reason || ''}</td>
                <td>${r.date || ''}</td>
                <td>
                    <div class="btn-group">
                        <button class="btn-sm" onclick="editRP(${r.id})">编辑</button>
                        <button class="btn-sm btn-danger" onclick="deleteRP(${r.id})">删除</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        alert('加载奖惩信息失败：' + e.message);
    }
}

function editRP(id) {
    if (id) {
        fetch(`${API_BASE}/rp/${id}`)
            .then(r => r.json())
            .then(rp => {
                document.getElementById('rpId').value = rp.id || '';
                document.getElementById('rpStudentId').value = rp.studentId || '';
                document.getElementById('rpType').value = rp.rpType || '';
                document.getElementById('rpTitle').value = rp.title || '';
                document.getElementById('rpReason').value = rp.reason || '';
                document.getElementById('rpDate').value = rp.date || '';
                openModal('rpModal');
            })
            .catch(e => alert('加载奖惩信息失败：' + e.message));
    } else {
        document.getElementById('rpId').value = '';
        document.getElementById('rpStudentId').value = '';
        document.getElementById('rpType').value = '';
        document.getElementById('rpTitle').value = '';
        document.getElementById('rpReason').value = '';
        document.getElementById('rpDate').value = '';
        openModal('rpModal');
    }
}

function saveRP() {
    const id = document.getElementById('rpId').value;
    const data = {
        studentId: parseInt(document.getElementById('rpStudentId').value) || null,
        rpType: document.getElementById('rpType').value,
        title: document.getElementById('rpTitle').value,
        reason: document.getElementById('rpReason').value,
        date: document.getElementById('rpDate').value
    };

    if (!data.studentId || !data.rpType || !data.date) {
        alert('请填写必要信息');
        return;
    }

    const url = id ? `${API_BASE}/rp/${id}` : `${API_BASE}/rp`;
    const method = id ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(() => {
        closeModal('rpModal');
        loadRP();
        alert('保存成功');
    })
    .catch(e => alert('保存失败：' + e.message));
}

function deleteRP(id) {
    if (confirm('确定删除该记录吗？')) {
        fetch(`${API_BASE}/rp/${id}`, { method: 'DELETE' })
            .then(() => {
                loadRP();
                alert('删除成功');
            })
            .catch(e => alert('删除失败：' + e.message));
    }
}

// ==================== 学号查询功能 ====================
function loadQuery() {
    showPage('queryPage');
    document.getElementById('queryResult').innerHTML = '';
}

function doQuery() {
    const no = document.getElementById('queryNo').value.trim();
    if (!no) {
        alert('请输入学号');
        return;
    }

    Promise.all([
        fetch(`${API_BASE}/students/byNo/${no}`).then(r => r.json()).catch(() => null),
        fetch(`${API_BASE}/transcript/${no}`).then(r => r.json()).catch(() => [])
    ])
    .then(([stu, scores]) => {
        let html = '';
        if (stu && stu.id) {
            html += `<h4>学生信息</h4>
            <table>
                <tr><th>学号</th><td>${stu.studentNo || ''}</td></tr>
                <tr><th>姓名</th><td>${stu.studentName || ''}</td></tr>
                <tr><th>性别</th><td>${stu.gender || ''}</td></tr>
                <tr><th>班级ID</th><td>${stu.classId || ''}</td></tr>
            </table>`;
        } else {
            html += `<div style="color:red; padding:20px; background:#fee; border-radius:4px;">未找到该学号的学生</div>`;
        }

        if (scores && Array.isArray(scores) && scores.length > 0) {
            html += `<h4>成绩单</h4>
            <table>
                <thead>
                    <tr><th>学期</th><th>课程</th><th>学分</th><th>分数</th><th>绩点</th></tr>
                </thead>
                <tbody>`;
            scores.forEach(t => {
                html += `<tr>
                    <td>${t.term || ''}</td>
                    <td>${t.courseName || ''}</td>
                    <td>${t.credits || ''}</td>
                    <td>${t.score || ''}</td>
                    <td>${t.gradePoint || ''}</td>
                </tr>`;
            });
            html += `</tbody></table>`;
        } else if (stu && stu.id) {
            html += `<div style="color:#999; margin-top:20px; padding:20px; background:#f9f9f9; border-radius:4px;">该学生暂无成绩记录</div>`;
        }
        document.getElementById('queryResult').innerHTML = html;
    })
    .catch(e => {
        document.getElementById('queryResult').innerHTML = `<div style="color:red; padding:20px; background:#fee; border-radius:4px;">查询失败：${e.message}</div>`;
    });
}

// ==================== 模态框函数 ====================
function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// ==================== 事件绑定 ====================
let domLoadedCount = 0;
document.addEventListener('DOMContentLoaded', () => {
    domLoadedCount++;
    console.log('DOM loaded (count: ' + domLoadedCount + ')');

    if (domLoadedCount > 1) {
        console.warn('⚠️ DOMContentLoaded fired multiple times!');
        return; // 防止重复绑定
    }

    // 初始化显示登录页面
    showPage('loginPage');

    // 登录类型切换
    document.querySelectorAll('input[name="loginType"]').forEach(radio => {
        radio.addEventListener('change', toggleLoginForm);
    });

    // 登录/退出
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', login);
        console.log('Login button event bound');
    } else {
        console.error('Login button not found');
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    // 查询功能
    const doQueryBtn = document.getElementById('doQueryBtn');
    if (doQueryBtn) {
        doQueryBtn.addEventListener('click', doQuery);
    }

    const queryNo = document.getElementById('queryNo');
    if (queryNo) {
        queryNo.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') doQuery();
        });
    }

    // 新增按钮
    const addStudentBtn = document.getElementById('addStudentBtn');
    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', () => editStudent(null));
    }

    const addDeptBtn = document.getElementById('addDeptBtn');
    if (addDeptBtn) {
        addDeptBtn.addEventListener('click', () => editDepartment(null));
    }

    const addMajorBtn = document.getElementById('addMajorBtn');
    if (addMajorBtn) {
        addMajorBtn.addEventListener('click', () => editMajor(null));
    }

    const addClassBtn = document.getElementById('addClassBtn');
    if (addClassBtn) {
        addClassBtn.addEventListener('click', () => editClass(null));
    }

    const addRpBtn = document.getElementById('addRpBtn');
    if (addRpBtn) {
        addRpBtn.addEventListener('click', () => editRP(null));
    }

    // 点击模态框外部关闭
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    });

    // 初始化登录表单显示
    toggleLoginForm();
});
