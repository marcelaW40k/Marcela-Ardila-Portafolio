/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* CLOSE MENU ON LINK CLICK */

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

/* =========================
   REVEAL ANIMATION
========================= */

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        // Optional: stop observing after animation
        // observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  }
);

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

/* =========================
   FOOTER YEAR
========================= */

const footerText = document.querySelector(".footer p");

if (footerText) {
  footerText.textContent = `© ${new Date().getFullYear()} Marcela Patiño. Todos los derechos reservados.`;
}

/* =========================
   SCROLL TOP BUTTON
========================= */

const scrollTopBtn = document.getElementById("scrollTopBtn");

/* SHOW/HIDE BUTTON ON SCROLL */

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

/* SMOOTH SCROLL TO TOP */

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* =========================
   ACTIVE NAV LINK
========================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(item => {
    item.classList.remove("active");
    const href = item.getAttribute("href");
    if (href === `#${current}`) {
      item.classList.add("active");
    }
  });
});

/* =========================
   SMOOTH SCROLL FOR ANCHOR LINKS
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

/* =========================
   PERFORMANCE: Lazy Loading Images
========================= */

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add("loaded");
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach(img => {
    imageObserver.observe(img);
  });
}

/* =========================
   FORM VALIDATION (Si hay formulario)
========================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    if (!name || !email || !message) {
      alert("Por favor completa todos los campos");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Por favor ingresa un email válido");
      return;
    }

    console.log("Formulario válido:", { name, email, message });
    // Aquí puedes enviar los datos a un servidor
    // alert("¡Mensaje enviado con éxito!");
    // contactForm.reset();
  });
}

/* =========================
   DOCUMENT READY
========================= */

document.addEventListener("DOMContentLoaded", () => {
  console.log("Portafolio cargado correctamente");

  // Trigger reveal animations on page load
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((element, index) => {
    setTimeout(() => {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.classList.add("show");
      }
    }, index * 50);
  });
});

