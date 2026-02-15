const fs = require("fs/promises");
const path = require("path");
const chalk = require("chalk");

const notesPath = path.join(__dirname, "db.json");

async function addNote(title) {
  const notesJSON = await fs.readFile(notesPath, { encoding: "utf-8" });
  const notes = JSON.parse(notesJSON);

  const note = {
    title,
    id: Date.now().toString(),
  };

  notes.push(note);

  await fs.writeFile(notesPath, JSON.stringify(notes));
  console.log(chalk.bgGreen("Note was added!"));
}

async function removeNote(id) {
  const notesJSON = await fs.readFile(notesPath, { encoding: "utf-8" });
  let notes = JSON.parse(notesJSON);

  notes = notes.filter((n) => n.id !== id);

  await fs.writeFile(notesPath, JSON.stringify(notes));
  console.log(chalk.bgRed("Note was deleted!"));
}

async function updateNote(updatedNote) {
  const notes = await getNotes();

  const newNotes = notes.map((note) => {
    if (note.id === updatedNote.id) {
      note.title = updatedNote.title;
    }
  });

  await fs.writeFile(notesPath, JSON.stringify(notes));
  console.log(chalk.bgYellow(`Note has been updated.`));
}

async function getNotes() {
  const notesJSON = await fs.readFile(notesPath, { encoding: "utf-8" });
  const notes = JSON.parse(notesJSON);

  return Array.isArray(notes) ? notes : [];
}

async function printNotes() {
  const notes = await getNotes();

  console.log(chalk.bgBlue("Here is the list of notes:"));
  notes.forEach((note) => {
    console.log(chalk.blue(`${note.id} ${note.title}`));
  });
}

module.exports = {
  printNotes,
  getNotes,
  addNote,
  updateNote,
  removeNote,
};
