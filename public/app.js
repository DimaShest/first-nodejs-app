document.addEventListener("click", (event) => {
  if (event.target.dataset.type === "remove") {
    const id = event.target.dataset.id;

    remove(id).then(() => {
      event.target.closest("li").remove();
    });
  }

  if (event.target.dataset.type === "update") {
    const note = event.target.closest("li");
    const initialHtml = note.innerHTML;
    const title = note.querySelector("span").innerText;
    const id = event.target.dataset.id;

    note.innerHTML = `
      <input type="text" value="${title}">
      <div class="d-flex">
        <button class="btn btn-success me-2" data-type="save">Сохранить</button>
        <button class="btn btn-danger" data-type="cancel">Отменить</button>
      </div>
    `;

    const noteListener = ({ target }) => {
      if (target.dataset.type === "save") {
        const title = note.querySelector("input").value;

        update({ id, title }).then(() => {
          note.innerHTML = initialHtml;
          note.querySelector("span").innerText = title;
          note.removeEventListener("click", noteListener);
        });
      }
      console.log("type", target.dataset.type);
      if (target.dataset.type === "cancel") {
        note.innerHTML = initialHtml;
        note.removeEventListener("click", noteListener);
      }
    };

    note.addEventListener("click", noteListener);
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
