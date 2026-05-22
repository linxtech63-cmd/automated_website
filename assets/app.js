const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

document.querySelectorAll(".faq-item summary").forEach((summary) => {
  summary.addEventListener("click", () => {
    const current = summary.parentElement;
    document.querySelectorAll(".faq-item[open]").forEach((item) => {
      if (item !== current) item.removeAttribute("open");
    });
  });
});

const track = document.querySelector(".testimonial-track");
const prev = document.querySelector("[data-slider-prev]");
const next = document.querySelector("[data-slider-next]");

if (track && prev && next) {
  const move = (direction) => {
    const card = track.querySelector(".testimonial-card");
    if (!card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 18), behavior: "smooth" });
  };
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
}

const formEndpoint = "https://formsubmit.co/ajax/trucking@dispatchsuperior.com";

document.querySelectorAll(".js-lead-form").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = form.querySelector("button[type='submit']");
    const status = form.querySelector(".form-status");
    const originalText = button ? button.textContent : "";
    const payload = Object.fromEntries(new FormData(form).entries());

    payload._subject = payload._subject || `New ${form.dataset.formName || "Superior Dispatch"} Lead`;
    payload._template = "table";
    payload._captcha = "false";

    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }
    if (status) {
      status.textContent = "Sending your details securely...";
      status.classList.remove("is-error");
    }

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Form submission failed");

      form.reset();
      if (status) status.textContent = "Thank you. Your details were sent to Superior Dispatch.";
    } catch (error) {
      if (status) {
        status.textContent = "Something went wrong. Please email trucking@dispatchsuperior.com directly.";
        status.classList.add("is-error");
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  });
});
