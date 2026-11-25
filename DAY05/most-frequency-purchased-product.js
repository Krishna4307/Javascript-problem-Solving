// =============================
//     Task Requirements
// =============================
// Requirements:

// - Count the frequency of every product.
// - Return the product with the highest frequency.
// - Handle an empty array.
// - If multiple products have the same frequency, return the first one encountered.
// - Don't use external libraries.

// Expected Output : 
// {
//   product: "Laptop",
//   count: 4
// }

const purchases = ["Laptop", "Mobile", "Laptop", "Tablet", "Mobile", "Laptop", "Keyboard", "Mobile", "Laptop"];
function getMostFrequntPurchasedProduct(){
    let arr = [];
    for (let i = 0; i < purchases.length; i++) {
        let existing = arr.find(item => item.product === purchases[i]);
        if (existing) {
            existing.count += 1;
        }
        else {
            let obj = {
                product: purchases[i],
                count: 1
            };
            arr.push(obj);
        }
    }
    console.log(arr[0]);
    let mostFrequentPurchase=arr.reduce((acc,product)=>{
        if(acc.count>product.count){
            return acc;
        }
        else{
            return product
        }
    },arr[0])
    console.log("Most Frequnelty Purchase Product : ",mostFrequentPurchase)
}
getMostFrequntPurchasedProduct()

// output : 

// { product: 'Laptop', count: 4 }
// Most Frequnelty Purchase Product :  { product: 'Laptop', count: 4 }