const html = document.querySelector("html");
const btn = document.querySelector("#changeBtn");

function toggleTheme() {
  html.classList.toggle("dark");
}

btn.addEventListener("click", toggleTheme);
