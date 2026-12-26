const profileButton = document.querySelector(".profile");

profileButton.addEventListener("pointerdown", () => {
  const submenu = document.querySelector(".submenu");
  submenu.classList.toggle("submenu_open");
});

document.addEventListener("pointerdown", event => {
  const submenu = document.querySelector(".submenu");

  if (!event.target.closest(".profile") && !event.target.closest(".submenu")) {
    submenu.classList.remove("submenu_open");
  }
});