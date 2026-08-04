const students = [
  { book: "2608M02", roll: 1, name: "Gond Akash", class: "1", maths: 17 },
  { book: "2608M10", roll: 2, name: "Gond Jyoti", class: "4", maths: 35 },
  { book: "2608M09", roll: 3, name: "Kushawa Raushan", class: "2", maths: 19 },
  { book: "2608M03", roll: 4, name: "Maurya Aashta", class: "4", maths: 30 },
  { book: "2608M07", roll: 5, name: "Nayak Gudli", class: "6", maths: 27 },
  { book: "2608M16", roll: 6, name: "Pasi Badal", class: "6", maths: 17 },
  { book: "2608M01", roll: 7, name: "Pasi Chand", class: "7", maths: 8 },
  { book: "2608M15", roll: 8, name: "Pasi Ritik", class: "4", maths: 10 },
  { book: "2608M06", roll: 9, name: "Safi Madhav", class: "7", maths: 15 },
  { book: "2608M14", roll: 11, name: "Singh Komal", class: "3", maths: 37 },
  { book: "2608M04", roll: 12, name: "Singh Neha", class: "4", maths: 19 },
  { book: "2608M12", roll: 13, name: "Singh Ritu", class: "2", maths: 8 },
  { book: "2608M11", roll: 14, name: "Singh Shivani", class: "5", maths: 34 },
  { book: "2608M08", roll: 15, name: "Verma Aashi", class: "4", maths: 10 },
  { book: "2608M13", roll: 16, name: "Yadav Nandani", class: "1", maths: 11 },
  { book: "2608M05", roll: 18, name: "Safi Tulsi", class: "6", maths: 5 }
];
function checkResult() {

  const book = document.getElementById("answerbooknumber").value.trim().toUpperCase();
  const result = document.getElementById("result");

  const student = students.find(s => s.book.toUpperCase() === book);

  if (!student) {
    result.innerHTML = `
      <div class="result-card">
        <h2 style="color:red;">❌ Result Not Found</h2>
        <p>Please enter a valid Answer Book Number.</p>
      </div>
    `;
    return;
  }

  const percentage = ((student.maths / 50) * 100).toFixed(2);

  let status = student.maths >= 17 ? "✅ PASS" : "❌ FAIL";

  let performance = "";
  let color = "";
  let remark = "";

  if (student.maths >= 40) {
    performance = "🌟 Excellent";
    color = "green";
    remark = "Outstanding Performance";
  } else if (student.maths >= 30) {
    performance = "👍 Very Good";
    color = "#2563eb";
remark = "Keep it up!";
  } else if (student.maths >= 20) {
    performance = "🙂 Good";
    color = "orange";
    remark = "Can do better.";
  } else {
    performance = "😔 Needs Improvement";
    color = "red";
    remark = "Practice more.";
  }

  const sorted = [...students].sort((a, b) => b.maths - a.maths);

  let rank = 1;

  for (let i = 0; i < sorted.length; i++) {

    if (sorted[i].book === student.book) break;

    if (sorted[i].maths > student.maths) {
      rank++;
    }

  }

  let medal = "";
    if (rank === 1) {
    medal = "🥇 Gold Medal 🏆";
  } else if (rank === 2) {
    medal = "🥈 Silver Medal";
  } else if (rank === 3) {
    medal = "🥉 Bronze Medal";
  } else {
    medal = "🎖 Participant";
  }

  let topper = "";

  if (rank === 1) {
    topper = `
      <div style="
      background:gold;
      color:black;
      padding:10px;
      border-radius:10px;
      text-align:center;
      font-weight:bold;
      margin-bottom:15px;">
      🏆 Congratulations! You are the Topper 🏆
      </div>
    `;
  }

  result.innerHTML = `

  <div class="result-card">

    ${topper}

    <h2>📚 Mathematics Examination Result</h2>

    <p><b>Student Name :</b> ${student.name}</p>

    <p><b>Roll Number :</b> ${student.roll}</p>

    <p><b>Class :</b> ${student.class}</p>

    <p><b>Answer Book No. :</b> ${student.book}</p>

    <hr>

    <p><b>Mathematics :</b> ${student.maths} / 50</p>

    <p><b>Percentage :</b> ${percentage}%</p>

    <p><b>Status :</b> ${status}</p>

    <p><b>Rank :</b> ${rank} / ${students.length}</p>

    <p><b>Medal :</b> ${medal}</p>

    <p>
      <b>Performance :</b>
      <span style="color:${color};font-weight:bold;">
      ${performance}
      </span>
    </p>

    <p><b>Teacher's Remark :</b> ${remark}</p>

    <div class="progress">
      <div class="progress-bar"
      style="width:${percentage}%;">
      ${percentage}%
      </div>
    </div>

    <br>

    <button onclick="window.print()">
      🖨️ Print Result
    </button>

  </div>

  `;
}
function checkResult() {

  const book = document
    .getElementById("answerbooknumber")
    .value
    .trim()
    .toUpperCase();

  const result = document.getElementById("result");

  const student = students.find(
    s => s.book.toUpperCase() === book
  );

  if (!student) {
    result.innerHTML = `
      <div class="result-card">
        <h2 style="color:red;">❌ Result Not Found</h2>
        <p>Please enter a valid Answer Book Number.</p>
      </div>
    `;
    return;
  }

  const percentage = ((student.maths / 50) * 100).toFixed(2);

  const status =
    student.maths >= 17 ? "✅ PASS" : "❌ FAIL";

  let performance = "";
  let color = "";
  let remark = "";

  if (student.maths >= 40) {
    performance = "🌟 Excellent";
    color = "green";
    remark = "Outstanding Performance";
  }
  else if (student.maths >= 30) {
    performance = "👍 Very Good";
    color = "blue";
    remark = "Very Good Work";
  }
  else if (student.maths >= 20) {
    performance = "🙂 Good";
    color = "orange";
    remark = "Keep Practicing";
  }
  else {
    performance = "😔 Needs Improvement";
    color = "red";
    remark = "Practice More";
  }

  const sortedStudents = [...students].sort(
    (a, b) => b.maths - a.maths
  );

  let rank = 1;

  for (let i = 0; i < sortedStudents.length; i++) {

    if (sortedStudents[i].book === student.book) {
      break;
    }

    if (sortedStudents[i].maths > student.maths) {
      rank++;
    }

  }

  let medal = "";

  if (rank === 1) {
    medal = "🥇 Gold Medal";
  }
  else if (rank === 2) {
    medal = "🥈 Silver Medal";
  }
  else if (rank === 3) {
    medal = "🥉 Bronze Medal";
  }
  else {
    medal = "🎖 Participant";
  }
    let topper = "";

  if (rank === 1) {
    topper = `
      <div style="
        background:linear-gradient(90deg,#FFD700,#FFA500);
        color:#000;
        padding:12px;
        border-radius:10px;
        text-align:center;
        font-weight:bold;
        margin-bottom:15px;
        font-size:18px;">
        🏆 CONGRATULATIONS! YOU ARE THE TOPPER 🏆
      </div>
    `;
  }

  result.innerHTML = `
    <div class="result-card">

      ${topper}

      <h2>📚 Mathematics Examination Result</h2>

      <p><b>👨 Student Name :</b> ${student.name}</p>
      <p><b>🆔 Roll Number :</b> ${student.roll}</p>
      <p><b>🏫 Class :</b> ${student.class}</p>
      <p><b>📖 Answer Book :</b> ${student.book}</p>

      <hr>

      <p><b>📝 Mathematics :</b> ${student.maths} / 50</p>

      <div class="progress">
        <div class="progress-bar" style="width:${percentage}%;">
          ${percentage}%
        </div>
      </div>

      <br>

      <p><b>📊 Percentage :</b> ${percentage}%</p>

      <p><b>🏅 Rank :</b> ${rank} / ${students.length}</p>

      <p><b>🎖 Medal :</b> ${medal}</p>

      <p><b>📌 Status :</b> ${status}</p>

      <p>
        <b>⭐ Performance :</b>
        <span style="
          color:${color};
          font-weight:bold;
          font-size:18px;">
          ${performance}
        </span>
      </p>

      <p><b>👨‍🏫 Teacher's Remark :</b> ${remark}</p>

    </div>
  `;
}  