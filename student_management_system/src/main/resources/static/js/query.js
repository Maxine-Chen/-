async function search() {
    const sno = document.getElementById("sno").value.trim();

    let studentRes = await fetch(`${API}/view/students?sno=${sno}`);
    let student = await studentRes.json();

    let gradesRes = await fetch(`${API}/transcript/${sno}`);
    let grades = await gradesRes.json();

    document.getElementById("result").innerHTML = `
        <h4>学生基本信息</h4>
        姓名：${student.studentName}<br>
        班级：${student.className}<br>
        专业：${student.majorName}<br>
        院系：${student.deptName}<br>

        <h4 class="mt-3">成绩明细</h4>
        <ul>
            ${grades.map(g => `<li>${g.term} - ${g.courseName}: ${g.score}</li>`).join("")}
        </ul>
    `;
}
