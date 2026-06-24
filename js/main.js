/* ============================================================
   ASHISH — UI/UX DESIGNER PORTFOLIO
   script.js
   ============================================================ */


/* ------------------------------------------------------------
   SCROLL REVEAL — fade-up animation on scroll
   ------------------------------------------------------------ */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

// Observe every element with the .fade-up class
document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

// Trigger the hero section immediately on load (no need to scroll for it)
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .fade-up').forEach((el) => {
    setTimeout(() => el.classList.add('visible'), 100);
  });
});


/* ------------------------------------------------------------
   ACTIVE NAV LINK — highlight the link for the current section
   ------------------------------------------------------------ */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ------------------------------------------------------------
   NAV SCROLL SHADOW — add a subtle border-bottom on scroll
   ------------------------------------------------------------ */

const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.style.borderBottomColor = 'rgba(200, 169, 110, 0.15)';
  } else {
    nav.style.borderBottomColor = 'var(--border)';
  }
});


/* ------------------------------------------------------------
   CONTACT FORM — basic client-side validation + feedback
   ------------------------------------------------------------ */
emailjs.init({
  publicKey: "ZSUh40dz1mxThLgoD"
});


const contactForm = document.getElementById("contact-form");
const submitBtn = document.querySelector(".btn-submit");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

emailjs.sendForm(
  "service_5ie4ymc",
  "template_e9phnhg",
  this
)
.then(() => {
  submitBtn.textContent = "Message Sent ✓";
  submitBtn.style.background = "#28a745";
  submitBtn.disabled = true;

  contactForm.reset();

  setTimeout(() => {
    submitBtn.textContent = "Get In Touch";
    submitBtn.style.background = "";
    submitBtn.disabled = false;
  }, 3000);
})
.catch((error) => {
  console.error("EmailJS Error:", error);
  alert("Failed to send message.");
});

  });
}
