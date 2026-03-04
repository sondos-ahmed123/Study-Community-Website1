const staticAccounts = {
  "inst1@gmail.com": { password: "inst123", role: "Instructor", rate: 4.5 },
  "inst2@gmail.com": { password: "inst456", role: "Instructor", rate: 2.8 },
  "super1@gmail.com": { password: "super123", role: "Supervisor" },
};

let log = document.getElementById("loginBtn");
let reg = document.getElementById("registerBtn");
let logf = document.getElementById("loginForm");
let regf = document.getElementById("registerForm");

if (log && reg) {
  log.addEventListener("click", () => {
    logf.style.display = "flex";
    regf.style.display = "none";
    document.querySelector(".auth-container").style.display = "none";
  });
  reg.addEventListener("click", () => {
    regf.style.display = "flex";
    logf.style.display = "none";
    document.querySelector(".auth-container").style.display = "none";
  });
}

if (regf) {
  regf.addEventListener("submit", function (x) {
    x.preventDefault();
    let pass = document.getElementById("regPass").value;
    let email = document.getElementById("eReg").value;
    if (pass !== document.getElementById("confirmpass").value) {
      alert("Confirm password does not match!");
      return;
    }
    localStorage.setItem(
      "user_" + email,
      JSON.stringify({ email: email, password: pass, role: "Student" }),
    );
    alert("Account created!");
    window.location.assign("Student/StudentDashboard.html");
  });
}

if (logf) {
  logf.addEventListener("submit", function (x) {
    x.preventDefault();
    let email = document.getElementById("eLog").value;
    let pass = document.getElementById("logPass").value;
    if (staticAccounts[email] && staticAccounts[email].password === pass) {
      window.location.href =
        staticAccounts[email].role === "Supervisor"
          ? "Supervisior/supervisor.html"
          : "Instructor/Instructor.html";
      return;
    }
    let user = JSON.parse(localStorage.getItem("user_" + email));
    if (user && user.password === pass) window.location.assign("Student/StudentDashboard.html");
    else alert("Check your email or password!");
  });
}

function displayStudents() {
  const studentContainer = document.getElementById("Studentssec");
  if (!studentContainer) return;

  studentContainer.innerHTML = "<h2>Students Overview</h2>";
  let totalGrades = 0;
  let count = 0;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("user_")) {
      const user = JSON.parse(localStorage.getItem(key));
      if (user.role === "Student") {
        count++;
        const grade = 55;
        totalGrades += grade;

        const div = document.createElement("div");
        div.className = "student-card";
        let status =
          grade < 60 ? "<b style='color:red'> [Low Average!]</b>" : "";
        div.innerHTML = `<p>Email: ${user.email}</p> <p>Grade: ${grade}% ${status}</p>`;
        studentContainer.appendChild(div);
      }
    }
  }
  if (document.getElementById("studentCount")) {
    document.getElementById("studentCount").innerText = count;
  }

  if (count > 0) {
    const avg = totalGrades / count;
    const headerDiv = document.createElement("div");
    headerDiv.innerHTML = `<h3>Global Average: ${avg.toFixed(1)}%</h3> <hr>`;
    studentContainer.prepend(headerDiv);
  }
}

function displayInstructors() {
  let instructorsec = document.getElementById("Instructorssec");
  if (!instructorsec) return;

  instructorsec.innerHTML = "<h2>Instructors Overview</h2>";
  let instCount = 0;

  for (let email in staticAccounts) {
    let data = staticAccounts[email];
    if (data.role === "Instructor") {
      instCount++;
      let div = document.createElement("div");
      div.className = "instructor-card";
      let actionBtn =
        data.rate < 3
          ? `<button onclick="alert('Warning sent to ${email}')" style="background-color:red; color:white;">Send Warning</button>`
          : "";

      div.innerHTML = `<p>Instructor: ${email} | Rate: ${data.rate} </p> ${actionBtn} <hr>`;
      instructorsec.appendChild(div);
    }
  }
  if (document.getElementById("instructorCount")) {
    document.getElementById("instructorCount").innerText = instCount;
  }
}

function displayCourses() {
  let coursessec = document.getElementById("coursessec");
  if (!coursessec) return;
  coursessec.innerHTML = "<h2>Courses Overview</h2> <p>Active Courses: 12</p>";
}

function showSection(id,Button) {
  const sections = ["Studentssec", "Instructorssec", "coursessec"];
  sections.forEach((s) => {
    let target = document.getElementById(s);
    if (target) target.style.display = "none";
    
  });
  
  let active = document.getElementById(id);
  if (active) active.style.display = "block";

    document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.remove("text-blue-600", "border-b-2", "border-blue-600", "pb-1");
  });

  
  Button.classList.add("text-blue-600", "border-b-2", "border-blue-600", "pb-1");
}

window.onload = function () {
  displayStudents();
  displayInstructors();
  displayCourses();
};
