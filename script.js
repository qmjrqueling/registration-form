document.getElementById("regForm").addEventListener("submit", function(e){

    let fname = document.getElementById("fname").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;
    let error = document.getElementById("errorMsg");

    let namePattern = /^[A-Za-z]+$/;

    if(!namePattern.test(fname)){
        e.preventDefault();
        error.textContent = "First name should contain letters only";
        return;
    }

    if(email === ""){
        e.preventDefault();
        error.textContent = "Email is required";
        return;
    }

    if(pass !== confirm){
        e.preventDefault();
        error.textContent = "Passwords do not match";
        return;
    }

    error.textContent = "Form submitted successfully!";
});
