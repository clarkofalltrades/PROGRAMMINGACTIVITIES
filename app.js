// 1. trace checks
function traceA() {
  let sum = 0;
  for (let i = 1; i <= 4; i++) { sum += i; }
  document.getElementById("traceA").textContent = "Code result: sum = " + sum;
}
function traceB() {
  let n = 20, steps = 0;
  while (n > 1) { n = Math.floor(n / 2); steps++; }
  document.getElementById("traceB").textContent = "Code result: n = " + n + ", steps = " + steps;
}
function traceC() {
  let x = 7, runs = 0;
  do { x -= 3; runs++; } while (x > 0);
  document.getElementById("traceC").textContent = "Code result: x = " + x + ", runs = " + runs;
}

// 2. three loop forms 
function runLoopExercises() {
  const out = document.getElementById("loopOut");
  out.innerHTML = "";
  const add = t => { const li = document.createElement("li"); li.textContent = t; out.appendChild(li); };

  // for: known count
  const squares = [];
  for (let i = 1; i <= 5; i++) { squares.push(i * i); }
  add("for: first 5 squares = " + squares.join(", "));

  // while: unknown count, condition-driven
  let v = 100, halvings = 0;
  while (v >= 1) { v = v / 2; halvings++; }
  add("while: 100 halved " + halvings + " times before dropping below 1");

  // do...while: must run at least once
  let attempt = 0;
  do { attempt++; } while (attempt * attempt < 50);
  add("do...while: smallest attempt with attempt² ≥ 50 is " + attempt);
}

// 3 & 4. multiplication table
function buildTable() {
  const n = Number(document.getElementById("mtNum").value);
  const max = Number(document.getElementById("mtMax").value);
  const out = document.getElementById("mtOut");
  if (!Number.isFinite(n) || !Number.isInteger(max) || max < 1 || max > 100) {
    out.textContent = "Please enter a number and an 'up to' value between 1 and 100.";
    return;
  }
  let html = "<table><tr><th>×</th><th>Result</th></tr>";
  for (let i = 1; i <= max; i++) {
    html += "<tr>";
    for (let col = 0; col < 2; col++) {          // nested loop builds the cells
      html += col === 0 ? "<td>" + n + " × " + i + "</td>" : "<td>" + (n * i) + "</td>";
    }
    html += "</tr>";
  }
  html += "</table>";
  out.innerHTML = html;
}
buildTable();

// 5. records 
const records = [
  { id: 1, name: "Ana Reyes",   course: "BSIT", grade: 92 },
  { id: 2, name: "Ben Santos",  course: "BSCS", grade: 85 },
  { id: 3, name: "Cara Lim",    course: "BSIT", grade: 78 }
];
(function renderRecords() {
  const out = document.getElementById("recOut");
  const ul = document.createElement("ul");
  for (let i = 0; i < records.length; i++) {
    const r = records[i];
    const li = document.createElement("li");
    li.textContent = "#" + r.id + " " + r.name + " - " + r.course + " (grade " + r.grade + ")";
    ul.appendChild(li);
  }
  out.appendChild(ul);
})();

//  6. debugging 
function fixInfinite() {
  const shown = [];
  let i = 0;
  while (i < 5) { shown.push(i); i++; }
  document.getElementById("dbg1").textContent = shown.join(", ");
}
function fixOffByOne() {
  const fruits = ["apple", "banana", "cherry"];
  const bad = [], good = [];
  for (let i = 0; i <= fruits.length; i++) { bad.push(String(fruits[i])); }   // extra "undefined"
  for (let i = 0; i < fruits.length; i++) { good.push(fruits[i]); }
  document.getElementById("dbg2a").textContent = bad.join(", ");
  document.getElementById("dbg2b").textContent = good.join(", ");
}