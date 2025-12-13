async function loadClasses() {
    let res = await fetch(`${API}/classes`);
    let data = await res.json();

    let body = document.getElementById("classBody");
    body.innerHTML = "";

    data.forEach(c => {
        body.innerHTML += `
        <tr>
            <td>${c.id || ''}</td>
            <td>${c.classCode || ''}</td>
            <td>${c.className || ''}</td>
            <td>${c.majorName || ''}</td>
            <td>
                <button class="btn btn-sm btn-info admin-only"
                    onclick="editClass(${c.id}, '${(c.classCode || '').replace(/'/g, '\\\'\')}', '${(c.className || '').replace(/'/g, '\\\'\')}', ${c.majorId || 0})">编辑</button>
                <button class="btn btn-sm btn-danger admin-only" onclick="deleteClass(${c.id})">删除</button>
            </td>
        </tr>`;
    });
}

function openClassCreate() {
    const classCode = prompt("班级编号：");
    const className = prompt("班级名称：");
    const majorId = prompt("所属专业 ID：");

    if (!classCode || !className || !majorId) return;

    fetch(`${API}/classes`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({classCode, className, majorId})
    }).then(loadClasses);
}

function editClass(id, oldCode, oldName, oldMajor) {
    const classCode = prompt("班级编号：", oldCode);
    const className = prompt("班级名称：", oldName);
    const majorId = prompt("所属专业 ID：", oldMajor);

    if (!classCode || !className || !majorId) return;

    fetch(`${API}/classes/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({classCode, className, majorId})
    }).then(loadClasses);
}

async function deleteClass(id) {
    if (!confirm("确定删除？")) return;
    await fetch(`${API}/classes/${id}`, {method: "DELETE"});
    loadClasses();
}
