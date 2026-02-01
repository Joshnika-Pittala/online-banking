let currentUser = JSON.parse(localStorage.getItem("currentUser"));
if(!currentUser) window.location.href = "login.html";

const txnTable = document.getElementById("txnTable");
currentUser.transactions.forEach(txn => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${txn.date}</td><td>${txn.from}</td><td>${txn.to}</td><td>$${txn.amount.toFixed(2)}</td>`;
    txnTable.appendChild(tr);
});
