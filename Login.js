// login.js

const correctPassword = "teach123"; // Set your password here

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const errorMessage = document.getElementById("error-message");

  if (input === correctPassword) {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("app-container").style.display = "block";
    errorMessage.textContent = "";
  } else {
    errorMessage.textContent = "Incorrect password. Try again.";
  }
}
