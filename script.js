// Array med namn
let names = ["Olle", "Lisa", "Kalle", "Elin", "Johan", "Linda"];

// Funktion för att rendera listan
function renderList() {
  const nameList = document.getElementById("nameList");
  nameList.innerHTML = "";

  names.forEach((name, index) => {
    const li = document.createElement("li");

    // Namn text
    const nameSpan = document.createElement("span");
    nameSpan.textContent = name;
    nameSpan.className = "name-text";
    li.appendChild(nameSpan);

    // Redigera knapp
    const editBtn = document.createElement("button");
    editBtn.textContent = "Redigera";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => editName(index);
    li.appendChild(editBtn);

    // Ta bort knapp
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Ta bort";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteName(index);
    li.appendChild(deleteBtn);

    nameList.appendChild(li);
  });
}

// Funktion för att lägga till namn
function addName() {
  const nameInput = document.getElementById("nameInput");
  const name = nameInput.value.trim();

  if (name) {
    names.push(name);
    nameInput.value = "";
    renderList();
  } else {
    alert("Vänligen skriv in ett namn!");
  }
}

// Funktion för att ta bort namn
function removeName() {
  const nameInput = document.getElementById("nameInput");
  const name = nameInput.value.trim();

  if (name) {
    const index = names.indexOf(name);
    if (index !== -1) {
      names.splice(index, 1);
      nameInput.value = "";
      renderList();
    } else {
      alert("Namnet finns inte i listan!");
    }
  } else {
    alert("Vänligen skriv in ett namn att ta bort!");
  }
}

// Funktion för att redigera namn
function editName(index) {
  const newName = prompt("Ange nytt namn:", names[index]);

  if (newName !== null && newName.trim() !== "") {
    names[index] = newName.trim();
    renderList();
  }
}

// Funktion för att ta bort namn via index
function deleteName(index) {
  if (confirm(`Är du säker på att du vill ta bort "${names[index]}"?`)) {
    names.splice(index, 1);
    renderList();
  }
}

// Event listeners för knapparna
document.getElementById("addBtn").addEventListener("click", addName);
document.getElementById("removeBtn").addEventListener("click", removeName);

// Låt Enter-tangenten lägga till namn
document.getElementById("nameInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addName();
  }
});

// Rendera listan när sidan laddas
renderList();
