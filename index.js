const API_URL = "http://localhost:3000/students";

const table = document.getElementById("students-table");
const form = document.getElementById("student-form");
const message = document.getElementById("message");

async function getStudents() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Не вдалося отримати список");
    const students = await response.json();
    renderStudents(students);
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

function renderStudents(students) {
  table.innerHTML = "";

  students.forEach(function (student) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${student.email}</td>
      <td>
        <button onclick="updateStudent(${student.id})">Оновити</button>
        <button onclick="deleteStudent(${student.id})">Видалити</button>
      </td>
    `;
    table.appendChild(row);
  });
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    age: Number(document.getElementById("age").value),
    course: document.getElementById("course").value,
    email: document.getElementById("email").value,
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
    if (!response.ok) throw new Error("Не вдалося додати студента");
    form.reset();
    message.textContent = "Студента додано";
    getStudents();
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
});

async function updateStudent(id) {
  const name = prompt("Введіть нове ім'я студента:");
  if (name === null || name.trim() === "") return;
  const age = prompt("Введіть новий вік:");
  if (age === null || age.trim() === "") return;
  const course = prompt("Введіть новий курс:");
  if (course === null || course.trim() === "") return;
  const email = prompt("Введіть новий email:");
  if (email === null || email.trim() === "") return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age: Number(age), course, email }),
    });
    if (!response.ok) throw new Error("Не вдалося оновити дані");
    message.textContent = "Дані студента оновлено";
    getStudents();
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

async function deleteStudent(id) {
  if (!confirm("Видалити цього студента?")) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Не вдалося видалити студента");
    message.textContent = "Студента видалено";
    getStudents();
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

getStudents();
