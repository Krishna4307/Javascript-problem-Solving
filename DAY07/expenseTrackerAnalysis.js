// =============================
//     Task Requirements
// =============================
// ##Expense Tracker Analysis

// Requirements:
// 1. Calculate total income.
// 2. Calculate total expenses.
// 3. Calculate remaining balance (income - expenses).
// 4. Calculate total expenses for each category.
// 5. Find the category with the highest expenses.
// 6. Return all expense transactions above ₹500.
// 7. Return everything inside one object.

// {
//   totalIncome: 30000,
//   totalExpenses: 4800,
//   balance: 25200,

//   categoryExpenses: {
//     Food: 1300,
//     Travel: 1500,
//     Shopping: 2000
//   },

//   highestExpenseCategory: {
//     category: "Shopping",
//     amount: 2000
//   },

//   expensesAbove500: [
//     { id: 2, category: "Travel", amount: 1200, type: "Expense" },
//     { id: 4, category: "Food", amount: 800, type: "Expense" },
//     { id: 5, category: "Shopping", amount: 2000, type: "Expense" }
//   ]
// }



const expenses = [
    { id: 1, category: "Food", amount: 500, type: "Expense" },
    { id: 2, category: "Travel", amount: 1200, type: "Expense" },
    { id: 3, category: "Salary", amount: 25000, type: "Income" },
    { id: 4, category: "Food", amount: 800, type: "Expense" },
    { id: 5, category: "Shopping", amount: 2000, type: "Expense" },
    { id: 6, category: "Salary", amount: 5000, type: "Income" },
    { id: 7, category: "Travel", amount: 300, type: "Expense" }
];

function expenseTracker(expenses){
    let obj={};

// =============================
//     Total Income
// =============================
    const totalIncome=expenses.reduce((acc,expense)=>{
        if(expense.type==="Income"){
            return acc+=expense.amount
        }
        return acc
    },0)
    // console.log("Total Income : ",totalExpense)

// =============================
//     Total Expenses
// =============================

    const totalExpenses=expenses.reduce((acc,expense)=>{
        if(expense.type==="Expense"){
            return acc+=expense.amount
        }
        return acc
    },0)

    // console.log(totalExpense)
    // console.log("remaining balance:", totalIncome-totalExpense)

// =================================
//     finding Expenses above500
// =================================

    const expensesAbove500=expenses.filter((expense)=>{
        return expense.type==="Expense" && expense.amount>500;
    })

// ===========================================
// Updating and add results to the object
// ===========================================

    if(!obj[totalIncome]){
        obj.TotalIncome=totalIncome
    }
    if(!obj[totalExpenses]){
        obj.TotalExpenses=totalExpenses
    }
    if(!obj["balance"]){
        obj.remainingBalance=totalIncome-totalExpenses
    }
    obj.categoryExpenses={};
    for(let i=0; i<expenses.length; i++){
        if(expenses[i].type==="Expense"){
            if(obj.categoryExpenses[expenses[i].category]){
                obj.categoryExpenses[expenses[i].category]+=expenses[i].amount
            }
            else{
                obj.categoryExpenses[expenses[i].category]=expenses[i].amount
            }
        }
    }

    const categoryExpense=obj.categoryExpenses;
    let highestAmount=0
    let highestCategory=""
    for(let name in categoryExpense){
        let amount=categoryExpense[name]
        if(amount>highestAmount){
            highestAmount=amount;
            highestCategory=name;
        }
    }
    obj.highestExpenseCategory={
        category:highestCategory,
        amount:highestAmount
    }

    if(!obj[expensesAbove500]){
        obj.expensesAbove500=expensesAbove500
    }

    console.log(obj)
}

expenseTracker(expenses)