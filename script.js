<<<<<<< HEAD
// // Delete Item Functionality

// const deleteButtons = document.querySelectorAll(".delete-btn");

// deleteButtons.forEach(function(button) {

//     button.addEventListener("click", function() {

//         const confirmDelete = confirm("Are you sure you want to delete this item?");

//         if (confirmDelete) {

//             const row = button.closest("tr");

//             row.remove();

//         }

//     });

// });
// // Edit Item Functionality

// const editButtons = document.querySelectorAll(".edit-btn");

// editButtons.forEach(function(button) {

//     button.addEventListener("click", function() {

//         const row = button.closest("tr");

//         const itemNameCell = row.cells[0];

//         const currentName = itemNameCell.textContent;

//         const newName = prompt("Enter the new item name:", currentName);

//         if (newName !== null && newName.trim() !== "") {

//             itemNameCell.textContent = newName.trim();

//         }

//     });

// });
// Create Undo Notification
const undoMessage = document.createElement("div");

undoMessage.className = "undo-message";
undoMessage.innerHTML = `
    <span>Item deleted successfully</span>
    <button id="undo-btn">Undo</button>
`;

document.body.appendChild(undoMessage);

// Store Deleted Item
let deletedItem = null;
let undoTimer;

// Handle Edit and Delete Buttons
document.addEventListener("click", function(event) {

    // Delete Item
    if (event.target.closest(".delete-btn")) {

        const button = event.target.closest(".delete-btn");
        const row = button.closest("tr");

        deletedItem = {
            row: row,
            parent: row.parentElement,
            next: row.nextElementSibling
        };

        row.remove();

        undoMessage.classList.add("show");

        clearTimeout(undoTimer);

        undoTimer = setTimeout(function() {
            undoMessage.classList.remove("show");
            deletedItem = null;
        }, 5000);
    }

    // Edit Item
    if (event.target.closest(".edit-btn")) {

        const button = event.target.closest(".edit-btn");
        const row = button.closest("tr");

        const itemNameCell = row.cells[0];

        const currentName = itemNameCell.textContent;

        const newName = prompt("Enter the new item name:", currentName);

        if (newName !== null && newName.trim() !== "") {
            itemNameCell.textContent = newName.trim();
        }
    }

    // Undo Delete
    if (event.target.id === "undo-btn") {

        if (deletedItem !== null) {

            const { row, parent, next } = deletedItem;

            if (next && next.parentElement === parent) {
                parent.insertBefore(row, next);
            } else {
                parent.appendChild(row);
            }

            deletedItem = null;

            clearTimeout(undoTimer);

            undoMessage.classList.remove("show");
        }
    }

});
// Search Items Functionality

const searchInput = document.getElementById("item-search");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const tableRows = document.querySelectorAll(".manage-table tbody tr");

    tableRows.forEach(function(row) {

        const rowText = row.textContent.toLowerCase();

        if (rowText.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

=======
// // Delete Item Functionality

// const deleteButtons = document.querySelectorAll(".delete-btn");

// deleteButtons.forEach(function(button) {

//     button.addEventListener("click", function() {

//         const confirmDelete = confirm("Are you sure you want to delete this item?");

//         if (confirmDelete) {

//             const row = button.closest("tr");

//             row.remove();

//         }

//     });

// });
// // Edit Item Functionality

// const editButtons = document.querySelectorAll(".edit-btn");

// editButtons.forEach(function(button) {

//     button.addEventListener("click", function() {

//         const row = button.closest("tr");

//         const itemNameCell = row.cells[0];

//         const currentName = itemNameCell.textContent;

//         const newName = prompt("Enter the new item name:", currentName);

//         if (newName !== null && newName.trim() !== "") {

//             itemNameCell.textContent = newName.trim();

//         }

//     });

// });
// Create Undo Notification
const undoMessage = document.createElement("div");

undoMessage.className = "undo-message";
undoMessage.innerHTML = `
    <span>Item deleted successfully</span>
    <button id="undo-btn">Undo</button>
`;

document.body.appendChild(undoMessage);

// Store Deleted Item
let deletedItem = null;
let undoTimer;

// Handle Edit and Delete Buttons
document.addEventListener("click", function(event) {

    // Delete Item
    if (event.target.closest(".delete-btn")) {

        const button = event.target.closest(".delete-btn");
        const row = button.closest("tr");

        deletedItem = {
            row: row,
            parent: row.parentElement,
            next: row.nextElementSibling
        };

        row.remove();

        undoMessage.classList.add("show");

        clearTimeout(undoTimer);

        undoTimer = setTimeout(function() {
            undoMessage.classList.remove("show");
            deletedItem = null;
        }, 5000);
    }

    // Edit Item
    if (event.target.closest(".edit-btn")) {

        const button = event.target.closest(".edit-btn");
        const row = button.closest("tr");

        const itemNameCell = row.cells[0];

        const currentName = itemNameCell.textContent;

        const newName = prompt("Enter the new item name:", currentName);

        if (newName !== null && newName.trim() !== "") {
            itemNameCell.textContent = newName.trim();
        }
    }

    // Undo Delete
    if (event.target.id === "undo-btn") {

        if (deletedItem !== null) {

            const { row, parent, next } = deletedItem;

            if (next && next.parentElement === parent) {
                parent.insertBefore(row, next);
            } else {
                parent.appendChild(row);
            }

            deletedItem = null;

            clearTimeout(undoTimer);

            undoMessage.classList.remove("show");
        }
    }

});
// Search Items Functionality

const searchInput = document.getElementById("item-search");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const tableRows = document.querySelectorAll(".manage-table tbody tr");

    tableRows.forEach(function(row) {

        const rowText = row.textContent.toLowerCase();

        if (rowText.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

>>>>>>> 4ef495763812324cf0d758249773ce58c6639730
});