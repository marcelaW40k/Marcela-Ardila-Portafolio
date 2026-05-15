/* MOBILE MENU */

const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.getElementById("navLinks");

if(menuToggle){

  menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

  });

}

/* CLOSE MENU */

document
.querySelectorAll(".nav-links a")
.forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

  });

});

/* REVEAL ANIMATION */

const observer = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if(entry.isIntersecting){

        entry.target.classList.add("show");

      }

    });

  },

  {
    threshold:0.15
  }

);

document
.querySelectorAll(".reveal")
.forEach(element => {

  observer.observe(element);

});

/* FOOTER YEAR */

const footerText =
  document.querySelector(".footer p");

if(footerText){

  footerText.textContent =
  `© ${new Date().getFullYear()} Marcela Patiño. Todos los derechos reservados.`;

}

/* SCROLL TOP BUTTON */

const scrollTopBtn =
  document.getElementById("scrollTopBtn");

/* SHOW BUTTON */

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    scrollTopBtn.classList.add("show");

  }else{

    scrollTopBtn.classList.remove("show");

  }

});

/* GO TOP */

scrollTopBtn.addEventListener("click", () => {

  window.scrollTo({

    top:0,

    behavior:"smooth"

  });

});