// =========================
// Check Login
// =========================

const token = localStorage.getItem("adminToken");

if (!token) {
    window.location.href = "login.html";
}


// =========================
// HTML Elements
// =========================

const messagesContainer =
    document.getElementById("messages");

const messageCount =
    document.getElementById("messageCount");

const searchInput =
    document.getElementById("searchInput");

const logoutBtn =
    document.getElementById("logoutBtn");


// Store all messages
let allContacts = [];


// =========================
// Load Messages
// =========================

async function loadMessages() {

    try {

        const response = await fetch(
            "http:///api/contacts",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        console.log(data);

        // Login expired
        if (response.status === 401) {

            localStorage.removeItem("adminToken");

            window.location.href = "login.html";

            return;
        }


        if (data.success) {

            allContacts = data.contacts;

            messageCount.textContent =
                allContacts.length;

            displayMessages(allContacts);

        } else {

            messagesContainer.textContent =
                "Could not load messages.";

        }

    } catch (error) {

        console.error("Error:", error);

        messagesContainer.textContent =
            "Could not connect to backend.";

    }
}


// =========================
// Display Messages
// =========================

function displayMessages(contacts) {

    messagesContainer.innerHTML = "";

    if (contacts.length === 0) {

        messagesContainer.innerHTML =
            "<p>No messages found.</p>";

        return;
    }


    contacts.forEach(contact => {

        const card =
            document.createElement("div");

        card.className = "message-card";


        card.innerHTML = `

            <h3>
                👤 ${contact.name}
            </h3>

            <p>
                <strong>📧 Email:</strong>
                ${contact.email}
            </p>

            <p>
                <strong>💬 Message:</strong>
                ${contact.message}
            </p>

            <p>
                <strong>📅 Date:</strong>
                ${new Date(
                    contact.createdAt
                ).toLocaleString()}
            </p>

            <button class="edit-btn">
                ✏️ Edit
            </button>

            <button class="delete-btn">
                🗑️ Delete
            </button>

        `;


        // =========================
        // Edit Button
        // =========================

        const editBtn =
            card.querySelector(".edit-btn");

        editBtn.addEventListener(
            "click",
            function () {

                editMessage(contact);

            }
        );


        // =========================
        // Delete Button
        // =========================

        const deleteBtn =
            card.querySelector(".delete-btn");

        deleteBtn.addEventListener(
            "click",
            function () {

                deleteMessage(contact._id);

            }
        );


        messagesContainer.appendChild(card);

    });

}


// =========================
// Delete Message
// =========================

async function deleteMessage(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this message?"
        );

    if (!confirmed) {
        return;
    }


    try {

        const response = await fetch(
            `https://sona-milkii-portfolio.onrender.com/api/contacts/${id}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                }
            }
        );


        const data =
            await response.json();

        console.log("Delete response:", data);


        if (response.status === 401) {

            localStorage.removeItem("adminToken");

            window.location.href =
                "login.html";

            return;
        }


        if (data.success) {

            alert(
                "Message deleted successfully!"
            );

            // Reload messages
            loadMessages();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(
            "Delete error:",
            error
        );

        alert(
            "Could not connect to backend."
        );

    }

}


// =========================
// Edit Message
// =========================

async function editMessage(contact) {

    const newName =
        prompt(
            "Enter name:",
            contact.name
        );

    if (newName === null) {
        return;
    }


    const newEmail =
        prompt(
            "Enter email:",
            contact.email
        );

    if (newEmail === null) {
        return;
    }


    const newMessage =
        prompt(
            "Enter message:",
            contact.message
        );

    if (newMessage === null) {
        return;
    }


    if (
        !newName.trim() ||
        !newEmail.trim() ||
        !newMessage.trim()
    ) {

        alert(
            "All fields are required."
        );

        return;
    }


    try {

        const response = await fetch(
            `https://sona-milkii-portfolio.onrender.com/api/contacts/${contact._id}`,
            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json",

                    "Authorization":
                        `Bearer ${token}`

                },

                body: JSON.stringify({

                    name: newName.trim(),

                    email: newEmail.trim(),

                    message: newMessage.trim()

                })

            }
        );


        const data =
            await response.json();


        if (response.status === 401) {

            localStorage.removeItem(
                "adminToken"
            );

            window.location.href =
                "login.html";

            return;
        }


        if (data.success) {

            alert(
                "Message updated successfully!"
            );

            loadMessages();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(
            "Edit error:",
            error
        );

        alert(
            "Could not connect to backend."
        );

    }

}


// =========================
// Search
// =========================

searchInput.addEventListener(
    "input",
    function () {

        const searchText =
            searchInput.value
                .toLowerCase()
                .trim();


        const filteredContacts =
            allContacts.filter(contact => {

                return (

                    contact.name
                        .toLowerCase()
                        .includes(searchText)

                    ||

                    contact.email
                        .toLowerCase()
                        .includes(searchText)

                    ||

                    contact.message
                        .toLowerCase()
                        .includes(searchText)

                );

            });


        displayMessages(
            filteredContacts
        );

    }
);


// =========================
// Logout
// =========================

logoutBtn.addEventListener(
    "click",
    function () {

        localStorage.removeItem(
            "adminToken"
        );

        window.location.href =
            "login.html";

    }
);


// =========================
// Start
// =========================

loadMessages();