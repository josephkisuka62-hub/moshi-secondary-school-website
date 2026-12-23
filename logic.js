const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const links = nav.querySelectorAll("a");

// Open and close the menu on phones
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
links.forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

// Highlight the current section in the menu
window.addEventListener("scroll", () => {
  let current = "home";
  document.querySelectorAll("section").forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  links.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

// Show the current year
document.getElementById("year").textContent = new Date().getFullYear();