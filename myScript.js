const swiper = new Swiper('.swiper', {
    direction: "horizontal",
    loop: true,
    slidesPerView: 2,
    autoplay: true,
    breakpoints: {
        768: {
            slidesPerView: 5
        },
        640: {
            slidesPerView: 3
        }

    }
})


const menuBtn = document.querySelector(".ri-menu-line");

menuBtn.addEventListener("click", () => {
    const navLink = document.querySelector(".navLink");
    navLink.classList.toggle("top-[20%]")
})