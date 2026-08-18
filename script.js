alert("Welcome to Sona Milkii's Portfolio!");

const myName = "Sona Milkii";
const myCountry = "Ethiopia";
const myUniversity = "Haramaya University";
const myDepartment = "Information Science";

let skills = 3;
let learningJavaScript = true;

console.log(myName);
console.log(myCountry);
console.log(myUniversity);
console.log(myDepartment);
console.log(skills);
console.log(learningJavaScript);


// =========================
// Download CV
// =========================

const button = document.getElementById("downloadBtn");

if (button) {
    button.addEventListener("click", function () {
        alert("Your CV will be available soon!");
    });
}


// =========================
// Welcome Message
// =========================

const welcomeMessage = document.getElementById("message");

if (welcomeMessage) {
    welcomeMessage.textContent = "Thanks for visiting my portfolio!";
}


// =========================
// Dark Mode
// =========================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
    });
}


// =========================
// Contact Form
// =========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("userMessage").value.trim();

        const formResult = document.getElementById("formResult");

        // Check fields
        if (!name || !email || !message) {
            formResult.textContent = "Please fill in all fields.";
            return;
        }

        try {

            const response = await fetch(
                "https://sona-milkii-portfolio.onrender.com/api/contact",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        message: message
                    })
                }
            );

            const data = await response.json();

            formResult.textContent = data.message;

            if (data.success) {
                contactForm.reset();
            }

        } catch (error) {

            console.error("Error:", error);

            formResult.textContent =
                "Could not connect to the backend.";
        }
    });
}