const students = [
  { id: "2024-0001", name: "Dionne Mapalo", course: "BSIT", year: 2, grade: 1.5 },
  { id: "2024-0002", name: "Clark Mapalo",  course: "BSIT", year: 1, grade: 2.0 },
  { id: "2024-0003", name: "Jeo Ong",       course: "BSIT", year: 3, grade: 1.75 },
  { id: "2024-0004", name: "Gehlee Dangca", course: "BSIT", year: 4, grade: 2.25 }
];


const baseline = students.map(s => ({ ...s }));

let editIndex = null;


const form       = document.getElementById("form");
const formTitle  = document.getElementById("formTitle");
const submitBtn  = document.getElementById("submitBtn");
const cancelBtn  = document.getElementById("cancelBtn");
const message    = document.getElementById("msg");
const ctrlMsg    = document.getElementById("ctrlMsg");
const searchBox  = document.getElementById("search");
const removeId   = document.getElementById("removeId");
const removeBtn  = document.getElementById("removeBtn");
const tbody      = document.getElementById("tbody");
const logList    = document.getElementById("log");

const lockedFields = ["id", "name", "course", "year"];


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

function showCtrl(text = "", ok = false) {
  ctrlMsg.textContent = text;
  ctrlMsg.classList.toggle("ok", ok);
}



// Locate a record by ID. Returns -1 when missing.
function findIndexById(list, id) {
  return list.findIndex(s => s.id === id);
}

// Case-insensitive name filter.
function filterByName(list, query) {
  const q = query.trim().toLowerCase();
  return list.filter(s => s.name.toLowerCase().includes(q));
}

