const itemsList = document.getElementById("items");
const addForm = document.getElementById("add-form");
const itemNameInput = document.getElementById("item-name");

async function loadItems() {
    const response = await fetch("/api/items");
    if (!response.ok) {
        alert("Не удалось загрузить список");
        return;
    }

    const items = await response.json();
    renderItems(items);
}

function renderItems(items) {
    itemsList.innerHTML = "";

    for (const item of items) {
        const li = document.createElement("li");
        li.className = "item";

        const name = document.createElement("span");
        name.className = `item-name ${item.purchased ? "purchased" : ""}`;
        name.textContent = item.name;

        const actions = document.createElement("div");
        actions.className = "actions";

        const purchaseBtn = document.createElement("button");
        purchaseBtn.className = "purchase-btn";
        purchaseBtn.textContent = item.purchased ? "Куплено" : "Отметить";
        purchaseBtn.disabled = item.purchased;
        purchaseBtn.addEventListener("click", async () => {
            await fetch(`/api/items/${item.id}/purchase`, {method: "PUT"});
            await loadItems();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Удалить";
        deleteBtn.addEventListener("click", async () => {
            await fetch(`/api/items/${item.id}`, {method: "DELETE"});
            await loadItems();
        });

        actions.appendChild(purchaseBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(name);
        li.appendChild(actions);
        itemsList.appendChild(li);
    }
}

addForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = itemNameInput.value.trim();
    if (!name) {
        return;
    }

    const response = await fetch("/api/items", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name})
    });

    if (!response.ok) {
        alert("Не удалось добавить элемент");
        return;
    }

    itemNameInput.value = "";
    await loadItems();
});

loadItems();
