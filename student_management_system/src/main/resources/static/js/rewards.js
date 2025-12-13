async function loadRewards() {
    let res = await fetch(`${API}/rp`);
    let data = await res.json();

    let body = document.getElementById("rewardBody");
    body.innerHTML = "";

    data.forEach(r => {
        body.innerHTML += `
        <tr>
            <td>${r.id || ''}</td>
            <td>${r.studentId || ''}</td>
            <td>${r.rpType || ''}</td>
            <td>${r.title || ''}</td>
            <td>${r.reason || ''}</td>
            <td>${r.date || ''}</td>
            <td>
                <button class="btn btn-sm btn-info admin-only"
                        onclick="editReward(${r.id}, ${r.studentId || 0}, '${(r.rpType || '').replace(/'/g, '\\\'\')}', '${(r.title || '').replace(/'/g, '\\\'\')}', '${(r.reason || '').replace(/'/g, '\\\'\')}', '${r.date || ''}')">
                    编辑
                </button>
                <button class="btn btn-sm btn-danger admin-only"
                        onclick="deleteReward(${r.id})">删除</button>
            </td>
        </tr>`;
    });
}

async function openRewardCreate() {
    const studentInput = prompt("学生ID：");
    const rpType = prompt("类型（奖/惩）：");
    const title = prompt("标题：");
    const reason = prompt("原因：");
    const date = prompt("日期（YYYY-MM-DD）：");

    if (!studentInput || !rpType) return;

    const studentId = parseInt(studentInput, 10);
    if (isNaN(studentId)) {
        alert('请输入有效的学生ID');
        return;
    }

    fetch(`${API}/rp`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({studentId, rpType, title, reason, date})
    }).then(loadRewards);
}

async function editReward(id, oldStudentId, oldType, oldTitle, oldReason, oldDate) {
    const studentInput = prompt("学生ID：", oldStudentId || '');
    const rpType = prompt("类型：", oldType || '');
    const title = prompt("标题：", oldTitle || '');
    const reason = prompt("原因：", oldReason || '');
    const date = prompt("日期（YYYY-MM-DD）：", oldDate || '');

    if (!studentInput || !rpType) return;

    const studentId = parseInt(studentInput, 10);
    if (isNaN(studentId)) {
        alert('请输入有效的学生ID');
        return;
    }

    fetch(`${API}/rp/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({studentId, rpType, title, reason, date})
    }).then(loadRewards);
}

async function deleteReward(id) {
    if (!confirm("确定删除？")) return;
    await fetch(`${API}/rp/${id}`, {method: "DELETE"});
    loadRewards();
}
