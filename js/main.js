
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password";


function setModalVisible(visible) {
  const modal = document.querySelector(".modal");
  if (!modal) return;

  modal.style.display = visible ? "block" : "none";
}

function dismissModal() {
  setModalVisible(false);
}


function validateLogin(event) {
  if (event) event.preventDefault();

  const username = document.getElementById("uname")?.value.trim() ?? "";
  const password = document.getElementById("pwd")?.value ?? "";

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    window.location.href = "index.html";
  } else {
    setModalVisible(true);
  }

  return false;
}


function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const toggleButton = document.querySelector(".btn-toggle-nav");
  if (!sidebar) return;

  const isOpen = sidebar.classList.toggle("active");

  
  sidebar.style.width = isOpen ? "272px" : "50px";

  if (toggleButton) {
    toggleButton.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";
  }


  sidebar.querySelectorAll("li").forEach((item) => {
    item.style.opacity = isOpen ? "1" : "0";
    item.style.transition = "opacity 0.3s ease";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setModalVisible(false);

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", validateLogin);
  }
});
