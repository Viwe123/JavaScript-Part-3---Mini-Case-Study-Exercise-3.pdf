// js/main.js

// Demo credentials. Replace these with server-side authentication in production.
// Client-side credentials are visible to anyone inspecting the page.
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password";

/**
 * Show or hide the login error modal.
 * The modal is hidden by default in case the stylesheet does not hide it.
 */
function setModalVisible(visible) {
  const modal = document.querySelector(".modal");
  if (!modal) return;

  modal.style.display = visible ? "block" : "none";
}

function dismissModal() {
  setModalVisible(false);
}

/**
 * Validate the login form, prevent its default submission, and authenticate.
 * Can be called by the form's existing onclick handler.
 */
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

/**
 * Toggle the sidebar between its closed and expanded states.
 * Existing CSS can use the `active` class for its transitions.
 */
function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const toggleButton = document.querySelector(".btn-toggle-nav");
  if (!sidebar) return;

  const isOpen = sidebar.classList.toggle("active");

  // Set dimensions directly to preserve the required widths.
  sidebar.style.width = isOpen ? "272px" : "50px";

  if (toggleButton) {
    toggleButton.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";
  }

  // Fade sidebar links in and out with the sidebar state.
  sidebar.querySelectorAll("li").forEach((item) => {
    item.style.opacity = isOpen ? "1" : "0";
    item.style.transition = "opacity 0.3s ease";
  });
}

// Initialize UI behavior after the document is ready.
document.addEventListener("DOMContentLoaded", () => {
  setModalVisible(false);

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    // Use the submit event so Enter-key submissions are handled as well.
    loginForm.addEventListener("submit", validateLogin);
  }
});