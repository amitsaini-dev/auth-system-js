let Password = "1234";
let Email = "amitsaini.ce@gmail.com";

let form = document.querySelector("form");

form.addEventListener("submit", function () {
    event.preventDefault();
    let enteredEmail = document.querySelector("#Email").value;
    let enteredPassword = document.querySelector("#Password").value;
    if (enteredEmail == Email && enteredPassword == Password) {
        alert("Login Successful!")
    }
    else {
        alert("Login Failed");
    }
})