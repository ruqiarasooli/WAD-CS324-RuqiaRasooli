// Intercept form submission.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("signupForm");
    const nameField = document.getElementById("fullName");
    const emailField = document.getElementById("email");
    const phoneField = document.getElementById("phone");
    const passwordField = document.getElementById("password");
    const educationField = document.getElementById("education");
    const locationGroup = form.querySelector(".location-options");
    const locationFields = form.querySelectorAll('input[name="location"]');

    const nameError = document.createElement("CreatingElement");
    nameError.classList.add("error-message");
    nameField.parentElement.appendChild(nameError);

    const emailError = document.createElement("CreatingElement");
    emailError.classList.add("error-message");
    emailField.parentElement.appendChild(emailError);

    const phoneError = document.createElement("CreatingElement");
    phoneError.classList.add("error-message");
    phoneField.parentElement.appendChild(phoneError);

    const passwordError = document.createElement("CreatingElement");
    passwordError.classList.add("error-message");
    passwordField.parentElement.appendChild(passwordError);

    const educationError = document.createElement("CreatingElement");
    educationError.classList.add("error-message");
    educationField.parentElement.appendChild(educationError);


    const locationError = document.createElement("CreatingElement");
    locationError.classList.add("error-message");
    locationGroup.appendChild(locationError);
// ================================================NAME Validation======================================================== 
function validateName() {
        const nameValue = nameField.value.trim();
        const nameRegex = /^[A-Za-z ]+$/;

        if (nameValue === "") {
            nameField.classList.add("invalid");
            nameError.textContent = "Name can't be blank.";

            return false;
        }

        if (!nameRegex.test(nameValue)) {
            nameField.classList.add("invalid");
            nameError.textContent = "Name must contain only letters and spaces.";

            return false;
        }
        nameField.classList.remove("invalid");
        nameError.textContent = "";
        return true;
    }     
// ==========================================EMAIL Validation+Regular Expression===============================================
function validateEmail() {
    const emailData = emailField.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  

    if (emailData === "") {
        emailField.classList.add("invalid");
        emailError.textContent = "Email can't be blank.";

        return false;
    }

    if (!emailRegex.test(emailData)) { 
        emailField.classList.add("invalid");
        emailError.textContent = "Please enter a valid email address.";

       
        return false;
    }

    emailField.classList.remove("invalid");
    emailError.textContent = "";
    return true;
}
//=======================================Phone No. Validation+Regular Expression=======================================
function validatePhone() {
    const phoneValue = phoneField.value.trim();
    const phoneRegex = /^03[0-9]{9}$/;

    if (phoneValue === "") {
        phoneField.classList.add("invalid");
        phoneError.textContent = "Phone number can't be blank.";
        
        return false;
    }

    if (!phoneRegex.test(phoneValue)) {
        phoneField.classList.add("invalid");
        phoneError.textContent = "Enter 11 digits, starting with 03.";
        
        return false;
    }

    phoneField.classList.remove("invalid");
    phoneError.textContent = "";
    return true;
}
//===================================Password Validation+Regular Expression========================================
function validatePassword() {
    const passwordValue = passwordField.value;

    if (passwordValue.trim() === "") {
        passwordField.classList.add("invalid");
        passwordError.textContent = "Password can't be blank.";
       
        return false;
    }

    if (passwordValue.length < 8) {
        passwordField.classList.add("invalid");
        passwordError.textContent = "Password must be at least 8 characters.";
       
        return false;
    }

    passwordField.classList.remove("invalid");
    passwordError.textContent = "";
    return true;
}
//=======================================Education DropDown=====================================
   function validateEducation() {
    if (educationField.value === "") {
        educationField.classList.add("invalid");
        educationError.textContent = "Please choose your education level.";
        return false;
        
    }

    educationField.classList.remove("invalid");
    educationError.textContent = "";
    return true;
}
//======================================Radio Button==============================================
function validateLocation() {
    const selectedLocation =
        form.querySelector('input[name="location"]:checked');

    if (selectedLocation === null) {
        locationGroup.classList.add("invalid-group");
        locationError.textContent = "Please choose a study location.";

       
        return false;
    }

    locationGroup.classList.remove("invalid-group");
    locationError.textContent = "";
    return true;
}
// =========================================Event Listeners for Validation========================================

    nameField.addEventListener("input", function () {
        validateName();
    });

    emailField.addEventListener("input", function () {
        validateEmail();
    });

    phoneField.addEventListener("input", function () {
        validatePhone();
    });

    passwordField.addEventListener("input", function () {
        validatePassword();
    });

    educationField.addEventListener("change", function () {
        validateEducation();
    });

   form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameCorrect = validateName();
    const emailCorrect = validateEmail();
    const phoneCorrect = validatePhone();
    const passwordCorrect = validatePassword();
    const educationCorrect = validateEducation();
    const locationCorrect = validateLocation();

// =================================Alert==========================================
    if (
        !nameCorrect || !emailCorrect || !phoneCorrect ||
        !passwordCorrect || !educationCorrect || !locationCorrect
    ) {
        alert("Please correct the fields marked in red.");
    }
});
// ========================================= Enhance User Experience: Change Border Color and Background Color on Focus and Blur =========================================
const AllInputFields = document.querySelectorAll("input[type=text], input[type=email], input[type= tel], input[type=password]");
AllInputFields.forEach( field => {
    field.addEventListener("focus", (e) => {
        e.target.style.borderColor = "blue";
        e.target.style.backgroundColor = "lavender" 
    });

    field.addEventListener("blur", (e) => {
        e.target.style.borderColor = "gray";
        e.target.style.backgroundColor = "white" 
    });

}); 

const changeFields = form.querySelectorAll(
    "select, input[name='location']"
);

changeFields.forEach(function (field) {
    field.addEventListener("change", function (e) {
        if (e.target.name === "location") {
            validateLocation();
        } else {
            validateEducation();
        }
    });
});

});

// const nameField= document.querySelector("#fullName")
// {
//     nameField.addEventListener("focus" , () => {
//         nameField.style.borderColor = "pink";
//     })
// }






