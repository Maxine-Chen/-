function login() {
    const username = document.getElementById("username").value.trim();
    const isAdmin = document.getElementById("admin").checked;

    if (isAdmin) {
        const pwd = document.getElementById("password").value.trim();
        if (username === "admin" && pwd === "123456") {
            localStorage.setItem("role", "admin");
            localStorage.setItem("userId", "admin");
            window.location.href = "main.html";
        } else {
            alert("管理员账号或密码错误");
        }
    } else {
        if (username.length === 0) {
            alert("请输入学号登录");
            return;
        }
        localStorage.setItem("role", "user");
        localStorage.setItem("userId", username);
        window.location.href = "main.html";
    }
}

function applyRoleVisibility() {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
        document.querySelectorAll(".admin-only").forEach(element => {
            element.style.display = "none";
        });
    }
}

function checkAuth() {
    const role = localStorage.getItem("role");
    if (!role) {
        window.location.href = "../login.html";
        return false;
    }
    return true;
}
