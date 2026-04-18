const header = document.querySelector(".header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const revealItems = document.querySelectorAll(".reveal");
const reservationForm = document.getElementById("reservation-form");
const feedback = document.getElementById("form-feedback");
const dateInput = document.getElementById("date");

// Mantem a navegação mais legível quando a página é rolada.
const updateHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeaderState();
window.addEventListener("scroll", updateHeaderState);

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
}

// Revela elementos com movimento sutil conforme entram na área visível.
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
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

if (reservationForm && feedback) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    const name = formData.get("name");
    const date = formData.get("date");
    const time = formData.get("time");
    const people =
      formData.get("people") ||
      formData.get("pessoas") ||
      formData.get("guests") ||
      "1";
    const message = `Olá, meu nome é ${name}. Gostaria de fazer uma reserva para o dia ${date} às ${time}, para ${people} pessoa(s).`;
    const whatsappUrl = `https://wa.me/5577999036794?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    feedback.textContent = "Redirecionando sua solicitação para o WhatsApp.";
    feedback.classList.add("success");
    reservationForm.reset();

    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.min = today;
    }
  });
}
