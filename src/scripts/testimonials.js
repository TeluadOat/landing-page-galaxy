const track = document.querySelector(".carousel-track");

let isDown = false;
let startX;
let scrollLeft;

//pause on mouse down
track.addEventListener("mousedown", (e) => {
    isDown = true;
    track.style.animationPlayState = "paused";
    startX = e.pageX;
    scrollLeft = track.scrollLeft
})

track.addEventListener("mouseup", () => {
    isDown = false;
    track.style.animationPlayState = "running";
});

//Touch support for swipe
let touchStartX = 0;
track.addEventListener("touchstart", (e) => {
    track.style.animationPlayState = "paused";
    touchStartX = e.touches[0].clientX;
})

track.addEventListener("touchend", (e) => {
    let touchEndX = e.changedTouches[0].clientX;
    let diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            track.style.transform = "translateX(-220px)";
        } else {
            track.style.transform = "translateX(220px)"
        }
    }
    setTimeout(() => {
        track.style.animationPlayState = "running";
        track.style.transform = "";
    }, 500);
})
