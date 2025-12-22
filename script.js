window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  const hero = document.querySelector(".hero");

  if (!header || !hero) return;

  const heroHeight = hero.offsetHeight;

  if (window.scrollY > heroHeight - 80) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
