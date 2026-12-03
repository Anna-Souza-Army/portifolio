const btnTop = document.querySelector(".btn-top");
window.addEventListener("scroll", () => {
    btnTop.classList.toggle("visivel", window.scrollY > 300);
});
btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});