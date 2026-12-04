/* =====================================
   1. MOBILE NAVIGATION MENU
===================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* =====================================
   2. DARK MODE TOGGLE
===================================== */

const themeToggle = document.querySelector(".theme-toggle");

// Restore previously selected theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");

}

// Update the button text
function updateThemeButton() {

    if (themeToggle) {

        themeToggle.textContent =
            document.body.classList.contains("dark-mode")
                ? "Light Mode"
                : "Dark Mode";

    }

}

updateThemeButton();

// Change theme when button is clicked
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        updateThemeButton();

    });

}


/* =====================================
   3. CONTACT FORM VALIDATION
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formStatus = document.getElementById("formStatus");

    const meetingDate = document.getElementById("meetingDate");

    // Prevent selecting a date in the past
    if (meetingDate) {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        meetingDate.min = `${year}-${month}-${day}`;

    }


    // Submit form
    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // Check HTML validation rules
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Get values from the form
        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const date = document.getElementById("meetingDate").value;

        const message = document.getElementById("message").value.trim();


        // Check that all fields contain information
        if (!name || !email || !phone || !subject || !date || !message) {

            formStatus.textContent = "Please fill in all fields.";

            formStatus.className = "error";

            return;

        }


        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formStatus.textContent = "Please enter a valid email address.";

            formStatus.className = "error";

            return;

        }


        // Validate message length
        if (message.length < 10) {

            formStatus.textContent =
                "Your message must contain at least 10 characters.";

            formStatus.className = "error";

            return;

        }


        // Show sending message
        formStatus.textContent = "Sending your message...";

        formStatus.className = "";


        // Prepare form data
        const formData = new FormData(contactForm);


        try {

            // Send form data using FormSubmit
            const response = await fetch(
                "https://formsubmit.co/ajax/your-email@example.com",
                {
                    method: "POST",

                    body: formData,

                    headers: {
                        "Accept": "application/json"
                    }
                }
            );


            if (!response.ok) {

                throw new Error("Message could not be sent.");

            }


            const result = await response.json();

            if (result.success === false || result.success === "false") {

                throw new Error("Message could not be sent.");

            }


            // Display success message
            formStatus.textContent =
                "Thank you, " + name +
                "! Your message was sent successfully.";

            formStatus.className = "success";

            // Clear the form
            contactForm.reset();


        } catch (error) {

            formStatus.textContent =
                "Sorry! Your message could not be sent. Please try again.";

            formStatus.className = "error";

            console.error("Form error:", error);

        }

    });


    // Clear status when the form is reset
    contactForm.addEventListener("reset", function () {

        formStatus.textContent = "";

        formStatus.className = "";

    });

}