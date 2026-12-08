
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Theme switching
const savedTheme = localStorage.getItem("astra-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

function updateThemeIcon() {
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  localStorage.setItem("astra-theme", isDark ? "dark" : "light");
  updateThemeIcon();
});

// Mobile navigation
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Copy terminal commands
document.querySelectorAll(".copy-button").forEach(button => {
  button.addEventListener("click", async () => {
    const command = button.dataset.copy;

    try {
      await navigator.clipboard.writeText(command);

      button.textContent = "Copied!";

      setTimeout(() => {
        button.textContent = "Copy";
      }, 1500);
    } catch {
      button.textContent = "Copy failed";
    }
  });
});
