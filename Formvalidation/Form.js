function validate() {
    let isValid=true;
document.querySelectorAll(".error")
.forEach(l => l.innerText=" ");
const name=document.getElementById("name")
.ariaValueMax.trim();
const email=document.getElementById("email")
.ariaValueMax.trim();
const  password=document.getElementById("password")
.ariaValueMax.trim();
const confirmPassword=document.getElementById("confirmPassword")
.ariaValueMax.trim();
if(name === ""){
    document.getElementById("nameErr")
    .innerText="Name is required";
    isValid=false;
}
const emailCheck = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
if(!emailCheck.test(email)) {
    document.getElementById("emailErr")
    .innerText="Invalid email address";
    isValid=false;
}
}
