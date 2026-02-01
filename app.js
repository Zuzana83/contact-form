const contactForm = document.getElementById("contactForm");
const successMsgEl = document.querySelector(".success-msg");
const firstNameEl = document.getElementById("firstName");
const lastNameEl = document.getElementById("lastName");
const emailEl = document.getElementById("email");
const userMsgEl = document.querySelector(".form-message");
const checkboxInput = contactForm.querySelector("#agree");
const radioBtnsErr = document.querySelector(".error-radio-btns");

// general error state of form
let errorState = false;

// real-time input formatting and validation
firstNameEl.addEventListener("focus", () => {
    firstNameEl.classList.remove("error");
})

lastNameEl.addEventListener("focus", () => {
    lastNameEl.classList.remove("error");
});

emailEl.addEventListener("focus", () => {
    emailEl.classList.remove("error");
});

userMsgEl.addEventListener("focus", () => {
    userMsgEl.classList.remove("error");
});

// validate first name and last name
function validateNameElement(element) {
    const value = element.value.trim();
    // check if empty 
    if(value === "") {
        element.classList.add("error");
        return false;
    }
    // check if contains only letters
    if(!/^[a-zA-Z\s-]+$/.test(value)) {
        element.classList.add("error");
        return false;
    }
    // if valid remove error class
    element.classList.remove("error");
    return true;
}

// validate email
function validateEmail() {
    const value = emailEl.value.trim();
    if(value === "") {
        emailEl.classList.add("error");
        return false;
    }
    // check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(value)) {
        emailEl.classList.add("error");
        return false;
    }

    emailEl.classList.remove("error");
    return true;
}

// message validation
function validateMessage() {
    const value = userMsgEl.value.trim();
    if(value === "") {
        userMsgEl.classList.add("error");
        return false;
    }

    userMsgEl.classList.remove("error");
    return true;
}

// Checkbox validation
function validateCheckbox() {
    if(!checkboxInput.checked) {
        checkboxInput.classList.add("error");
        return false;
    }
    checkboxInput.classList.remove("error");
    return true;
}

// validate radio button
function validateQueryMethod() {
    const radioInputs = [...document.querySelectorAll(".query-input-grid input[type='radio']")];
    const isChecked = radioInputs.some(radio => radio.checked);

    if(!isChecked) {
        // radioInputs.forEach(radio => {
        //     radio.parentElement.classList.add("error");
        // })
        radioBtnsErr.classList.add("error");
        return false;
    }
    // radioInputs.forEach(radio => {
    //     radio.parentElement.classList.remove("error");
    // })
    radioBtnsErr.classList.remove("error");
    return true;
}

// add real-time validation on input change
firstNameEl.addEventListener("input", () => validateNameElement(firstNameEl));
lastNameEl.addEventListener("input", () => validateNameElement(lastNameEl));
emailEl.addEventListener("input", validateEmail);
userMsgEl.addEventListener("input", validateMessage);
const radioInputs = [...document.querySelectorAll(".query-input-grid input[type='radio']")];
radioInputs.forEach(radio => {
    radio.addEventListener("change", validateQueryMethod);
});
checkboxInput.addEventListener("change", validateCheckbox);


function showSuccessMessage(el) {
    el.classList.add("show-msg");
    const timeout = setTimeout(function() {
        el.classList.remove("show-msg");
    }, 2000);
}

// form submission
contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // run all validation functions
    const isFirstNameValid = validateNameElement(firstNameEl);
    const isLastNameValid = validateNameElement(lastNameEl);
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();
    const isQueryMethodValid = validateQueryMethod();
    const isCheckboxValid = validateCheckbox();

    // check if all validations passed
    const isFormValid = isFirstNameValid && isLastNameValid && isEmailValid && isMessageValid && isQueryMethodValid && isCheckboxValid;

    // console.log(isFirstNameValid, isLastNameValid,isEmailValid,isMessageValid,isQueryMethodValid,isCheckboxValid);

    if(isFormValid) {
        // alert("Form submitted successfully!")
        showSuccessMessage(successMsgEl);
        contactForm.reset();
    } else {
        console.log("something went wrong");
    }
});

