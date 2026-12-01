export const menu = document.querySelector("#menu"),
  links = document.querySelector("#links");
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
