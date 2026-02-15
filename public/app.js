document.addEventListener("click", (event) => {
  if (event.target.dataset.type === "remove") {
    const id = event.target.dataset.id;

    remove(id).then(() => {
      event.target.closest("li").remove();
    });
  }

  if (event.target.dataset.type === "update") {
    const promptValue = prompt("Введите новое название");

    if (promptValue !== null) {
      const id = event.target.dataset.id;
      const updatedNote = { id, title: promptValue };
      update(updatedNote).then(() => {
        event.target.closest("li").querySelector("span").innerText =
          promptValue;
      });
    }
  }
});

async function update(note) {
  await fetch(`/${note.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json;charset=utf-8" },
    body: JSON.stringify(note),
  });
}

async function remove(id) {
  await fetch(`/${id}`, { method: "DELETE" });
}
