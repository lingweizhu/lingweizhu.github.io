const languageLink = document.querySelector(".language");

function keepSection() {
  languageLink.hash = window.location.hash;
}

keepSection();
window.addEventListener("hashchange", keepSection);
