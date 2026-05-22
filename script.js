// Check if user is logged in when dashboard loads
document.addEventListener('DOMContentLoaded', () => {
    const farmType = localStorage.getItem('farmType');
    const user = localStorage.getItem('username');

    // Simple security check
    if (window.location.pathname.includes('dashboard.html')) {
        if (!user) {
            window.location.href = 'login.html';
        } else {
            // Update Dashboard with User Data
            document.getElementById('user-display').innerText = `User: ${user}`;
            if (farmType) {
                document.getElementById('farm-type-display').innerText = farmType + " Farm";
            }
        }
    }
});

// Handle Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const farmType = document.getElementById('farmType').value;

        // Save to local storage (Mock Database)
        localStorage.setItem('username', username);
        localStorage.setItem('farmType', farmType);

        // Redirect
        window.location.href = 'dashboard.html';
    });
}

// Dashboard Navigation Logic
function showSection(section) {
    const title = document.getElementById('section-title');

    // Hide all sections
    document.getElementById('overview-section').style.display = 'none';
    document.getElementById('biosecurity-section').style.display = 'none';
    document.getElementById('inventory-section').style.display = 'none';

    if (section === 'overview') {
        document.getElementById('overview-section').style.display = 'block';
        title.innerText = 'Farm Overview';
    } else if (section === 'biosecurity') {
        document.getElementById('biosecurity-section').style.display = 'block';
        title.innerText = 'Biosecurity Logs';
    } else if (section === 'inventory') {
        document.getElementById('inventory-section').style.display = 'block';
        title.innerText = 'Inventory Management';
    }
}

// Add Biosecurity Log Entry Function
function addLog() {
    const vName = document.getElementById('vName').value;
    
    if (vName === "") {
        alert("Please enter a visitor name");
        return;
    }

    const logList = document.getElementById('log-list');
    
    // Create new list item
    const li = document.createElement('li');
    li.style.borderBottom = "1px solid #eee";
    li.style.padding = "10px";
    
    const currentDate = new Date().toLocaleString();
    li.innerHTML = `<strong>${vName}</strong> - Passed Biosecurity Check <br><small>${currentDate}</small>`;

    // Clear "No logs" message if it exists
    if (logList.innerHTML.includes("No logs recorded yet.")) {
        logList.innerHTML = "";
    }

    // Add new log to top of list
    logList.prepend(li);

    // Reset form
    document.getElementById('vName').value = "";
    alert("Biosecurity Check Logged Successfully!");
}

// ================= INVENTORY MODULE FUNCTIONS =================

// Add New Inventory Item
function addInventory() {
    const category = document.getElementById('itemCategory').value;
    const name = document.getElementById('itemName').value;
    const qty = document.getElementById('itemQty').value;
    const unit = document.getElementById('itemUnit').value;

    if (name === "" || qty === "") {
        alert("Please fill in all fields");
        return;
    }

    const table = document.getElementById('inventoryList');
    
    // Determine status (Green if > 10, Red if < 10)
    const status = qty > 10 ? '<span class="status-badge green">Good</span>' : '<span class="status-badge red">Low</span>';

    // Create new row
    const row = document.createElement('tr');
    row.innerHTML = `
        <td style="padding: 10px;">${name}</td>
        <td style="padding: 10px;">${category}</td>
        <td style="padding: 10px;">${qty} ${unit}</td>
        <td style="padding: 10px;">${status}</td>
    `;

    // Add to table
    table.appendChild(row);

    // Update Top Cards based on category
    updateInventoryCards(category, qty, unit);

    // Reset form
    document.getElementById('itemName').value = "";
    document.getElementById('itemQty').value = "";
    
    alert("Item added to Inventory successfully!");
}

// Update the top dashboard cards
function updateInventoryCards(category, qty, unit) {
    if (category === "Feed") {
        document.getElementById('feed-qty').innerText = `Quantity: ${qty} ${unit}`;
    } else if (category === "Medicine") {
        document.getElementById('med-qty').innerText = `Items: ${qty} ${unit}`;
    } else if (category === "Disinfectant") {
        document.getElementById('dis-qty').innerText = `Liters: ${qty} ${unit}`;
    }
}