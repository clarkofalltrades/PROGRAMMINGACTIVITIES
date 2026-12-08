
const students = [
  { id: "2024-0001", name: "Dionne Mapalo",      course: "BSIT", year: 2, grade: 1.5 },
  { id: "2024-0002", name: "Clark Mapalo",     course: "BSIT", year: 1, grade: 2.0 },
  { id: "2024-0003", name: "Jeo Ong",  course: "BSIT", year: 3, grade: 1.75 },
  { id: "2024-0004", name: "Gehlee Dangca", course: "BSIT", year: 4, grade: 2.25 },
  
];


let editIndex = null;


const form       = document.getElementById("form");
const formTitle  = document.getElementById("formTitle");
const submitBtn  = document.getElementById("submitBtn");
const cancelBtn  = document.getElementById("cancelBtn");
const message    = document.getElementById("msg");
const searchBox  = document.getElementById("search");
const tbody      = document.getElementById("tbody");
const logList    = document.getElementById("log");


const lockedFields = ["id", "name", "course", "year"];

/* ---------- Helpers ---------- */
function field(name) {
  return document.getElementById(name);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function logAction(text) {
  const item = document.createElement("li");
  item.textContent = text;
  logList.prepend(item);
}

function showMessage(text = "") {
  message.textContent = text;
}


function buildRow(student, index) {
  return `
    <tr>
      <td class="idx">${index}</td>
      <td>${escapeHtml(student.id)}</td>
      <td>${escapeHtml(student.name)}</td>
      <td>${escapeHtml(student.course)}</td>
      <td>${student.year}</td>
      <td>${student.grade.toFixed(2)}</td>
      <td class="actions">
        <button class="ghost" data-action="edit" data-index="${index}">Edit</button>
        <button class="danger" data-action="remove" data-index="${index}">Remove</button>
      </td>
    </tr>`;
}

function emptyRow(list) {
  const text = list.length
    ? "No students match that name."
    : "No student records yet. Use the form above to add one.";
  return `<tr><td class="empty" colspan="7">${text}</td></tr>`;
}


function renderTable(list) {
  const query = searchBox.value.trim().toLowerCase();

  const rows = list
    .map((student, index) => ({ student, index }))
    .filter(({ student }) => student.name.toLowerCase().includes(query))
    .map(({ student, index }) => buildRow(student, index));

  tbody.innerHTML = rows.length ? rows.join("") : emptyRow(list);
}


function setAddMode() {
  editIndex = null;
  lockedFields.forEach(name => (field(name).disabled = false));
  form.reset();
  formTitle.textContent = "Add a student";
  submitBtn.textContent = "Add";
  cancelBtn.hidden = true;
}

function setEditMode(index) {
  const student = students[index];
  editIndex = index;

  for (const key in student) {
    field(key).value = student[key];
  }
  lockedFields.forEach(name => (field(name).disabled = true));

  formTitle.textContent = `Edit Grade of ${student.name} (index ${index})`;
  submitBtn.textContent = "Save Grade";
  cancelBtn.hidden = false;
  field("grade").focus();
}

function readForm() {
  return {
    id: field("id").value.trim(),
    name: field("name").value.trim(),
    course: field("course").value.trim(),
    year: Number(field("year").value),
    grade: Number(field("grade").value)
  };
}


function addStudent(record) {
  students.push(record);
  logAction(`Added "${record.name}" at index ${students.length - 1}. Length is now ${students.length}.`);
}

function editGrade(index, newGrade) {
  const student = students[index];
  const oldGrade = student.grade;
  student.grade = newGrade; // changes one property of the chosen record
  logAction(`Edited index ${index} (${student.name}): grade ${oldGrade} to ${newGrade }.`);
}

function removeStudent(index) {
  const [removed] = students.splice(index, 1);
  logAction(
    `Removed "${removed.name}" from index ${index}. ` +
    `Later records shifted down by one. Indexes now run 0 to ${students.length - 1}.`
  );
}


form.addEventListener("submit", event => {
  event.preventDefault();
  const record = readForm();

  const duplicate = students.findIndex(s => s.id === record.id);
  if (duplicate !== -1 && duplicate !== editIndex) {
    showMessage("That student ID already exists. Use a different ID.");
    return;
  }

  if (editIndex === null) {
    addStudent(record);
  } else {
    editGrade(editIndex, record.grade);
  }

  showMessage();
  setAddMode();
  renderTable(students);
});

cancelBtn.addEventListener("click", () => {
  showMessage();
  setAddMode();
});

searchBox.addEventListener("input", () => renderTable(students));


tbody.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const index = Number(button.dataset.index);

  if (button.dataset.action === "edit") {
    setEditMode(index);
  } else {
    removeStudent(index);
    setAddMode();
    renderTable(students);
  }
});


renderTable(students);