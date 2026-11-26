const orders = [
  { id: 1, customer: "Rahul", amount: 2500, status: "Delivered" },
  { id: 2, customer: "Priya", amount: 4000, status: "Pending" },
  { id: 3, customer: "Arjun", amount: 1500, status: "Delivered" },
  { id: 4, customer: "Sneha", amount: 3000, status: "Cancelled" },
  { id: 5, customer: "Kiran", amount: 5000, status: "Delivered" },
  { id: 6, customer: "Rahul", amount: 2000, status: "Pending" }
];


function orderSummary(orders){
    let mainObj={};

    // ===================================
    //     Delivered Orders
    // ===================================

    const deliverdOrders=orders.filter((order)=>{
        return order.status==="Delivered"
    })
    // console.log("delivered Orders",deliverdOrders)

    if(!mainObj[deliverdOrders]){
        mainObj.DeliverdOrders=deliverdOrders
    }
    else{
        return;
    }

    // ===================================
    //          Total Revenue
    // ===================================

    const totalRevenue=deliverdOrders.reduce((acc,order)=>{
        return acc+=order.amount
    },0)
    // console.log("Total Revenue",totalRevenue)

    if(!mainObj[totalRevenue]){
        mainObj.totalRevenue=totalRevenue
    }
    else{
        return;
    }

    // ===================================
    //          Pending Orders
    // ===================================

    const pendingOrders=orders.filter((order)=>{
        return order.status==="Pending"
    })
    // console.log("Pending Orders",pendingOrders)


    if(!mainObj[pendingOrders]){
        mainObj.pendingOrders=pendingOrders
    }
    else{
        return;
    }

    // ===================================
    //   Customer Orederd Products Count
    // ===================================

    mainObj.customerOrderdProducts = {};
    for(let i=0;i<orders.length;i++){
        
        if(mainObj.customerOrderdProducts[orders[i].customer]){
            mainObj.customerOrderdProducts[orders[i].customer]+=1
        }
        else{
            mainObj.customerOrderdProducts[orders[i].customer]=1
        }
        
    }

    // ===================================
    //    Highest Spend Orderd Customers
    // ===================================

    const highestSpentOrders=deliverdOrders.reduce((acc,order)=>{
        if(acc.amount>=order.amount){
            return acc;
        }
        else{
            return order;
        }
    },deliverdOrders[0])

    const highestSpendingCustomer={
        customer:highestSpentOrders.customer,
        amount:highestSpentOrders.amount
    }
    // console.log("Highest spent orders",highestSpentOrders)


    if(!mainObj[highestSpentOrders]){
        mainObj.highestSpentOrders=highestSpendingCustomer
    }
    else{
        return;
    }
    return mainObj
}
console.log(orderSummary(orders))