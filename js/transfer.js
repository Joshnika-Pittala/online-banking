const transferForm = document.getElementById("transferForm");
const usersList = JSON.parse(localStorage.getItem("users")) || [];
let current = JSON.parse(localStorage.getItem("currentUser"));

if(!current){
    window.location.href = "login-.html";
}

transferForm.addEventListener("submit", function(e){
    e.preventDefault();
    const toAcc = document.getElementById("toAccount").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);

    if(amount <= 0){
        document.getElementById("transferMessage").innerText = "Enter a valid amount!";
        return;
    }

    if(current.balance < amount){
        document.getElementById("transferMessage").innerText = "Insufficient balance!";
        return;
    }

    const recipient = usersList.find(u => u.account === toAcc);
    if(!recipient){
        document.getElementById("transferMessage").innerText = "Recipient not found!";
        return;
    }

    // Update balances
    current.balance -= amount;
    recipient.balance += amount;

    // Save transaction
    const txn = {
        to: recipient.account,
        from: current.account,
        amount: amount,
        date: new Date().toLocaleString()
    };
    current.transactions.push(txn);
    recipient.transactions.push(txn);

    // Save updated users
    const updatedUsers = usersList.map(u => u.account === current.account ? current : u.account === recipient.account ? recipient : u);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(current));

    document.getElementById("transferMessage").style.color = "green";
    document.getElementById("transferMessage").innerText = "Transfer successful!";
    transferForm.reset();
});
