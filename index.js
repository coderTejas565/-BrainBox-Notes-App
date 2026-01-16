let startBtn = document.querySelector("#startBtn");
let heroPage = document.querySelector("#heroPage");
let appPage = document.querySelector("#appPage");
let titleInput = document.querySelector("#titleInput");
let textInput = document.querySelector("#textInput");
let notesList = document.querySelector("#notesList");
let saveBtn = document.querySelector("#saveBtn");
let detailPage = document.querySelector("#detailPage")
let detailTitle = document.querySelector("#detailTitle");
let detailText = document.querySelector("#detailText");
let saveEditBtn = document.querySelector("#saveEditBtn");
let backBtn = document.querySelector("#backBtn");

let notes = [];
let currentNoteIndex = null; 



startBtn.addEventListener("click", function() {
  heroPage.style.display = "none";
  appPage.style.display = "block";

  let savedNotes = localStorage.getItem("notes");

  if(savedNotes){
    notes = JSON.parse(savedNotes);
  }

  displayNotes();
});

function displayNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    let div = document.createElement("div");
    div.classList.add("note-item");
    div.setAttribute("data-index", index);

    div.innerHTML = `
      <div>
        <h3>${note.title}</h3>
        <p>${note.text}</p>
      </div>
      <button class="delete-btn">Delete</button>
    `;

    notesList.appendChild(div);
  });
}

saveBtn.addEventListener("click", function() {
  if(titleInput.value.trim() === "" && textInput.value.trim() === "") {
    return;
  }

  notes.push({
    title: titleInput.value,
    text: textInput.value
  });

  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();

  titleInput.value = "";
  textInput.value = "";
});

notesList.addEventListener("click", function(e) {
  
  // if delete button clicked → STOP here
  if(e.target.classList.contains("delete-btn")) {
    let index = e.target.parentElement.getAttribute("data-index");
    notes.splice(index, 1); 
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
    return; 
  }

  let noteDiv = e.target.closest(".note-item"); 
  if(noteDiv){
    currentNoteIndex = noteDiv.getAttribute("data-index");
    let note = notes[currentNoteIndex];

    // show detail page
    appPage.style.display = "none";
    detailPage.style.display = "block";

    // fill detail page content
  detailTitle.value = note.title;
  detailText.value = note.text;

  }

});


saveEditBtn.addEventListener("click", function(){
  notes[currentNoteIndex].title = detailTitle.value;
  notes[currentNoteIndex].text = detailText.value;

  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();

  detailPage.style.display = "none";
  appPage.style.display = "block";
});



backBtn.addEventListener("click", function() {
  detailPage.style.display = "none";
  appPage.style.display = "block";
});


