document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    const successBanner = document.getElementById("successBanner");

    form.addEventListener("submit", function (e) {
        e.preventDefault();


        clearErrors();

        let isValid = true;


        const studentName = document.getElementById("studentName");
        const email = document.getElementById("email");
        const mobile = document.getElementById("mobile");
        const dob = document.getElementById("dob");
        const gender = document.getElementById("gender");
        const course = document.getElementById("course");
        const address = document.getElementById("address");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");


        if (!studentName.value.trim()) {
            showError(studentName, "nameError", "Student Name is required.");
            isValid = false;
        }


        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, "emailError", "Email address is required.");
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            showError(email, "emailError", "Enter a valid email address.");
            isValid = false;
        }

        const mobilePattern = /^[6-9]\d{9}$/;
        if (!mobile.value.trim()) {
            showError(mobile, "mobileError", "Mobile number is required.");
            isValid = false;
        } else if (!mobilePattern.test(mobile.value.trim())) {
            showError(mobile, "mobileError", "Enter a valid 10-digit mobile number.");
            isValid = false;
        }


        if (!dob.value) {
            showError(dob, "dobError", "Date of Birth is required.");
            isValid = false;
        }


        if (!gender.value) {
            showError(gender, "genderError", "Please select a gender.");
            isValid = false;
        }


        if (!course.value) {
            showError(course, "courseError", "Please select a course.");
            isValid = false;
        }


        if (!address.value.trim()) {
            showError(address, "addressError", "Address is required.");
            isValid = false;
        }


        const digitPattern = /\d/;
        if (!password.value) {
            showError(password, "passwordError", "Password is required.");
            isValid = false;
        } else if (!digitPattern.test(password.value)) {
            showError(password, "passwordError", "Password must contain at least 1 digit.");
            isValid = false;
        }

        // 9. Confirm Password Match
        if (!confirmPassword.value) {
            showError(confirmPassword, "confirmPasswordError", "Confirm Password is required.");
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            showError(confirmPassword, "confirmPasswordError", "Passwords do not match.");
            isValid = false;
        }

        // 10. Successful Form Submission
        if (isValid) {
            const name = studentName.value.trim();
            const welcomeText = `Registration Successful! Welcome, ${name}.`;

            // 1. Popup Alert Window
            alert(welcomeText);

            // 2. Visible Banner Display
            if (successBanner) {
                successBanner.textContent = welcomeText;
                successBanner.classList.remove("hidden");
                successBanner.scrollIntoView({ behavior: "smooth", block: "center" });
            }

            form.reset();
        }
    });

    // Reset Button Handler
    form.addEventListener("reset", function () {
        clearErrors();
        if (successBanner) {
            successBanner.classList.add("hidden");
            successBanner.textContent = "";
        }
    });


    function showError(inputElement, errorId, message) {
        inputElement.classList.add("input-error");
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    function clearErrors() {
        const errorInputs = document.querySelectorAll(".input-error");
        errorInputs.forEach(input => input.classList.remove("input-error"));

        const errorTexts = document.querySelectorAll(".error-text");
        errorTexts.forEach(el => el.textContent = "");
    }
});