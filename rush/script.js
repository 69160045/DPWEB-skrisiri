const searchInput = document.querySelector("#searchInput");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const cards = [...document.querySelectorAll(".food-card")];
const emptyState = document.querySelector("#emptyState");
let activeFilter = "all";

function updateDishes() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  cards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const name = card.dataset.name;
    const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
    const matchesSearch = name.includes(query) || card.textContent.toLowerCase().includes(query);
    const visible = matchesFilter && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    updateDishes();
  });
});
searchInput.addEventListener("input", updateDishes);

// Favourite buttons toggle their own saved/unsaved visual state.
document.querySelectorAll(".favorite-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const isFavourite = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isFavourite));
    button.textContent = isFavourite ? "♡" : "♥";
  });
});

// Theme toggle changes the page theme and remembers the choice in this browser.
const themeToggle = document.querySelector("#themeToggle");
if (localStorage.getItem("bkk-theme") === "dark") document.body.classList.add("dark");
themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkMode = document.body.classList.contains("dark");
  localStorage.setItem("bkk-theme", darkMode ? "dark" : "light");
  themeToggle.textContent = darkMode ? "☀" : "☾";
});

// Mobile navigation opens and closes when the menu button is pressed.
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
