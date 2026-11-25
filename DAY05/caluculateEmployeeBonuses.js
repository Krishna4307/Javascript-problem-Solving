// =============================
//     Task Requirements
// =============================

// Requirements:

// - Employees with performance scores of 80 or above are eligible.
// - Eligible employees receive a bonus of 10% of their salary.
// - Employees below 80 receive no bonus.
// - Return the employee name, salary and bonus amount.
// - Also calculate the total bonus paid by the company.
// Expected eligible employees:
// - Rahul: ₹3,000
// - Priya: ₹4,500
// - Sneha: ₹5,000
// Expected total bonus: ₹12,500.

const employees = [
  { id: 1, name: "Rahul", salary: 30000, performance: 85 },
  { id: 2, name: "Priya", salary: 45000, performance: 95 },
  { id: 3, name: "Arjun", salary: 35000, performance: 65 },
  { id: 4, name: "Sneha", salary: 50000, performance: 90 },
  { id: 5, name: "Kiran", salary: 25000, performance: 75 }
];
function CaluculateEmpBonuses(){
    let eligibleEmployees=employees.filter((employee)=>{
        return employee.performance>=80;
    }).map((emp)=>{
        let bonus=emp.salary*10/100;
        return {
            id:emp.id,
            name:emp.name,
            salary:emp.salary,
            bonus:bonus
        }
    })
    console.log(eligibleEmployees)

    const totalBonuses=eligibleEmployees.reduce((acc,bonus)=>{
        return acc+=bonus.bonus
    },0)
    console.log(`Total Bonuses Given by company ${totalBonuses}`)
}
CaluculateEmpBonuses();

// Output : 

// [
//   { id: 1, name: 'Rahul', salary: 30000, bonus: 3000 },
//   { id: 2, name: 'Priya', salary: 45000, bonus: 4500 },
//   { id: 4, name: 'Sneha', salary: 50000, bonus: 5000 }
// ]
// Total Bonuses Given by company 12500