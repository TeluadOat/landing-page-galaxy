// Hero Section

const scrollArrow = document.querySelector(".scroll-arrow");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        scrollArrow.classList.add("scroll-arrow-hidden")
    } else {
        scrollArrow.classList.remove("scroll-arrow-hidden")
    }
})