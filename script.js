document.addEventListener("DOMContentLoaded", () => {
  // Highlight active navbar section as user scrolls
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-center a");

  const highlightNav = () => {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", highlightNav);
});