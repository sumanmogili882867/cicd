
document.addEventListener("DOMContentLoaded", function() {

    // LOGIN

    const loginForm = document.getElementById("login-form");

    if (loginForm) {

        loginForm.addEventListener("submit", async function(event) {

            event.preventDefault();

            const form = new FormData(loginForm);

            const message = document.getElementById("form-message");

            try {

                const result = await apiRequest(
                    "/api/auth/login",
                    {
                        method: "POST",

                        body: JSON.stringify({

                            email: form.get("email"),

                            password: form.get("password")

                        })
                    }
                );

                const token = result.token || result.accessToken;

                if (token) {
                    localStorage.setItem("myapp_token", token);
                }

                localStorage.setItem(
                    "myapp_user",
                    JSON.stringify(result.user || {
                        email: form.get("email")
                    })
                );

                window.location.href = "products.html";

            } catch (error) {

                message.textContent = error.message;

            }

        });

    }


    // REGISTER

    const registerForm = document.getElementById("register-form");

    if (registerForm) {

        registerForm.addEventListener("submit", async function(event) {

            event.preventDefault();

            const form = new FormData(registerForm);

            const message = document.getElementById("form-message");

            try {

                await apiRequest(
                    "/api/auth/register",
                    {
                        method: "POST",

                        body: JSON.stringify({

                            name: form.get("name"),

                            email: form.get("email"),

                            password: form.get("password")

                        })
                    }
                );

                message.style.color = "green";

                message.textContent =
                    "Registration successful! Please login.";

            } catch (error) {

                message.textContent = error.message;

            }

        });

    }

});
