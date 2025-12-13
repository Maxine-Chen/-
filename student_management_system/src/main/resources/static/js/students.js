async function loadStudents() {
    let res = await fetch(`${API}/students`);
    let data = await res.json();

    let body = document.getElementById("tbody");
    body.innerHTML = "";

    data.forEach(s => {
        body.innerHTML += `
        <tr>
            <td>${s.id}</td>
            <td>${s.studentNo}</td>
            <td>${s.studentName}</td>
            <td>${s.gender}</td>
            <td>${s.status}</td>
            <td class="admin-only">
                <button class="btn btn-warning btn-sm" onclick="openEditStudent(${s.id})">编辑</button>
                <button class="btn btn-sm btn-danger" onclick="deleteStudent(${s.id})">删除</button>
            </td>
        </tr>`;
    });
}

async function deleteStudent(id) {
    if (!confirm("确定删除？")) return;

    await fetch(`${API}/students/${id}`, {method: "DELETE"});
    loadStudents();
}


function openEditStudent(id) {
    window.editStudentId = id;

    // 获取当前学生信息
    fetch(`${API}/students/${id}`)
        .then(res => res.json())
        .then(s => {
            window.currentStudent = s; // 保存完整学生信息
            document.getElementById("editName").value = s.studentName || "";
            document.getElementById("editPhone").value = s.phone || "";
            document.getElementById("editEmail").value = s.email || "";
        });

    new bootstrap.Modal(document.getElementById("editStudentModal")).show();
}

function submitEditStudent() {
    const id = window.editStudentId;
    const currentStudent = window.currentStudent;

    // 保留所有现有字段，只更新编辑的字段
    const body = {
        ...currentStudent,
        studentName: document.getElementById("editName").value,
        phone: document.getElementById("editPhone").value,
        email: document.getElementById("editEmail").value
    };

    fetch(`${API}/students/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    }).then(response => {
        if (response.ok) {
            location.reload();
        } else {
            alert('更新失败');
        }
    }).catch(error => {
        console.error('Error:', error);
        alert('更新出错');
    });
}
