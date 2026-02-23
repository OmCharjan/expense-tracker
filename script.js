let expenses = [];

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const totalSpan = document.getElementById("total");

loadFromStorage();
renderAll();

addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if (title === "" || amount <= 0) {
        alert("Enter valid expense");
        return;
    }

    const expense = {
        id: Date.now(),
        title,
        amount
    };

    expenses.push(expense);
    saveToStorage();
    renderAll();

    titleInput.value = "";
    amountInput.value = "";
});

function renderAll() {
    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach(exp => {
        total += exp.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            <span>${exp.title}</span>
            <span>
                ₹${exp.amount}
                <button class="delBtn" data-id="${exp.id}">X</button>
            </span>
        `;
        expenseList.appendChild(li);
    });

    totalSpan.innerText = total;

    // Attach delete events
    document.querySelectorAll(".delBtn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-id"));
            expenses = expenses.filter(e => e.id !== id);
            saveToStorage();
            renderAll();
        });
    });
}

function saveToStorage() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadFromStorage() {
    const data = localStorage.getItem("expenses");
    if (data) expenses = JSON.parse(data);
}