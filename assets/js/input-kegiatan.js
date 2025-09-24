// Input Kegiatan JavaScript

document.addEventListener("DOMContentLoaded", function () {
  // Initialize activity selection
  initActivitySelection();

  // Initialize participant search
  initParticipantSearch();

  // Initialize form handlers
  initFormHandlers();

  // Set default date to today
  setDefaultDates();
});

// Initialize activity type selection
function initActivitySelection() {
  const activityCards = document.querySelectorAll(".activity-card");
  const inputForm = document.getElementById("inputForm");

  activityCards.forEach((card) => {
    card.addEventListener("click", function () {
      // Remove active class from all cards
      activityCards.forEach((c) => c.classList.remove("selected"));

      // Add active class to clicked card
      this.classList.add("selected");

      // Get activity type
      const activityType = this.getAttribute("data-activity");

      // Show input form
      inputForm.style.display = "block";

      // Show relevant form section
      showActivityForm(activityType);

      // Smooth scroll to form
      inputForm.scrollIntoView({ behavior: "smooth" });
    });
  });
}

// Show specific activity form
function showActivityForm(activityType) {
  // Hide all activity forms
  const activityForms = document.querySelectorAll(".activity-form");
  activityForms.forEach((form) => (form.style.display = "none"));

  // Show selected form
  const targetForm = document.getElementById(activityType + "Form");
  if (targetForm) {
    targetForm.style.display = "block";
  }
}

// Initialize participant search functionality
function initParticipantSearch() {
  const searchInput = document.getElementById("searchPeserta");
  const selectDropdown = document.getElementById("pesertaSelect");
  const selectedPeserta = document.getElementById("selectedPeserta");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase();
      filterParticipants(searchTerm, selectDropdown);
    });
  }

  if (selectDropdown) {
    selectDropdown.addEventListener("change", function () {
      if (this.value) {
        showSelectedParticipant(this.value);
        searchInput.value = "";
      }
    });
  }
}

// Filter participants based on search term
function filterParticipants(searchTerm, dropdown) {
  const options = dropdown.querySelectorAll("option");

  options.forEach((option) => {
    if (option.value === "") return; // Skip default option

    const text = option.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      option.style.display = "block";
    } else {
      option.style.display = "none";
    }
  });
}

// Show selected participant info
function showSelectedParticipant(participantId) {
  const selectedPeserta = document.getElementById("selectedPeserta");

  // Demo participant data
  const participants = {
    1: {
      name: "Budi Kecil",
      gender: "L",
      age: "2 tahun 10 bulan",
      parent: "Andi Wijaya",
    },
    2: {
      name: "Sari Kecil",
      gender: "P",
      age: "3 tahun 5 bulan",
      parent: "Maya Sari",
    },
    3: {
      name: "Rina Kecil",
      gender: "P",
      age: "1 tahun 8 bulan",
      parent: "Budi Santoso",
    },
    4: {
      name: "Ahmad Kecil",
      gender: "L",
      age: "4 tahun 2 bulan",
      parent: "Siti Nurhaliza",
    },
  };

  const participant = participants[participantId];
  if (participant && selectedPeserta) {
    selectedPeserta.innerHTML = `
            <div class="row">
                <div class="col-md-8">
                    <h6 class="mb-1">${participant.name}</h6>
                    <small>${
                      participant.gender === "L" ? "Laki-laki" : "Perempuan"
                    }, ${participant.age} | Orang Tua: ${
      participant.parent
    }</small>
                </div>
                <div class="col-md-4 text-end">
                    <button type="button" class="btn btn-sm btn-outline-primary" onclick="clearSelection()">
                        <i class="fas fa-times me-1"></i>Ganti
                    </button>
                </div>
            </div>
        `;
    selectedPeserta.style.display = "block";
  }
}

// Clear participant selection
function clearSelection() {
  const selectedPeserta = document.getElementById("selectedPeserta");
  const searchInput = document.getElementById("searchPeserta");
  const selectDropdown = document.getElementById("pesertaSelect");

  if (selectedPeserta) {
    selectedPeserta.style.display = "none";
  }

  if (searchInput) {
    searchInput.value = "";
  }

  if (selectDropdown) {
    selectDropdown.value = "";
  }
}

