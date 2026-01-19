const students = [
  { name: "Rahul " },
  { name: "o'zim" },
  { name: "Sawa" },
  { name: "dunyo guzali Dilshod🥰" },
  { name: "Alfa 🔁 kamron" },
  { name: "Shorat " },
  { name: "Maftunabek" },
  { name: "0.5" },
  { name: "Mar  --  jon" }
];

const studentsList = document.getElementById("studentsList");
const searchInput = document.getElementById("search");
const addBtn = document.getElementById("addStudent");

function renderStudents(list) {
  studentsList.innerHTML = "";
  list.forEach(student => {
    const div = document.createElement("div");
    div.className = "student";

    const name = document.createElement("span");
    name.textContent = student.name;

    div.appendChild(name);
    studentsList.appendChild(div);
  });
}

renderStudents(students);

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(value)
  );
  renderStudents(filtered);
});

addBtn.addEventListener("click", () => {
    window.location.href = "";
});
