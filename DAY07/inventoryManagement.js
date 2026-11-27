// =============================
//     Task Requirements
// =============================
// #Inventory Management Logic
// Requirements:-

// 1. Calculate the total number of products in stock.
// 2. Calculate the total inventory value (price × stock).
// 3. Find products that are out of stock.
// 4. Find products with low stock (stock between 1 and 3).
// 5. Find the most expensive product.
// 6. Sort products by price from highest to lowest.
// 7. Return all results in one object.

// Expected Output :-
// ==============
// {
//   totalStock: 25,
//   inventoryValue: 336000,

//   outOfStock: ["Keyboard"],

//   lowStock: ["Mobile", "Monitor"],

//   mostExpensive: {
//     name: "Laptop",
//     price: 50000
//   },

//   sortedProducts: [
//     { id: 1, name: "Laptop", price: 50000, stock: 5 },
//     { id: 2, name: "Mobile", price: 20000, stock: 2 },
//     { id: 5, name: "Monitor", price: 12000, stock: 3 },
//     { id: 4, name: "Keyboard", price: 2000, stock: 0 },
//     { id: 3, name: "Mouse", price: 1000, stock: 15 }
//   ]
// }


const inventory = [
    { id: 1, name: "Laptop", price: 50000, stock: 5 },
    { id: 2, name: "Mobile", price: 20000, stock: 2 },
    { id: 3, name: "Mouse", price: 1000, stock: 15 },
    { id: 4, name: "Keyboard", price: 2000, stock: 0 },
    { id: 5, name: "Monitor", price: 12000, stock: 3 }
];
function inventoryManagement(inventory){
    let obj={};

// =============================
//     Total Stock 
// =============================

    const totalStock=inventory.reduce((acc,inv)=>{
        return acc+=inv.stock;
    },0)
    
// =============================
//     Total Inventory Value 
// =============================
    
    let totalInventoryValue=0
    for(let i=0; i<inventory.length; i++){
        totalInventoryValue+=inventory[i].price*inventory[i].stock
    }

// ===================================
//     filtering Outof stock items
// ===================================

    const outofStock=[];
    for(let i=0; i<inventory.length; i++){
        if(inventory[i].stock===0){
            outofStock.push(inventory[i].name)
        }
    }
    console.log(outofStock)

// =============================
// filtering low stock items
// =============================

    const lowStock=[];
    for(let i=0; i<inventory.length; i++){
        if(inventory[i].stock>=1 && inventory[i].stock<=3){
            lowStock.push(inventory[i].name)
        }
    }
    console.log(lowStock)

// ==================================
// sorting prizes high to low order
// ==================================

    let sortedInventory=inventory.sort((a,b)=>b.price-a.price)

// ===========================================
// Updating and add results to the object
// ===========================================

    if(!obj[totalStock]){
        obj.totalStock=totalStock
    }
    if(!obj[totalInventoryValue]){
        obj.TotalInventoryValue=totalInventoryValue
    }
    if(!obj[outofStock]){
        obj.OutofStock=outofStock
    }
    if(!obj[lowStock]){
        obj.lowStock=lowStock
    }
    let expensiveName=""
    let expensiveAmount=0
    for(let i=0; i<inventory.length; i++){
        if(inventory[i].price>=expensiveAmount){
            expensiveName=inventory[i].name;
            expensiveAmount=inventory[i].price
        }
    }
    obj.mostExpensiveProduct={
        name:expensiveName,
        price:expensiveAmount
    }
    if(!obj["sortedInventory"]){
        obj.SortedInventory=sortedInventory
    }
    console.log(obj)

}
inventoryManagement(inventory)