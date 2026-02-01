const users = JSON.parse(localStorage.getItem("users")) || [];
const usersTable = document.getElementById("usersTable");

users.forEach(u => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td data-label="Name">${u.name}</td>
        <td data-label="Email">${u.email}</td>
        <td data-label="Phone">${u.phone}</td>
        <td data-label="Account">${u.account}</td>
        <td data-label="Balance">$${u.balance.toFixed(2)}</td>
    `;
    usersTable.appendChild(tr);
});

document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
});
