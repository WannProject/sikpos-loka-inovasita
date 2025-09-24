// Login page JavaScript

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const togglePassword = document.getElementById("togglePassword");
  const passwordField = document.getElementById("password");

  // Toggle password visibility
  if (togglePassword && passwordField) {
    togglePassword.addEventListener("click", function () {
      const type =
        passwordField.getAttribute("type") === "password" ? "text" : "password";
      passwordField.setAttribute("type", type);

      const icon = this.querySelector("i");
      icon.classList.toggle("fa-eye");
      icon.classList.toggle("fa-eye-slash");
    });
  }

  // Handle login form submission
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const role = document.getElementById("role").value;

      // Basic validation
      if (!username || !password || !role) {
        PosyanduApp.showAlert(
          "Mohon lengkapi semua field yang diperlukan",
          "danger"
        );
        return;
      }

      // Simulate login process
      const submitBtn = document.querySelector('button[type="submit"]');
      PosyanduApp.setLoadingState(submitBtn, true);

      // Demo login logic
      setTimeout(() => {
        if (isValidLogin(username, password, role)) {
          PosyanduApp.showAlert("Login berhasil! Mengalihkan...", "success");

          setTimeout(() => {
            // Redirect based on role
            switch (role) {
              case "admin":
                window.location.href = "admin/dashboard.html";
                break;
              case "kader":
                window.location.href = "kader/dashboard.html";
                break;
              case "ketua":
                window.location.href = "ketua/dashboard.html";
                break;
              case "staf":
                window.location.href = "staff/dashboard.html";
                break;
              default:
                window.location.href = "index.html";
            }
          }, 1500);
        } else {
          PosyanduApp.showAlert(
            "Username, password, atau role tidak valid",
            "danger"
          );
          PosyanduApp.setLoadingState(submitBtn, false);
        }
      }, 2000);
    });
  }

  // Demo auto-fill functionality
  setupDemoAutoFill();
});

// Demo login validation
function isValidLogin(username, password, role) {
  const validCredentials = {
    admin: { username: "admin", password: "admin123" },
    kader: { username: "kader1", password: "kader123" },
    ketua: { username: "ketua1", password: "ketua123" },
    staf: { username: "staf1", password: "staf123" },
  };

  const roleCredentials = validCredentials[role];
  return (
    roleCredentials &&
    roleCredentials.username === username &&
    roleCredentials.password === password
  );
}

// Setup demo auto-fill functionality
function setupDemoAutoFill() {
  const demoModal = document.getElementById("demoUsersModal");
  if (!demoModal) return;

  // Add click handlers to demo user rows
  const demoRows = demoModal.querySelectorAll("tbody tr");
  demoRows.forEach((row) => {
    row.style.cursor = "pointer";
    row.addEventListener("click", function () {
      const cells = this.querySelectorAll("td");
      const role = cells[0].querySelector(".badge").textContent.toLowerCase();
      const username = cells[1].textContent;
      const password = cells[2].textContent;

      // Fill the form
      document.getElementById("username").value = username;
      document.getElementById("password").value = password;
      document.getElementById("role").value = getRoleValue(role);

      // Close modal
      const modal = bootstrap.Modal.getInstance(demoModal);
      modal.hide();

      PosyanduApp.showAlert(
        "Demo credentials filled! Klik login untuk masuk.",
        "info"
      );
    });
  });
}

// Helper function to get role value
function getRoleValue(roleText) {
  const roleMap = {
    "admin": "admin",
    "kader": "kader",
    "ketua": "ketua",
    "staf": "staf"
  };
  return roleMap[roleText] || "";
}
