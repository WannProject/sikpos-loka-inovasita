// Main JavaScript for Posyandu Loka System

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize smooth scrolling for anchor links
  initSmoothScrolling();

  // Initialize navbar toggler for mobile
  initMobileNavbar();

  // Initialize tooltips
  initTooltips();

  // Initialize form validation
  initFormValidation();
});

// Smooth scrolling for anchor links
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (href === "#") return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Mobile navbar initialization
function initMobileNavbar() {
  // Bootstrap handles navbar toggling automatically
  // This function is intentionally left empty
}

// Initialize tooltips
function initTooltips() {
  const tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
  );
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
}

// Basic form validation
function initFormValidation() {
  const forms = document.querySelectorAll(".needs-validation");

  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener(
      "submit",
      function (event) {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false
    );
  });
}

// Utility function to show alert messages
function showAlert(message, type = "info", container = null) {
  const alertContainer = container || document.querySelector(".container");
  if (!alertContainer) return;

  const alertElement = document.createElement("div");
  alertElement.className = `alert alert-${type} alert-dismissible fade show`;
  alertElement.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

  alertContainer.insertBefore(alertElement, alertContainer.firstChild);

  // Auto dismiss after 5 seconds
  setTimeout(() => {
    if (alertElement.parentNode) {
      alertElement.remove();
    }
  }, 5000);
}

// Loading state management
function setLoadingState(element, loading = true) {
  if (loading) {
    element.disabled = true;
    element.innerHTML =
      '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
  } else {
    element.disabled = false;
    element.innerHTML = element.getAttribute("data-original-text") || "Submit";
  }
}

// Format date for display
function formatDate(date, format = "DD/MM/YYYY") {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  switch (format) {
    case "DD/MM/YYYY":
      return `${day}/${month}/${year}`;
    case "YYYY-MM-DD":
      return `${year}-${month}-${day}`;
    case "DD MMM YYYY":
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      return `${day} ${months[d.getMonth()]} ${year}`;
    default:
      return d.toLocaleDateString("id-ID");
  }
}

// Calculate age from birth date
function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
}

// Format phone number
function formatPhoneNumber(phone) {
  const cleaned = phone.replace(/\D/g, "");

  if (cleaned.startsWith("62")) {
    return "+" + cleaned;
  } else if (cleaned.startsWith("0")) {
    return "+62" + cleaned.substring(1);
  } else {
    return "+62" + cleaned;
  }
}

// Validate Indonesian phone number
function isValidPhoneNumber(phone) {
  const cleaned = phone.replace(/\D/g, "");
  return /^(62|0)[8-9]\d{8,11}$/.test(cleaned);
}

// Export functions for use in other files
window.PosyanduApp = {
  showAlert,
  setLoadingState,
  formatDate,
  calculateAge,
  formatPhoneNumber,
  isValidPhoneNumber,
};
