const loginForm =
    document.getElementById("loginForm");

loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        const username =
            document.getElementById(
                "username"
            ).value.trim();

        const password =
            document.getElementById(
                "password"
            ).value;

        const loginResult =
            document.getElementById(
                "loginResult"
            );

        try {

            const response =
                await fetch(
                    "http://localhost:3000/api/login",
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body: JSON.stringify({

                            username,
                            password

                        })

                    }
                );

            const data =
                await response.json();

            if (data.success) {

                localStorage.setItem(
                    "adminToken",
                    data.token
                );

                loginResult.textContent =
                    "Login successful!";

                window.location.href =
                    "admin.html";

            } else {

                loginResult.textContent =
                    data.message;

            }

        } catch (error) {

            console.error(error);

            loginResult.textContent =
                "Could not connect to backend.";

        }

    }
);