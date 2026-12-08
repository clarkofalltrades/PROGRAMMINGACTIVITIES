// 1. IN HERE ARE THE DATA (arrays and objects)
const subjects = ["Mathematics", "English", "Science", "History", "Computer Programming"];

const student = {
  name: "Clarionne Mapalo",
  studentId: "2026-0703",
  course: "BS Information Technology",
  yearLevel: "1st Year"
};

// 2. IT RENDER FUNCTIONS (draw the data on the page)
function renderSubjects() {
  const list = document.getElementById("subjectList");
  list.innerHTML = "";                       // clear the old list first

  for (let i = 0; i < subjects.length; i++) {
    const li = document.createElement("li");
    li.className = "subject-item";
    li.textContent = subjects[i];
    list.appendChild(li);
  }
}

function renderProfile() {
  const box = document.getElementById("profile");
  box.innerHTML = "";                        // clear the old profile first

  const labels = {
    name: "Name",
    studentId: "Student ID",
    course: "Course",
    yearLevel: "Year level"
  };

  for (const key in student) {
    const line = document.createElement("p");
    line.className = "profile-line";

    const label = document.createElement("span");
    label.className = "profile-label";
    label.textContent = labels[key] + ": ";

    const value = document.createElement("span");
    value.className = "profile-value";
    value.textContent = student[key];

    line.append(label, value);
    box.appendChild(line);
  }
}

// 3. BUTTONS
document.getElementById("changeSubjectBtn").addEventListener("click", function () {
  subjects[2] = "Web Development";           // change one array element
  renderSubjects();                          // re-render the list
});

document.getElementById("updateProfileBtn").addEventListener("click", function () {
  student.yearLevel = "2nd Year";            // update one object property
  renderProfile();                           // re-render the profile
});

// 4. IT SHOWS EVERYTHING WHEN THE PAGE FIRST LOADS
renderSubjects();
renderProfile();