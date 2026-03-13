function register(){

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

let user={name,email,password}

localStorage.setItem("ucab_user",JSON.stringify(user))

alert("Registration successful")

window.location="login.html"

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let user=JSON.parse(localStorage.getItem("ucab_user"))

if(user && user.email===email && user.password===password){

alert("Login successful")

window.location="book.html"

}else{

alert("Invalid login")

}

}