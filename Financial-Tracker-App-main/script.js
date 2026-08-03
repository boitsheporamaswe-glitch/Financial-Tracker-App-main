//transactions.js
//Form Elements
const transactionForm = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");




//buttons
const addBtn = document.getElementById("addBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const emptyAddBtn = document.getElementById("emptyAddBtn");

//search & filter
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const catergoryFilter = document.getElementById("categoryFilter");
const monthFilter = document.getElementById("monthFilter");

//display
const transactionList = document.getElementById("transactionList");
const listCount = document.getElementById("listCount");
const formTitle = document.getElementById("listCount");
const formMessage = document.getElementById("formMessage");
const editTransactionId = document.getElementById("");
console.log(editTransactionId);

//data
let transactions = [];

//load saved transactions
const savedTransactions = localStorage.getItem("transactions");
if(savedTransactions){
    transactions = JSON.parse(savedTransactions);
}

//save data
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

//reset form
function resetForm() {
    transactionForm.reset();
    editTransactionId.value = "";
    formTitle.textContent = "Add a Transaction";
    addBtn.innerHTML = `<i class="fa-solid fa-plus"></i> Add Transaction`;
    formMessage.textContent = "";
}

//form message
function showMessage(message, success = true){
    formMessage.textContent = message;
    formMessage.style.color = success ? "#4caf50" : "#ff4d4d"

}

//add/ update transaction
transactionForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;
    if(
        description === "" || 
        amount <= 0 ||
        type === "" ||
        category === "" ||
        date === ""
    ) {
        showMessage(
            "Please complete every field.", false
        );
        return;
    }
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);
    showMessage("Transaction added.");

    
    saveTransactions();
    displayTransactions();
    resetForm();
});

//display transaction
function displayTransactions(data = transactions) {
    transactionList.innerHTML = "";

    //empty state
    if(data.length === 0){
        transactionList.innerHTML = ` 
        <div class="empty-state">
        <div class="empty-state-icon">
        <i class="fa-solid fa-reciept"></i>
        </div>
        <h4>No Transactions Yet</h4> 
        <p> Your financial activity will appear here. Add your first income pr expense to begin.</p>
        <button class="secondary-btn"  id="emptyAddBtn">
        <i class="fa-solid fa-plus"></i> Add Your First Transaction</button>
        </div>`;

        listCount.textContent = "0 Transactions";
        document.getElementById("emptyAddBtn") ?.addEventListener("click", ()=> {
            descriptionInput.focus();
        });
        return;
    }
    listCount.textContent = `${data.length} Transaction${data.length > 1 ? "s" : ""}`;
    data.forEach(transaction => {
        const icon = transaction.type === "income" ? "fa-arrow-trend-up" : "fa-arrow-trend-down";
        const colour = transaction.type === "income" ? "#22c55e" : "#ef4444";
        const card  = document.createElement("div");
        card.className = "transaction-card";
        card.innerHTML = `
        <div class="transaction-left">
        <div class="transaction-icon"  style="background:${colour};" >
        <i class="fa-solid${icon}"></i>
        </div>
        <div>
        <h4>${transaction.description} </h4>
        <p> ${transaction.category}.${transaction.date} </p>
        </div>
        </div>
        <div class="transaction-right">
        <h3 style="color:${colour};"> R${transaction.amount.toFixed(2)} </h3> 
        <small>${transaction.type.toUpperCase()}</small>
        <div class="transaction-actions">
        <button class="edit-btn"  onclick="editTransaction(${transaction.id})">
        <i class="fa-solid fa-pen"></i>
        </button>
        <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">
        <i class="fa-solid fa-trash"></i>
        </button>
        </div>
        </div> `;
        transactionList.appendChild(card);
    });
}


//initial load
displayTransactions();

//search and filter

function filterTransactions() {

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedMonth = monthFilter.value;

    const filtered = transactions.filter(transaction => {

        const transactionMonth = new Date(transaction.date)
            .toLocaleDateString("en-ZA", {
                month: "long",
                year: "numeric"
            });

        const matchesSearch =
            transaction.description
                .toLowerCase()
                .startsWith(searchText);

        const matchesType =
            selectedType === "all" ||
            transaction.type === selectedType;

        const matchesCategory =
            selectedCategory === "all" ||
            transaction.category === selectedCategory;

        const matchesMonth =
            selectedMonth === "all" ||
            transactionMonth === selectedMonth;

        return (
            matchesSearch &&
            matchesType &&
            matchesCategory &&
            matchesMonth
        );

    });

    displayTransactions(filtered);

}
searchInput.addEventListener("input", filterTransactions);
typeFilter.addEventListener("change", filterTransactions);
catergoryFilter.addEventListener("change", filterTransactions);
monthFilter.addEventListener("change", filterTransactions);


//date filter

function populateMonthFilter() {
    const months = [...new Set(
        transactions.map(transaction => {
            const date = new Date(transaction.date);
            return date.toLocaleDateString("en-ZA", {
                month:"long",
                year:"numeric"
            });
        })
    )];
    monthFilter.innerHTML = `            
    <option value="all">ALL Months</options>`;
    months.forEach(month => {
        monthFilter.innerHTML +=`<option value="${month}"> ${month} </option>`;
    });
}

//delete transaction
function deleteTransaction(id) {
    const confirmDelete = confirm("Delete this transaction?");
    if(!confirmDelete) return;
    transactions = transactions.filter(
        transaction => transaction.id !=id
    );
    saveTransactions();
    filterTransactions();
    populateMonthFilter();
}

//edit transaction
function editTransaction(id){
    const transaction = transaction.find(
        transaction => transaction.id == id
    );
    if(!transaction) return;
    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;
    dateInput.value = transaction.date;
    editTransactionId.value = transaction.id;
    formTitle.textContent = "Edit Transaction";
    addBtn.innerHTML = ` 
    <i class="fa-solid fa-floppy-disk"></i>Save Changes`;
    descriptionInput.focus();
}

//cancel edit
cancelEditBtn.addEventListener(
    "click", function(){
        resetForm();
    }
);

//empty state button
if(emptyAddBtn){
    emptyAddBtn.addEventListener(
        "click", function(){
            descriptionInput.focus();
        }
    );
}