// Returns a sorted COPY. key: "grade" or "name"; dir: "asc" or "desc".
function sortList(list, key, dir) {
  const sign = dir === "desc" ? -1 : 1;
  return [...list].sort((a, b) => {
    if (key === "name") {
      return sign * a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
    }
    return sign * (a[key] - b[key]);
  });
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
        <button class="danger" data-action="remove" data-id="${escapeHtml(student.id)}">Remove</button>
      </td>
    </tr>`;
}

function emptyRow(list, query) {
  const text = list.length
    ? `No student found matching "${escapeHtml(query)}".`
    : "No student records yet. Use the form above to add one.";
  return `<tr><td class="empty" colspan="7">${text}</td></tr>`;
}


function renderTable(list) {
  const query = searchBox.value.trim();
  const q = query.toLowerCase();

  // keep each record's real array index so Edit still points at the right one
  const rows = list
    .map((student, index) => ({ student, index }))
    .filter(({ student }) => student.name.toLowerCase().includes(q))
    .map(({ student, index }) => buildRow(student, index));

  tbody.innerHTML = rows.length ? rows.join("") : emptyRow(list, query);

  if (query && list.length && !rows.length) {
    showCtrl(`Not found: no student name contains "${query}".`);
  } else if (query) {
    showCtrl(`${rows.length} match${rows.length === 1 ? "" : "es"} for "${query}".`, true);
  } else {
    showCtrl();
  }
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
  student.grade = newGrade;
  logAction(`Edited index ${index} (${student.name}): grade ${oldGrade} to ${newGrade}.`);
}

// findIndex locates the record, splice removes it
function removeStudent(id) {
  const index = findIndexById(students, id);

  if (index === -1) {
    logAction(`Remove "${id}": not found (findIndex returned -1). Nothing removed.`);
    showCtrl(`No student with ID "${id}" was found.`);
    return false;
  }

  const [removed] = students.splice(index, 1);
  logAction(
    `Removed "${removed.name}" from index ${index}. ` +
    `Later records shifted down by one. Indexes now run 0 to ${students.length - 1}.`
  );
  return true;
}

function sortStudents(key, dir, label) {
  const sorted = sortList(students, key, dir);
  students.splice(0, students.length, ...sorted);   // reorder the real array in place
  logAction(`Sorted by ${label}.`);
}



form.addEventListener("submit", event => {
  event.preventDefault();
  const record = readForm();

  const duplicate = findIndexById(students, record.id);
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

removeBtn.addEventListener("click", () => {
  const id = removeId.value.trim();
  if (!id) {
    showCtrl("Type a student ID to remove.");
    return;
  }
  const removed = removeStudent(id);
  setAddMode();
  renderTable(students);
  if (removed) {
    removeId.value = "";
    showCtrl(`Removed student "${id}".`, true);
  } else {
    showCtrl(`No student with ID "${id}" was found.`);
  }
});

function wireSort(buttonId, key, dir, label) {
  document.getElementById(buttonId).addEventListener("click", () => {
    setAddMode();                       // indexes change, so leave edit mode
    sortStudents(key, dir, label);
    renderTable(students);
    showCtrl(`Sorted by ${label}.`, true);
  });
}
wireSort("sortGradeAsc",  "grade", "asc",  "grade, ascending");
wireSort("sortGradeDesc", "grade", "desc", "grade, descending");
wireSort("sortNameAsc",   "name",  "asc",  "name, A-Z");

tbody.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.action === "edit") {
    setEditMode(Number(button.dataset.index));
  } else {
    const removed = removeStudent(button.dataset.id);
    setAddMode();
    renderTable(students);
    if (removed) showCtrl(`Removed student "${button.dataset.id}".`, true);
  }
});



function runTests() {
  const data = baseline.map(s => ({ ...s }));    // fresh copy each run
  const names = list => list.map(s => s.name).join(", ") || "(none)";
  const grades = list => list.map(s => s.grade).join(", ");

  const searchMissing = filterByName(data, "zzz");
  const removeExisting = findIndexById(data, "2024-0003");
  const removeMissing = findIndexById(data, "9999-0000");

  const tests = [
    { name: "Search: existing value", input: "mapalo",
      expected: "Dionne Mapalo, Clark Mapalo", actual: names(filterByName(data, "mapalo")) },
    { name: "Search: case-insensitive", input: "JEO",
      expected: "Jeo Ong", actual: names(filterByName(data, "JEO")) },
    { name: "Search: missing value", input: "zzz",
      expected: "(none) -> not-found message", actual: names(searchMissing) + (searchMissing.length ? "" : " -> not-found message") },
    { name: "Remove: existing ID", input: "2024-0003",
      expected: "findIndex = 2", actual: "findIndex = " + removeExisting },
    { name: "Remove: missing ID", input: "9999-0000",
      expected: "findIndex = -1, nothing removed", actual: "findIndex = " + removeMissing + (removeMissing === -1 ? ", nothing removed" : "") },
    { name: "Sort: grade ascending", input: "grade ↑",
      expected: "1.5, 1.75, 2, 2.25", actual: grades(sortList(data, "grade", "asc")) },
    { name: "Sort: grade descending", input: "grade ↓",
      expected: "2.25, 2, 1.75, 1.5", actual: grades(sortList(data, "grade", "desc")) },
    { name: "Sort: name alphabetical", input: "name A-Z",
      expected: "Clark Mapalo, Dionne Mapalo, Gehlee Dangca, Jeo Ong", actual: names(sortList(data, "name", "asc")) }
  ];

  const body = document.getElementById("testBody");
  body.innerHTML = tests.map(t => {
    const pass = t.expected === t.actual;
    return `<tr>
      <td>${escapeHtml(t.name)}</td>
      <td>${escapeHtml(t.input)}</td>
      <td>${escapeHtml(t.expected)}</td>
      <td>${escapeHtml(t.actual)}</td>
      <td class="${pass ? "pass" : "fail"}">${pass ? "PASS" : "FAIL"}</td>
    </tr>`;
  }).join("");
  document.getElementById("testTable").hidden = false;
}

document.getElementById("runTestsBtn").addEventListener("click", runTests);


renderTable(students);