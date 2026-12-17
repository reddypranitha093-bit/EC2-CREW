const API_URL = "http://127.0.0.1:5000/api/items";
const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const list = document.getElementById("itemList");

// Load existing items from backend
async function loadItems() {
  const res = await fetch(API_URL);
  const items = await res.json();
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.id}. ${item.name}`;
    list.appendChild(li);
  });
}

// Send new item to backend
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (!name) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  });

  input.value = "";
  loadItems();
});

loadItems();