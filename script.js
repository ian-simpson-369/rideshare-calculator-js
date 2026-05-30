let totalIncome = 0
let totalExpense = 0
let percent = 100
const currencyRegex = /^-?\d+\.\d{2}$/;

const inputAmount = document.querySelector(".transaction")
const solution = document.querySelector(".running-percentage")
const income = document.querySelector(".income")
const expense = document.querySelector(".expense")
const list = document.querySelector('.record-list');
solution.textContent = percent + "%"

income.addEventListener("click", calculate)
expense.addEventListener("click", calculate)


//TODO account for floating point errors
//TODO some
function calculate(e) {
    clicked = e.target
    if(currencyRegex.test(inputAmount.value)){
    if (clicked.textContent === "Income"){
        totalIncome += Number(inputAmount.value)


    }
    if (clicked.textContent === "Expense"){
        totalExpense += Number(inputAmount.value)
    }

    if(totalIncome != 0){percent = (totalExpense / totalIncome) * 100
        solution.textContent = String(Math.floor(percent)) + '%'
    }

    append(clicked.textContent, inputAmount.value, percent)

    inputAmount.value = 0}

    else{inputAmount.value = "error need 2 decimal places"}

    
}

function append(inputType, howMuch, currPercent){
    const newItem = document.createElement("li")
    newItem.textContent = `${inputType}          $ ${howMuch}            ${Math.floor(currPercent)} %`
    newItem.setAttribute("class", "record")

    list.appendChild(newItem)
}


