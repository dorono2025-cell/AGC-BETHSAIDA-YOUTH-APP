
function register(){
let name=document.getElementById("name").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

firebase.auth().createUserWithEmailAndPassword(email,password)
.then(()=>{
firebase.database().ref("members/"+Date.now()).set({name,email})
alert("Account created")
})
}

function login(){
let email=document.getElementById("email").value
let password=document.getElementById("password").value

firebase.auth().signInWithEmailAndPassword(email,password)
.then(()=>{window.location="profile.html"})
}

function addPrayer(){
let text=document.getElementById("prayer").value
firebase.database().ref("prayers").push({text})
}

function loadPrayers(){
firebase.database().ref("prayers").on("value",snap=>{
let box=document.getElementById("prayerList")
box.innerHTML=""
snap.forEach(c=>{
box.innerHTML+=`<div class="listBox">${c.val().text}</div>`
})
})
}
