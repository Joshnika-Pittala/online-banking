const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if(!currentUser){
    window.location.href = "login.html";
}

document.getElementById("userName").innerText = currentUser.name;
document.getElementById("userAccount").innerText = currentUser.account;
document.getElementById("userBalance").innerText = currentUser.balance.toFixed(2);

document.getElementById("logout").addEventListener("click", function(){
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
});
