async function loadRewards() {
    let res = await fetch(`${API}/rewards`);
    let data = await res.json();

    let body = document.getElementById("rewardBody");
    body.innerHTML = "";

    data.forEach(r => {
        body.innerHTML += `
        <tr>
            <td>${r.id}</td>
            <td>${r.studentNo}</td>
            <td>${r.studentName}</td>
            <td>${r.type}</td>
            <td>${r.reason}</td>
            <td>${r.date}</td>
            <td>
                <button class="btn btn-sm btn-info admin-only"
                        onclick="editReward(${r.id}, '${r.studentNo}', '${r.type}', '${r.reason}', '${r.date}')">
                    编辑
                </button>
                <button class="btn btn-sm btn-danger admin-only"
                        onclick="deleteReward(${r.id})">删除</button>
            </td>
        </tr>`;
    });
}

function openRewardCreate() {
    const studentNo = prompt("学号：");
    const type = prompt("类型（奖/惩）：");
    const reason = prompt("原因：");
    const date = prompt("日期：");

    if (!studentNo || !type || !reason || !date) return;

    fetch(`${API}/rewards`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({studentNo, type, reason, date})
    }).then(loadRewards);
}

function editReward(id, oldNo, oldType, oldReason, oldDate) {
    const studentNo = prompt("学号：", oldNo);
    const type = prompt("类型：", oldType);
    const reason = prompt("原因：", oldReason);
    const date = prompt("日期：", oldDate);

    if (!studentNo || !type || !reason || !date) return;

    fetch(`${API}/rewards/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({studentNo, type, reason, date})
    }).then(loadRewards);
}

async function deleteReward(id) {
    if (!confirm("确定删除？")) return;
    await fetch(`${API}/rewards/${id}`, {method: "DELETE"});
    loadRewards();
}
