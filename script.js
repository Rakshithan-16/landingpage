function signup() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let terms = document.getElementById("terms").checked;

  if (email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  if (!terms) {
    alert("Please agree to terms");
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);
  alert("Sign Up Successful");
}

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let savedEmail = localStorage.getItem("email");
  let savedPassword = localStorage.getItem("password");

  if (email === savedEmail && password === savedPassword) {
    alert("Login Successful");
  } else {
    alert("Invalid details");
  }
}

function googleLogin() {
  alert("Google login demo only");
}