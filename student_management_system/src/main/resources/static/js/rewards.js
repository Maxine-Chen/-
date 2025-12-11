async function loadRewards() {
    let res = await fetch(`${API}/rp`);
    let data = await res.json();

    let body = document.getElementById("rewardBody");
    body.innerHTML = "";

    data.forEach(r => {
        // show studentId or if backend returns studentNo/studentName show them
        const studentDisplay = r.studentName ? `${r.studentName} (${r.studentId || ''})` : (r.studentId || '');
        const typeDisplay = r.rpType || '';
        const titleDisplay = r.title || '';
        body.innerHTML += `
        <tr>
            <td>${r.id}</td>
            <td>${studentDisplay}</td>
            <td>${typeDisplay}</td>
            <td>${titleDisplay}</td>
            <td>${r.reason || ''}</td>
            <td>${r.date || ''}</td>
            <td>
                <button class="btn btn-sm btn-info admin-only"
                        onclick="editReward(${r.id}, '${r.studentId || ''}', '${r.rpType || ''}', '${r.title || ''}', '${r.reason || ''}', '${r.date || ''}')">
                    编辑
                </button>
                <button class="btn btn-sm btn-danger admin-only"
                        onclick="deleteReward(${r.id})">删除</button>
            </td>
        </tr>`;
    });
}

// helper: resolve studentNo (string) to studentId by calling students/byNo
async function resolveStudentId(input) {
    if (!input) return null;
    // if it's numeric id already, return as integer
    if (/^\d+$/.test(String(input))) return parseInt(input, 10);
    // otherwise treat as studentNo and try to fetch
    try {
        const r = await fetch(`${API}/students/byNo/${encodeURIComponent(input)}`);
        if (!r.ok) return null;
        const stu = await r.json();
        return stu && stu.id ? stu.id : null;
    } catch (e) {
        return null;
    }
}

async function openRewardCreate() {
    const studentInput = prompt("学号或学生ID：");
    const rpType = prompt("类型（奖/惩）：");
    const title = prompt("标题：");
    const reason = prompt("原因：");
    const date = prompt("日期（YYYY-MM-DD）：");

    if (!studentInput || !rpType || !reason || !date) return;

    const studentId = await resolveStudentId(studentInput);
    if (!studentId) { alert('无法解析学生，请输入正确的学号或ID'); return; }

    fetch(`${API}/rp`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({studentId, rpType, title, reason, date})
    }).then(loadRewards);
}

async function editReward(id, oldStudentId, oldType, oldTitle, oldReason, oldDate) {
    const studentInput = prompt("学号或学生ID：", oldStudentId || '');
    const rpType = prompt("类型：", oldType || '');
    const title = prompt("标题：", oldTitle || '');
    const reason = prompt("原因：", oldReason || '');
    const date = prompt("日期（YYYY-MM-DD）：", oldDate || '');

    if (!studentInput || !rpType || !reason || !date) return;

    const studentId = await resolveStudentId(studentInput);
    if (!studentId) { alert('无法解析学生，请输入正确的学号或ID'); return; }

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
