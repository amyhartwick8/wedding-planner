// Wait for page to load
document.addEventListener("DOMContentLoaded", () => {
  // Wedding To-Do List
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  addTaskBtn.addEventListener("click", () => {
    if (taskInput.value.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = taskInput.value;

    li.addEventListener("click", () => {
      li.style.textDecoration =
        li.style.textDecoration === "line-through" ? "none" : "line-through";
    });

    taskList.appendChild(li);
    taskInput.value = "";
  });

  // Budget Tracker
  let total = 0;
  const addExpenseBtn = document.getElementById("addExpenseBtn");
  const expenseAmount = document.getElementById("expenseAmount");
  const expenseName = document.getElementById("expenseName");
  const expenseList = document.getElementById("expenseList");
  const totalDisplay = document.getElementById("total");

  addExpenseBtn.addEventListener("click", () => {
    let amount = parseFloat(expenseAmount.value);
    let name = expenseName.value.trim();

    if (!amount || name === "") return;

    let li = document.createElement("li");
    li.textContent = `${name}: $${amount.toFixed(2)}`;
    expenseList.appendChild(li);

    total += amount;
    totalDisplay.textContent = total.toFixed(2);

    expenseAmount.value = "";
    expenseName.value = "";
  });
});
// Guest List Manager
const addGuestBtn = document.getElementById("addGuestBtn");
const guestName = document.getElementById("guestName");
const guestEmail = document.getElementById("guestEmail");
const guestList = document.getElementById("guestList");

addGuestBtn.addEventListener("click", () => {
  let name = guestName.value.trim();
  let email = guestEmail.value.trim();

  if (name === "" || email === "") return;

  let li = document.createElement("li");
  li.innerHTML = `${name} <span>(${email})</span>`;

  // Add Remove Button
  let removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => li.remove());
  li.appendChild(removeBtn);

  guestList.appendChild(li);

  guestName.value = "";
  guestEmail.value = "";
});
// Vendor Directory
const addVendorBtn = document.getElementById("addVendorBtn");
const vendorName = document.getElementById("vendorName");
const vendorType = document.getElementById("vendorType");
const vendorContact = document.getElementById("vendorContact");
const vendorList = document.getElementById("vendorList");

addVendorBtn.addEventListener("click", () => {
  let name = vendorName.value.trim();
  let type = vendorType.value.trim();
  let contact = vendorContact.value.trim();

  if (name === "" || type === "" || contact === "") return;

  let li = document.createElement("li");
  li.innerHTML = `${name} <span>(${type}, ${contact})</span>`;

  // Add Remove Button
  let removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => li.remove());
  li.appendChild(removeBtn);

  vendorList.appendChild(li);

  vendorName.value = "";
  vendorType.value = "";
  vendorContact.value = "";
});
// ===== User Authentication =====
let currentUser = null;

const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const authMessage = document.getElementById("authMessage");

// Helper: get all users
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || {};
}

// Helper: save all users
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Sign Up
signupBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  let users = getUsers();

  if (!username || !password) {
    authMessage.textContent = "Enter both username and password.";
    return;
  }

  if (users[username]) {
    authMessage.textContent = "Username already exists.";
    return;
  }

  users[username] = {
    password: password,
    tasks: [],
    budget: [],
    guests: [],
    vendors: []
  };

  saveUsers(users);
  authMessage.style.color = "green";
  authMessage.textContent = "Sign-up successful! You can now log in.";
});

// Login
loginBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  let users = getUsers();

  if (!users[username]) {
    authMessage.textContent = "User does not exist.";
    return;
  }

  if (users[username].password !== password) {
    authMessage.textContent = "Incorrect password.";
    return;
  }

  currentUser = username;
  authMessage.style.color = "green";
  authMessage.textContent = `Welcome, ${currentUser}! Your progress is loaded.`;

  // Load user data
  loadUserData();
});

// ===== Load User Data =====
function loadUserData() {
  if (!currentUser) return;
  const users = getUsers();
  const data = users[currentUser];

  // Load tasks
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  data.tasks.forEach(task => addTaskToDOM(task, false));

  // Load budget
  total = 0;
  const expenseList = document.getElementById("expenseList");
  expenseList.innerHTML = "";
  data.budget.forEach(expense => addExpenseToDOM(expense.name, expense.amount, false));

  // Load guests
  const guestList = document.getElementById("guestList");
  guestList.innerHTML = "";
  data.guests.forEach(guest => addGuestToDOM(guest.name, guest.email, false));

  // Load vendors
  const vendorList = document.getElementById("vendorList");
  vendorList.innerHTML = "";
  data.vendors.forEach(vendor => addVendorToDOM(vendor.name, vendor.type, vendor.contact, false));
}
function addTaskToDOM(taskText, save = true) {
  let li = document.createElement("li");
  li.textContent = taskText;

  li.addEventListener("click", () => {
    li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
    saveUserData();
  });

  document.getElementById("taskList").appendChild(li);

  if (save && currentUser) saveUserData();
}

// Override existing addTask function
document.getElementById("addTaskBtn").addEventListener("click", () => {
  const taskInput = document.getElementById("taskInput");
  if (taskInput.value.trim() === "") return;
  addTaskToDOM(taskInput.value);
  taskInput.value = "";
});
document.getElementById("printBtn").addEventListener("click", () => {
  // Create a new window for printing
  const printWindow = window.open("", "Print Planner", "width=800,height=600");
  
  // Add basic HTML structure
  printWindow.document.write("<html><head><title>Wedding Planner Report</title>");
  printWindow.document.write("<style>");
  printWindow.document.write("body{font-family: Arial, sans-serif; margin: 20px;} h2{color: #ff6f91;} ul{list-style:none; padding:0;} li{margin:5px 0;} hr{margin:20px 0;}"); 
  printWindow.document.write("</style>");
  printWindow.document.write("</head><body>");
  
  // Planner Title
  printWindow.document.write("<h1>💍 Wedding Planner Report</h1>");
  
  // To-Do List
  printWindow.document.write("<h2>To-Do List</h2>");
  printWindow.document.write(document.getElementById("taskList").outerHTML);
  printWindow.document.write("<hr>");
  
  // Budget
  printWindow.document.write("<h2>Budget Tracker</h2>");
  printWindow.document.write(document.getElementById("expenseList").outerHTML);
  printWindow.document.write(`<p><strong>Total:</strong> $${total.toFixed(2)}</p>`);
  printWindow.document.write("<hr>");
  
  // Guest List
  printWindow.document.write("<h2>Guest List</h2>");
  printWindow.document.write(document.getElementById("guestList").outerHTML);
  printWindow.document.write("<hr>");
  
  // Vendor Directory
  printWindow.document.write("<h2>Vendor Directory</h2>");
  printWindow.document.write(document.getElementById("vendorList").outerHTML);
  
  printWindow.document.write("</body></html>");
  
  printWindow.document.close();
  printWindow.print();
});
