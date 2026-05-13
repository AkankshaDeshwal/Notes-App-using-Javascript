const notesContainer = document.querySelector('.notesContainer')
const addNoteButton = document.getElementById('addNoteButton')
let notes = document.querySelectorAll('.inputBox');


function addNote() {
    let inputBox = document.createElement('p');
    let img = document.createElement('img')
    img.src = './images/delete_icon.png';
    inputBox.className = 'inputBox';
    inputBox.setAttribute('contenteditable', 'true')
    inputBox.appendChild(img)
    notesContainer.appendChild(inputBox)
}

function deleteNote(e) {
    if (e.target.tagName === 'IMG'){
        e.target.parentElement.remove();
        updateStorage();
    }
    else if (e.target.tagName === 'P') {
        notes = document.querySelectorAll('.inputBox')
        notes.forEach(note => {
            note.onkeyup = function(){
                updateStorage();
            }
        })
    }
}

function updateStorage() {
    localStorage.setItem('notes', notesContainer.innerHTML);
}

function showPreviousNotes() {
    notesContainer.innerHTML = localStorage.getItem('notes')
}

notesContainer.addEventListener('click', deleteNote);
addNoteButton.addEventListener('click', addNote);

showPreviousNotes();

document.addEventListener('keydown', event => {
    if (event.key == 'Enter'){
        document.execCommand('insertLineBreak');
        event.preventDefault();
    }
})