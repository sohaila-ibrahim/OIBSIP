const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav_links a");

function setActive() {
  let current = "home";

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  // At the very bottom of the page, highlight the last section
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = sections[sections.length - 1].id;
  }

  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", setActive);
window.addEventListener("load", setActive);