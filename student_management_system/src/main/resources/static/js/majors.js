async function loadMajors() {
    let res = await fetch(`${API}/majors`);
    let data = await res.json();

    let body = document.getElementById("majorBody");
    body.innerHTML = "";

    data.forEach(m => {
        body.innerHTML += `
        <tr>
            <td>${m.id || ''}</td>
            <td>${m.majorCode || ''}</td>
            <td>${m.majorName || ''}</td>
            <td>${m.deptName || ''}</td>
            <td>
                <button class="btn btn-sm btn-info admin-only"
                        onclick="editMajor(${m.id}, '${(m.majorCode || '').replace(/'/g, '\\\'\')}', '${(m.majorName || '').replace(/'/g, '\\\'\')}', ${m.deptId || 0})">
                    编辑
                </button>
                <button class="btn btn-sm btn-danger admin-only" onclick="deleteMajor(${m.id})">删除</button>
            </td>
        </tr>`;
    });
}

function openMajorCreate() {
    const majorCode = prompt("专业编号：");
    const majorName = prompt("专业名称：");
    const deptId = prompt("所属学院 ID：");

    if (!majorCode || !majorName || !deptId) return;

    fetch(`${API}/majors`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({majorCode, majorName, deptId})
    }).then(loadMajors);
}

function editMajor(id, oldCode, oldName, oldDept) {
    const majorCode = prompt("专业编号：", oldCode);
    const majorName = prompt("专业名称：", oldName);
    const deptId = prompt("所属学院 ID：", oldDept);

    if (!majorCode || !majorName || !deptId) return;

    fetch(`${API}/majors/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({majorCode, majorName, deptId})
    }).then(loadMajors);
}

async function deleteMajor(id) {
    if (!confirm("确定删除？")) return;
    await fetch(`${API}/majors/${id}`, {method: "DELETE"});
    loadMajors();
}
