async function search() {
    const sno = document.getElementById("sno").value.trim();
    const result = document.getElementById("result");
    result.innerHTML = "";

    if (!sno) {
        alert("请输入学号");
        return;
    }

    try {
        // ===== 查询学生基本信息 =====
        let studentRes = await fetch(`${API}/view/student?sno=${sno}`);
        let student = await studentRes.json();

        if (!student || !student.studentNo) {
            result.innerHTML = `<div class="text-danger">未找到该学号的学生信息</div>`;
            return;
        }

        // ===== 查询成绩 =====
        let gradesRes = await fetch(`${API}/transcript/${sno}`);
        let grades = gradesRes.ok ? await gradesRes.json() : [];
        if (!Array.isArray(grades)) grades = [];

        let gradeListHtml = grades.length > 0
            ? grades.map(g =>
                `<li>${g.term} — ${g.courseName}：${g.score}</li>`
            ).join("")
            : `<li class="text-muted">暂无成绩记录</li>`;

        // ===== 输出信息 =====
        result.innerHTML = `
            <h4>学生基本信息</h4>
            <div>学号：${student.studentNo}</div>
            <div>姓名：${student.studentName}</div>
            <div>班级：${student.className}</div>
            <div>专业：${student.majorName}</div>
            <div>院系：${student.deptName}</div>

            <h4 class="mt-4">成绩明细</h4>
            <ul>${gradeListHtml}</ul>
        `;
    } catch (err) {
        result.innerHTML = `<div class="text-danger">查询失败，请检查后端服务</div>`;
    }
}
