const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".desktop-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("open");
  navigation.classList.toggle("mobile-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navigation.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    menuButton.classList.remove("open");
    navigation.classList.remove("mobile-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
