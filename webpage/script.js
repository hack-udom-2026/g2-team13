const input = document.querySelector("input");
const button = document.querySelector("button");
const list = document.querySelector("ul");

function setupItem(li, item) {
  li.dataset.id = item.id;
  const span = document.createElement("span");
  span.textContent = item.title;
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "ลบ";
  deleteButton.addEventListener("click", async () => {
    await fetch(`/api/items/${item.id}`, { method: "DELETE" });
    loadItems();
  });
  li.textContent = "";
  li.append(span, deleteButton);
}

async function loadItems() {
  const response = await fetch("/api/items");
  const items = await response.json();
  list.textContent = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    setupItem(li, item);
    list.appendChild(li);
  });
}

loadItems();

button.addEventListener("click", async () => {
  const title = input.value.trim();
  if (!title) return;

  await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  input.value = "";
  loadItems();
});

list.addEventListener("click", (event) => {
  if (event.target.closest("button")) return;

  const li = event.target.closest("li");
  const span = li?.querySelector("span");
  if (!span || span.querySelector("input")) return;

  const oldTitle = span.textContent;
  const editInput = document.createElement("input");
  editInput.value = oldTitle;
  span.textContent = "";
  span.appendChild(editInput);
  editInput.focus();

  editInput.addEventListener("blur", async () => {
    const title = editInput.value.trim() || oldTitle;
    span.textContent = title;
    await fetch(`/api/items/${li.dataset.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    loadItems();
  }, { once: true });

  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") editInput.blur();
  });
});
