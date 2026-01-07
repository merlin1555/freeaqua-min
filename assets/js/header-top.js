// header top
document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".header_top p");
    let index = 0;

    // Mostrar el primero
    items[index].classList.add("active");

    setInterval(() => {
        items[index].classList.remove("active");
        index = (index + 1) % items.length;
        items[index].classList.add("active");
    }, 8000);
});