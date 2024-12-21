const roles = ["Full-Stack Developer <>>", "Software Engineer ;;"];
let currentRoleIndex = 0; // Start with the first role
let currentText = "";
let deleting = false; // Are we deleting text?
let charIndex = 0;

const staticText = ""; // Your fixed name
const dynamicTextElement = document.getElementById("dynamic-text");

function typeEffect() {
  const currentRole = roles[currentRoleIndex];

  // Typing logic
  if (!deleting && charIndex < currentRole.length) {
    currentText += currentRole[charIndex];
    charIndex++;
  }
  // Deleting logic
  else if (deleting && charIndex > 0) {
    currentText = currentText.slice(0, -1);
    charIndex--;
  }

  // Move to the next role
  if (charIndex === currentRole.length && !deleting) {
    deleting = true; // Start deleting after fully typed
    setTimeout(typeEffect, 1000); // Pause before deleting
    return;
  } else if (deleting && charIndex === 0) {
    deleting = false; // Switch to typing the next role
    currentRoleIndex = (currentRoleIndex + 1) % roles.length; // Loop roles
  }

  // Update text on the page
  dynamicTextElement.textContent = staticText + currentText;

  // Recursive call with delay
  setTimeout(typeEffect, deleting ? 50 : 100); // Deleting is faster than typing
}

// Start the effect
typeEffect();
