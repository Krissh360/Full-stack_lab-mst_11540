let expenses = [];
let editIndex = null;

const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

document.getElementById("addBtn").addEventListener("click", addExpense);
document.getElementById("updateBtn").addEventListener("click", updateExpense);

function addExpense(){

    const name = nameInput.value;
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;

    if(name === "" || isNaN(amount) || category === ""){
        alert("Please fill all fields");
        return;
    }

    const expense = {
        name,
        amount,
        category
    };

    expenses.push(expense);

    displayExpenses();
    calculateTotal();
    clearInputs();
}

function displayExpenses(){

    expenseList.innerHTML = "";

    expenses.forEach((expense,index)=>{

        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${expense.name}</td>
        <td>${expense.amount}</td>
        <td>${expense.category}</td>
        <td>
            <button class="edit" onclick="editExpense(${index})">Edit</button>
            <button class="delete" onclick="deleteExpense(${index})">Delete</button>
        </td>
        `;

        expenseList.appendChild(row);

    });

}

function deleteExpense(index){

    expenses.splice(index,1);

    displayExpenses();
    calculateTotal();
}

function editExpense(index){

    const expense = expenses[index];

    nameInput.value = expense.name;
    amountInput.value = expense.amount;
    categoryInput.value = expense.category;

    editIndex = index;
}

function updateExpense(){

    if(editIndex === null){
        alert("Select expense to update");
        return;
    }

    const name = nameInput.value;
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;

    expenses[editIndex] = {
        name,
        amount,
        category
    };

    editIndex = null;

    displayExpenses();
    calculateTotal();
    clearInputs();
}

function calculateTotal(){

    let total = 0;

    expenses.forEach(expense=>{
        total += expense.amount;
    });

    totalDisplay.textContent = total;
}

function clearInputs(){

    nameInput.value = "";
    amountInput.value = "";
    categoryInput.value = "";
}