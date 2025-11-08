console.log("index.js loaded");

// Wait until the Document Object Model (DOM) is fully loaded before running any scripts
document.addEventListener("DOMContentLoaded", () => {
  // Get references to key HTML form elements
  const form = document.getElementById("wageForm");
  const submitBtn = document.getElementById("submitBtn");
  const resetBtn = document.getElementById("resetBtn");
  const outputYearly = document.getElementById("outputDivYearly");
  const outputHourly = document.getElementById("outputDivHourly");
  const careerSubmitBtn = document.getElementById("careerSubmitBtn");
  const careerRadios = document.querySelectorAll("input[name='career']");

  formatCurrencyInput(document.getElementById("startingSalary"));
  formatCurrencyInput(document.getElementById("currentSalary"));
  formatCurrencyInput(document.getElementById("startingRate"), true);
  formatCurrencyInput(document.getElementById("currentRate"), true);

  // Handle HTML wage form submission
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent page reload
      handleSubmit(); // Run custom logic
    });
  }

  // Add ripple effect on submit button click
  if (submitBtn) {
    submitBtn.addEventListener("click", function (e) {
      const circle = document.createElement("span");
      circle.style.left = `${e.offsetX}px`;
      circle.style.top = `${e.offsetY}px`;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600); // Remove ripple after animation
    });
  }

  // Clear output when reset button is clicked
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      outputYearly.textContent = "";
      outputHourly.textContent = "";
    });
  }

  // Handle HTML career selection form submission
  if (careerSubmitBtn) {
    careerSubmitBtn.addEventListener("click", handleCareerSelection);
  }
});

// Calculate and display salary and hourly rate increases
function handleSubmit() {
  // Helper to clean currency input: remove $ and commas
  function cleanCurrency(value) {
    return parseFloat(value.replace(/[^0-9]/g, ""));
  }

  // Get and clean input values
  const startingSalary = cleanCurrency(document.getElementById("startingSalary").value);
  const currentSalary = cleanCurrency(document.getElementById("currentSalary").value);
  const startingRate = cleanCurrency(document.getElementById("startingRate").value);
  const currentRate = cleanCurrency(document.getElementById("currentRate").value);

  // Calculate percent increases
  const salaryIncrease = calculatePercentIncrease(startingSalary, currentSalary);
  const rateIncrease = calculatePercentIncrease(startingRate, currentRate);

  // Update output areas
  updateOutput("outputDivYearly", salaryIncrease, "Annual salary");
  updateOutput("outputDivHourly", rateIncrease, "Hourly rate");
}

// Helper function to calculate percent increase
function calculatePercentIncrease(start, current) {
  if (isNaN(start) || isNaN(current) || start === 0) return null;
  return 100 * ((current - start) / start);
}

// Helper function to display output messages
function updateOutput(id, value, label) {
  const output = document.getElementById(id);
  if (!output) return;
  output.textContent = value === null
    ? `Please enter a valid ${label}`
    : `${label} increased by ${value.toFixed(2)}%`;
  output.classList.add("show");
}

function formatCurrencyInput(input, isHourly = false) {
  input.addEventListener("input", () => {
    // Allow only digits and one decimal point (for hourly)
    let value = input.value.replace(/[^0-9.]/g, "");

    if (isHourly) {
      // Limit to two decimal places
      const parts = value.split(".");
      if (parts.length > 2) value = parts[0] + "." + parts[1]; // Remove extra dots
      if (parts[1]?.length > 2) value = parts[0] + "." + parts[1].slice(0, 2);
    }

    input.value = value;
  });
}

  
  // Remove $ on focus
  input.addEventListener("focus", () => {
    input.value = input.value.replace(/^\$/, "");
  });

// Display career info based on selected radio button
function handleCareerSelection() {
  const selected = document.querySelector('input[name="career"]:checked');
  const messageDiv = document.getElementById('careerMessage');

  // Career messages and styling classes
  const messages = {
    "Web Developer": "Average salary is $72,207 and the projected growth rate over the next year is 7%.",
    "business intelligence analyst": "Average salary is $91,358 and the projected growth rate over the next year is 20.96%",
    "data analyst": "Average salary is $97,704 and the projected growth rate over the next year is 23%",
    "data scientist": "Average salary is $133,000 and the projected growth rate over the next year is 33.5%",
    "database administrator": "Average salary is $92,582 and the projected growth rate over the next year is 4%",
    "network engineer": "Average salary is $88,276 and the projected growth rate over the next year is 5%",
    "software engineer": "Average salary is $125,995 and the projected growth rate over the next year is 17%",
    "web content specialist": "Average salary is $52,229 and the projected growth rate over the next year is 13%",
    "IT analyst": "Average salary is $74,893 and the projected growth rate over the next year is 33%",
    "IT technician": "Average salary is $74,975 and the projected growth rate over the next year is 10%",
    "cybersecurity specialist": "Average salary is $111,431 and the projected growth rate over the next year is 31.5%"
  };

  const classMap = {
    "Web Developer": "web-developer",
    "business intelligence analyst": "business-intelligence-analyst",
    "data analyst": "data-analyst",
    "data scientist": "data-scientist",
    "database administrator": "database-administrator",
    "network engineer": "network-engineer",
    "software engineer": "software-engineer",
    "web content specialist": "web-content-specialist",
    "IT analyst": "it-analyst",
    "IT technician": "it-technician",
    "cybersecurity specialist": "cybersecurity-specialist"
  };

  // Reset previous styles
  messageDiv.className = "career-card";

  // Display selected career info
  if (selected && selected.value) {
    const message = messages[selected.value];
    const themeClass = classMap[selected.value];
    messageDiv.textContent = `You selected: ${selected.value}. ${message}`;
    messageDiv.classList.add("show");
    if (themeClass) {
      messageDiv.classList.add(themeClass);
    }
  } else {
    messageDiv.textContent = 'No career selected.';
    messageDiv.classList.remove("show");
  }
}
