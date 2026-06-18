// Login Function

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "admin" &&
       password === "1234"){

        window.location.href =
        "dashboard.html";
    }
    else{

        document.getElementById("error")
        .innerHTML =
        "❌ Invalid Username or Password";
    }
}


// Grade Checker

function checkGrade(){

    let marks =
    document.getElementById("marks").value;

    let result = "";

    if(marks >= 90){
        result = "🔥 Grade A (Excellent)";
    }
    else if(marks >= 75){
        result = "👍 Grade B (Good)";
    }
    else if(marks >= 50){
        result = "🙂 Grade C (Average)";
    }
    else{
        result = "❌ Fail";
    }

    document.getElementById("gradeResult")
    .innerHTML = result;
}


// Random Number Generator

function generateRandom(){

    let random =
    Math.floor(Math.random() * 1000) + 1;

    document.getElementById("randomBox")
    .innerHTML = random;
}


// Logout

function logout(){

    window.location.href =
    "login.html";
}