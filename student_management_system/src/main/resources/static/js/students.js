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
    fetch(`/api/students/${id}`)
        .then(res => res.json())
        .then(s => {
            document.getElementById("editName").value = s.studentName;
            document.getElementById("editPhone").value = s.phone || "";
            document.getElementById("editEmail").value = s.email || "";
        });

    new bootstrap.Modal(document.getElementById("editStudentModal")).show();
}

function submitEditStudent() {
    const id = window.editStudentId;

    const body = {
        studentName: document.getElementById("editName").value,
        phone: document.getElementById("editPhone").value,
        email: document.getElementById("editEmail").value
    };

    fetch(`/api/students/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    }).then(() => location.reload());
}
