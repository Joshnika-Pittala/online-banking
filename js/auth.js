// Users array from localStorage
const users = JSON.parse(localStorage.getItem("users")) || [];
/* ===============================
   LIVE VALIDATION (ADD HERE)
   =============================== */

const phoneInput = document.getElementById("phone");
const accountInput = document.getElementById("account");
const phoneError = document.getElementById("phoneError");
const accountError = document.getElementById("accountError");

if (phoneInput) {
    phoneInput.addEventListener("input", () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, "");

        if (phoneInput.value.length !== 10) {
            phoneError.innerText = "Phone number must be exactly 10 digits";
        } else {
            phoneError.innerText = "";
        }
    });
}

if (accountInput) {
    accountInput.addEventListener("input", () => {
        accountInput.value = accountInput.value.replace(/\D/g, "");
         if (accountInput.value.length < 8 || accountInput.value.length > 12) {
            accountError.innerText = "Account number must be 8 to 12 digits";
        } else {
            accountError.innerText = "";
        }
    });
}

// Register Form
const registerForm = document.getElementById("registerForm");
if(registerForm){
    registerForm.addEventListener("submit", function(e){
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const account = document.getElementById("account").value.trim();
        const password = document.getElementById("password").value;
        
         // FINAL CHECK BEFORE SUBMIT
        if (phone.length !== 10 || account.length < 8 || account.length > 12) {
            document.getElementById("registerError").innerText =
                "Please fix phone or account number errors";
            return;
        }
        
        if(users.find(u => u.email === email)){
            document.getElementById("registerError").innerText = "Email already registered!";
            return;
        }
        if(users.find(u => u.account === account)){
            document.getElementById("registerError").innerText = "Account Number already exists!";
            return;
        }

        users.push({
            name,
            email,
            phone,
            account,
            password,
            balance: 5000,
            transactions: []
        });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Account created successfully!");
        window.location.href = "login.html";
    });
}

// Login Form
const loginForm = document.getElementById("loginForm");
if(loginForm){
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const user = users.find(u => u.email === email && u.password === password);
        if(user){
            localStorage.setItem("currentUser", JSON.stringify(user));
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("loginError").innerText = "Invalid email or password!";
        }
    });
}
