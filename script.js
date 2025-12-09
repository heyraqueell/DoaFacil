window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    const heroHeight = document.querySelector(".hero").offsetHeight;

    if (window.scrollY > heroHeight - 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
