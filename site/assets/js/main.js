const root = document.documentElement;

document.querySelector(".theme-toggle").addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
});

function whenVisible(selector, { amount, once = false }) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle("is-visible", isIntersecting);
        if (isIntersecting && once) observer.unobserve(target);
      }
    },
    { threshold: amount }
  );

  for (const element of document.querySelectorAll(selector)) {
    observer.observe(element);
  }
}

const booking = document.querySelector(".booking");

function loadBooking() {
  if (booking.querySelector("iframe")) return;
  const frame = document.createElement("iframe");
  frame.title = "Book a time with Andrew";
  frame.src = booking.dataset.src;
  frame.addEventListener("load", () => frame.classList.add("is-loaded"), { once: true });
  booking.querySelector(".booking-body").append(frame);
}

const bookingLink = document.querySelector(".booking-open");
bookingLink.addEventListener("pointerenter", loadBooking, { once: true });
bookingLink.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  loadBooking();
  booking.showModal();
});

booking.querySelector(".booking-close").addEventListener("click", () => booking.close());
booking.addEventListener("click", (event) => {
  if (event.target === booking) booking.close();
});

whenVisible(".pop", { amount: 0.5, once: true });
whenVisible("main .tilt", { amount: 0.5 });
whenVisible(".ticker .tilt", { amount: 0 });
