async function loadDepartments() {
    let res = await fetch(`${API}/departments`);
    let data = await res.json();

    let body = document.getElementById("deptBody");
    body.innerHTML = "";

    data.forEach(d => {
        body.innerHTML += `
        <tr>
            <td>${d.id}</td>
            <td>${d.deptNo}</td>
            <td>${d.deptName}</td>
            <td>
                <button class="btn btn-sm btn-info admin-only" onclick="editDept(${d.id}, '${d.deptNo}', '${d.deptName}')">编辑</button>
                <button class="btn btn-sm btn-danger admin-only" onclick="deleteDept(${d.id})">删除</button>
            </td>
        </tr>`;
    });
}

function openDeptCreate() {
    const deptNo = prompt("学院编号：");
    const deptName = prompt("学院名称：");
    if (!deptNo || !deptName) return;

    fetch(`${API}/departments`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({deptNo, deptName})
    }).then(loadDepartments);
}

function editDept(id, deptNoOld, deptNameOld) {
    const deptNo = prompt("学院编号：", deptNoOld);
    const deptName = prompt("学院名称：", deptNameOld);
    if (!deptNo || !deptName) return;

    fetch(`${API}/departments/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({deptNo, deptName})
    }).then(loadDepartments);
}

async function deleteDept(id) {
    if (!confirm("确定删除？")) return;

    await fetch(`${API}/departments/${id}`, {method: "DELETE"});
    loadDepartments();
}
