const noteInput = document.getElementById("note-input");
const btn = document.getElementById("save-btn");
const notesContainer = document.getElementById("notes-container");
const searchInput = document.getElementById("search-input");

const notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNote() {
  const text = noteInput.value.trim();

  if (text === "") return;

  notes.push(text);
  noteInput.value = "";
  localStorage.setItem("notes", JSON.stringify(notes));
  render();
}

function render(notesToRender = notes) {
  notesContainer.innerHTML = "";
  notesToRender.forEach((note, index) => {
    const gradients = [
  "linear-gradient(135deg, #f093fb, #f5576c)",
  "linear-gradient(135deg, #4facfe, #00f2fe)",
  "linear-gradient(135deg, #43e97b, #38f9d7)",
  "linear-gradient(135deg, #fa709a, #fee140)",
  "linear-gradient(135deg, #a18cd1, #fbc2eb)",
  "linear-gradient(135deg, #fda085, #f6d365)",
];

// render function mein add karo
const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

    const noteCard = document.createElement("div");
    noteCard.classList.add("note-card");
    noteCard.style.background = randomGradient;

    const noteText = document.createElement("span");
    noteText.innerHTML = note;

    const btnDiv = document.createElement("div");
    btnDiv.classList.add("btn-div");

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
      const originalIndex = notes.indexOf(note);
      notes.splice(originalIndex, 1);
      localStorage.setItem("notes", JSON.stringify(notes));
      render();
    });

    const editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit your note:", note);
      if (newText !== null && newText.trim() !== "") {
        const originalIndex = notes.indexOf(note);
        notes[originalIndex] = newText.trim();
        localStorage.setItem("notes", JSON.stringify(notes));
        render();
      }
    });

    btnDiv.appendChild(deleteBtn);
    btnDiv.appendChild(editBtn);

    noteCard.appendChild(noteText);
    noteCard.appendChild(btnDiv);
    notesContainer.appendChild(noteCard);
  });
}

btn.addEventListener("click", saveNote);
render();

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.trim().toLowerCase();
  const filteredNotes = notes.filter((note) =>
    note.toLowerCase().includes(searchText),
  );
  render(filteredNotes);
});
