const revealItems = document.querySelectorAll(".reveal");
const metricNumbers = document.querySelectorAll(".metric-number");
const filterChips = document.querySelectorAll(".filter-chip");
const projectCards = document.querySelectorAll(".project-card");
const previewToggle = document.getElementById("previewToggle");
const tiltCard = document.getElementById("tiltCard");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelectorAll(".nav a");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealItems.forEach((item) => revealObserver.observe(item));

const formatMetric = (value) => {
  if (Number.isInteger(value)) {
    return `${value}${value === 94 ? "%" : "+"}`;
  }
  return `${value.toFixed(1)}x`;
};

const runCounter = (element) => {
  const target = Number(element.dataset.target);
  const duration = 1400;
  const start = performance.now();

  const animate = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const value = Number.isInteger(target)
      ? Math.floor(target * progress)
      : target * progress;

    element.textContent = formatMetric(value);

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      element.textContent = formatMetric(target);
    }
  };

  requestAnimationFrame(animate);
};

const metricsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = "true";
      runCounter(entry.target);
    }
  });
}, { threshold: 0.6 });

metricNumbers.forEach((metric) => metricsObserver.observe(metric));

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;

    filterChips.forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

previewToggle.addEventListener("click", () => {
  document.body.classList.toggle("demo-alt");
});

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

tiltCard.addEventListener("mousemove", (event) => {
  const rect = tiltCard.getBoundingClientRect();
  const offsetX = event.clientX - rect.left;
  const offsetY = event.clientY - rect.top;
  const rotateY = ((offsetX / rect.width) - 0.5) * 16;
  const rotateX = ((offsetY / rect.height) - 0.5) * -16;

  tiltCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

tiltCard.addEventListener("mouseleave", () => {
  tiltCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
});
