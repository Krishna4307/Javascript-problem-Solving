// =============================
//     Task Requirements
// =============================

// requirements:
// - Deposit should increase the balance.
// - Withdrawal should decrease the balance.
// - Reject withdrawals when the available balance is insufficient.
// - Keep a record of successful and rejected transactions.
// - Return the final balance and transaction history.
// - Don't modify the original account object.
// Expected final balance: ₹10,000.

const account = {
  accountHolder: "Rahul",
  balance: 10000
};

const transactions = [
  { type: "deposit", amount: 5000 },
  { type: "withdraw", amount: 3000 },
  { type: "withdraw", amount: 15000 },
  { type: "deposit", amount: 2000 },
  { type: "withdraw", amount: 4000 }
];

function bankAccountTransaction(account,transactions){
    const updatedTransactions=transactions.map((trans)=>{
        if(trans.type==="deposit"){
            account.balance+=trans.amount;
            return {...trans,status:"successful",totalBalance:account.balance}
        }
        else{
            if(account.balance>trans.amount){
                account.balance-=trans.amount
                return {...trans,status:"Successful",totalBalance:account.balance}
            }
            else{
                return {...trans,status:"Rejected",totalBalance:account.balance}
            }
        }
        return trans;
    })
    console.log(updatedTransactions)
    console.log(`final Balance : ₹${account.balance}`)
}
bankAccountTransaction(account,transactions)