
const classes = [
  { n: 1, icon: "🌈", color: "#fff0f4" },
  { n: 2, icon: "🎨", color: "#fff5df" },
  { n: 3, icon: "🧩", color: "#eaf4ff" },
  { n: 4, icon: "🔬", color: "#e8fff2" },
  { n: 5, icon: "🚀", color: "#f2ebff" },
  { n: 6, icon: "📚", color: "#fff0f4" },
  { n: 7, icon: "💡", color: "#fff5df" },
  { n: 8, icon: "🧪", color: "#eaf4ff" },
  { n: 9, icon: "🎯", color: "#e8fff2" },
  { n: 10, icon: "🏆", color: "#f2ebff" },
  { n: 11, icon: "⚡", color: "#fff0f4" },
  { n: 12, icon: "🎓", color: "#fff5df" }
];

const grid = document.getElementById("classGrid");

function renderClasses() {
  if (!grid) return;

  grid.innerHTML = classes.map(item => `
    <a class="class-card"
       href="courses.html?class=${item.n}"
       style="background:${item.color}">
      <div class="class-icon">${item.icon}</div>
      <h3>Class ${item.n}</h3>
      <p>Explore learning resources →</p>
    </a>
  `).join("");
}

// Language system
let currentLanguage = "en";

function changeLanguage() {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";

  document.querySelectorAll("[data-en][data-hi]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });

  document.documentElement.lang =
    currentLanguage === "hi" ? "hi" : "en";

  const button = document.getElementById("langBtn");

  if (button) {
    button.textContent =
      currentLanguage === "en" ? "हिंदी" : "English";
  }
}

// Mobile navigation
function setupNavigation() {
  const menuButton = document.getElementById("menuBtn");
  const nav = document.getElementById("navMenu");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }
}

// Footer year
function setFooterYear() {
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

// Start website
document.addEventListener("DOMContentLoaded", () => {
  renderClasses();
  setupNavigation();
  setFooterYear();

  const languageButton = document.getElementById("langBtn");

  if (languageButton) {
    languageButton.addEventListener("click", changeLanguage);
  }
});
