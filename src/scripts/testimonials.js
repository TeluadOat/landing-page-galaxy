const track = document.querySelector(".carousel-track");

let isDown = false;
let startX;
let scrollLeft;

// Mouse support
track.addEventListener("mousedown", (e) => {
    isDown = true;
    track.style.animationPlayState = "paused";
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
});

track.addEventListener("mouseleave", () => {
    if (isDown) {
        isDown = false;
        track.style.animationPlayState = "running";
    }
});

track.addEventListener("mouseup", () => {
    isDown = false;
    track.style.animationPlayState = "running";
});

track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX); // amount moved
    track.scrollLeft = scrollLeft - walk;
});

// Touch support
let touchStartX = 0;
let touchScrollLeft = 0;

track.addEventListener("touchstart", (e) => {
    track.style.animationPlayState = "paused";
    touchStartX = e.touches[0].pageX - track.offsetLeft;
    touchScrollLeft = track.scrollLeft;
}, { passive: true });

track.addEventListener("touchmove", (e) => {
    const x = e.touches[0].pageX - track.offsetLeft;
    const walk = (x - touchStartX);
    track.scrollLeft = touchScrollLeft - walk;
}, { passive: true });

track.addEventListener("touchend", () => {
    track.style.animationPlayState = "running";
});
