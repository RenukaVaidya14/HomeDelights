
// Background slider
const slides = document.querySelectorAll(".hero-bg-slide");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

if (slides.length > 0) {
  setInterval(nextSlide, 6000); // 6 seconds per slide
}

// Smooth scroll for nav & buttons (for browsers that need JS help)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.length > 1) {
      e.preventDefault();
      const el = document.querySelector(targetId);
      if (el) {
        window.scrollTo({
          top: el.offsetTop - 80,
          behavior: "smooth",
        });
      }
    }
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function onScroll() {
  const scrollPos = window.scrollY || window.pageYOffset;

  sections.forEach((section) => {
    const offsetTop = section.offsetTop - 120;
    const offsetBottom = offsetTop + section.offsetHeight;

    if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
      const id = section.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${id}`
        );
      });
    }
  });
}

window.addEventListener("scroll", onScroll);

// Reveal animations for .fade-in-up elements
const revealEls = document.querySelectorAll(".fade-in-up");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: just show them
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    nav.classList.toggle("open");
  });

  // Close nav when a link is clicked (mobile)
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      nav.classList.remove("open");
    });
  });
}

// Dummy form submit handling (no backend)
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! We have received your details and will contact you soon.");
    contactForm.reset();
  });
}


  const seq = document.querySelectorAll(".fade-seq");

  seq.forEach((img, i) => {
    setTimeout(() => {
      img.classList.add("fade-visible");
    }, 500 * (i + 1));
  });

// Reveal animations for .fade-in-up and new .fade-up-arch elements

if ("IntersectionObserver" in window) {
   const observer = new IntersectionObserver(
     (entries) => {
       entries.forEach((entry) => {
         if (entry.isIntersecting) {
          entry.target.classList.add("visible");
         observer.unobserve(entry.target);
         }
      });
    },
    {
    threshold: 0.2, // Can adjust this value
  }
 );

 revealEls.forEach((el) => observer.observe(el));
} else {
 // Fallback: just show them
 revealEls.forEach((el) => el.classList.add("visible"));
}