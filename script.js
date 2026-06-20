// ===== SKILLS DATA =====
// I made this a list so I don't have to write each skill in HTML by hand.
var skills = ["HTML", "CSS", "JavaScript", "Git", "Responsive Design", "VS Code"];

// Get the box where skills will show up
var skillsContainer = document.getElementById("skillsContainer");

// Loop through the skills list and add each one to the page
for (var i = 0; i < skills.length; i++) {
  var skillDiv = document.createElement("div");
  skillDiv.className = "skill-item";
  skillDiv.textContent = skills[i];
  skillsContainer.appendChild(skillDiv);
}

// ===== PROJECTS DATA =====
// Each project is an object with a title, description and tags.
var projects = [
  {
    title: "Personal Portfolio Website",
    description: "This website! Made with HTML, CSS and JavaScript for my web dev class.",
    tags: "HTML, CSS, JavaScript"
  },
  {
    title: "Simple Calculator",
    description: "A calculator that can add, subtract, multiply and divide two numbers.",
    tags: "JavaScript, DOM"
  },
  {
    title: "To-Do List App",
    description: "An app where you can add and delete tasks from a list.",
    tags: "JavaScript, LocalStorage"
  }
];

var projectsContainer = document.getElementById("projectsContainer");

// Loop through the projects list and build a card for each one
for (var j = 0; j < projects.length; j++) {
  var card = document.createElement("div");
  card.className = "project-card";

  var titleEl = document.createElement("h3");
  titleEl.textContent = projects[j].title;

  var descEl = document.createElement("p");
  descEl.textContent = projects[j].description;

  var tagsEl = document.createElement("p");
  tagsEl.className = "tags";
  tagsEl.textContent = "Tools used: " + projects[j].tags;

  card.appendChild(titleEl);
  card.appendChild(descEl);
  card.appendChild(tagsEl);

  projectsContainer.appendChild(card);
}

// ===== DARK MODE TOGGLE =====
var darkModeBtn = document.getElementById("darkModeBtn");

// Check if dark mode was turned on before (saved in localStorage)
if (localStorage.getItem("darkMode") === "yes") {
  document.body.classList.add("dark");
  darkModeBtn.textContent = "Light Mode";
}

darkModeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  // Save the choice so it stays after refreshing the page
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("darkMode", "yes");
    darkModeBtn.textContent = "Light Mode";
  } else {
    localStorage.setItem("darkMode", "no");
    darkModeBtn.textContent = "Dark Mode";
  }
});

// ===== MOBILE MENU TOGGLE =====
var menuIcon = document.getElementById("menuIcon");
var navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

// ===== CONTACT FORM VALIDATION =====
var contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the form from refreshing the page

  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var messageInput = document.getElementById("message");

  var nameError = document.getElementById("nameError");
  var emailError = document.getElementById("emailError");
  var messageError = document.getElementById("messageError");
  var successMsg = document.getElementById("successMsg");

  // Reset old error messages first
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMsg.textContent = "";

  var isValid = true;

  // Check name is not empty
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  // Check email has an @ and a . in it (simple check)
  if (emailInput.value.indexOf("@") === -1 || emailInput.value.indexOf(".") === -1) {
    emailError.textContent = "Please enter a valid email.";
    isValid = false;
  }

  // Check message is not too short
  if (messageInput.value.trim().length < 10) {
    messageError.textContent = "Message should be at least 10 characters.";
    isValid = false;
  }

  // If everything is filled correctly, show a success message
  if (isValid) {
    successMsg.textContent = "Thanks! Your message has been sent.";
    contactForm.reset();
  }
});