// Initialize form handlers
function initFormHandlers() {
  // Handle BMI calculation for penimbangan
  const beratInput = document.getElementById("beratBadan");
  const tinggiInput = document.getElementById("tinggiBadan");

  if (beratInput && tinggiInput) {
    beratInput.addEventListener("input", calculateNutritionStatus);
    tinggiInput.addEventListener("input", calculateNutritionStatus);
  }

  // Handle vaccine dose selection
  const vaksinSelect = document.getElementById("jenisVaksin");
  if (vaksinSelect) {
    vaksinSelect.addEventListener("change", function () {
      updateDosisOptions(this.value);
    });
  }

  // Handle schedule send option
  const scheduleSend = document.getElementById("scheduleSend");
  const scheduleDateTime = document.getElementById("scheduleDateTime");

  if (scheduleSend && scheduleDateTime) {
    scheduleSend.addEventListener("change", function () {
      if (this.value === "schedule") {
        scheduleDateTime.style.display = "block";
      } else {
        scheduleDateTime.style.display = "none";
      }
    });
  }
}

// Calculate nutrition status based on weight and height
function calculateNutritionStatus() {
  const berat = parseFloat(document.getElementById("beratBadan").value);
  const tinggi = parseFloat(document.getElementById("tinggiBadan").value);
  const statusGizi = document.getElementById("statusGizi");

  if (berat && tinggi && statusGizi) {
    // Simple BMI calculation (this would be more complex in real app)
    const bmi = berat / (tinggi / 100) ** 2;
    let status = "";

    if (bmi < 17) {
      status = "kurang";
    } else if (bmi < 25) {
      status = "baik";
    } else if (bmi < 30) {
      status = "cukup";
    } else {
      status = "buruk";
    }

    statusGizi.value = status;
  }
}

// Update dose options based on vaccine type
function updateDosisOptions(vaksinType) {
  const dosisSelect = document.getElementById("dosisKe");
  if (!dosisSelect) return;

  // Clear existing options
  dosisSelect.innerHTML = "";

  // Add options based on vaccine type
  const dosisOptions = {
    "hepatitis-b": ["1", "2", "3"],
    bcg: ["1"],
    polio: ["1", "2", "3", "4"],
    dpt: ["1", "2", "3", "booster"],
    hib: ["1", "2", "3"],
    pcv: ["1", "2", "3"],
    campak: ["1", "2"],
    mmr: ["1", "2"],
    varicella: ["1", "2"],
  };

  const options = dosisOptions[vaksinType] || ["1", "2", "3"];

  options.forEach((option) => {
    const optionElement = document.createElement("option");
    optionElement.value = option;
    optionElement.textContent = option;
    dosisSelect.appendChild(optionElement);
  });
}

// Set default dates
function setDefaultDates() {
  const today = new Date().toISOString().split("T")[0];
  const now = new Date().toTimeString().slice(0, 5);

  // Set default dates
  const dateInputs = ["tanggalTimbang", "tanggalImunisasi", "tanggalPeriksa"];

  dateInputs.forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.value = today;
    }
  });

  // Set default time
  const timeInput = document.getElementById("waktuTimbang");
  if (timeInput) {
    timeInput.value = now;
  }
}

// Reset form function
function resetForm() {
  // Clear all activity selections
  const activityCards = document.querySelectorAll(".activity-card");
  activityCards.forEach((card) => card.classList.remove("selected"));

  // Hide input form
  const inputForm = document.getElementById("inputForm");
  if (inputForm) {
    inputForm.style.display = "none";
  }

  // Clear all form fields
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.reset();
  });

  // Clear participant selection
  clearSelection();

  // Reset default dates
  setDefaultDates();

  PosyanduApp.showAlert("Form berhasil direset", "info");
}

// Make functions available globally
window.clearSelection = clearSelection;
window.resetForm = resetForm;
