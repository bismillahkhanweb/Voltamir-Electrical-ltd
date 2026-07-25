//  <!-- ═══════════ JAVASCRIPTS ═══════════ -->

lucide.createIcons();

// ---- Mobile Menu ----
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
let menuOpen = false;

mobileMenuBtn.addEventListener("click", () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle("hidden", !menuOpen);
  const icon = mobileMenuBtn.querySelector("[data-lucide]");
  icon.setAttribute("data-lucide", menuOpen ? "x" : "menu");
  lucide.createIcons();
});

document.querySelectorAll(".mob-link").forEach((l) =>
  l.addEventListener("click", () => {
    menuOpen = false;
    mobileMenu.classList.add("hidden");
    const icon = mobileMenuBtn.querySelector("[data-lucide]");
    icon.setAttribute("data-lucide", "menu");
    lucide.createIcons();
  }),
);

// ---- Mobile Sticky CTA ----
const mobileCta = document.getElementById("mobile-cta");
function handleScroll() {
  mobileCta.style.transform =
    window.scrollY > 500 ? "translateY(0)" : "translateY(100%)";
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// ---- Header shadow ----
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("shadow-sm", window.scrollY > 10);
    navbar.classList.toggle("shadow-coal-200/50", window.scrollY > 10);
  },
  { passive: true },
);

// ---- Scroll Reveal ----
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// ---- Smooth Scroll ----
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 48;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: "smooth",
      });
    }
  });
});

// ---- Lightbox ----
const galleryImages = [
  "images/commercial-electrical-contractor-manchester.jpg",
  "images/circuit-breaker-panel-installation-manchester.jpg",
  "images/electrical-safety-certificate-landlords-manchester.jpg",
  "images/emergency-electrician-manchester-voltamir.jpg",
  "images/ev-charger-installation-voltamir-electrical.jpg",
  "images/electrical-fault-finding-manchester-uk.jpg",
  "images/domestic-rewiring-led-lights-manchester.jpg",
  "images/manchester-fuse-box-upgrade-voltamir-electrical.jpg",
];
let currentImg = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCounter = document.getElementById("lightbox-counter");

function openLightbox(index) {
  currentImg = index;
  updateLightbox();
  lightbox.style.opacity = "1";
  lightbox.style.pointerEvents = "auto";
  document.body.style.overflow = "hidden";
}

function closeLightbox(e, force) {
  if (force || e.target === lightbox) {
    lightbox.style.opacity = "0";
    lightbox.style.pointerEvents = "none";
    document.body.style.overflow = "";
  }
}

function updateLightbox() {
  lightboxImg.src = galleryImages[currentImg];
  lightboxImg.style.opacity = "0";
  lightboxImg.style.transform = "scale(0.95)";
  requestAnimationFrame(() => {
    lightboxImg.style.opacity = "1";
    lightboxImg.style.transform = "scale(1)";
  });
  lightboxCounter.textContent = `${currentImg + 1} / ${galleryImages.length}`;
}

function prevImage(e) {
  e.stopPropagation();
  currentImg = (currentImg - 1 + galleryImages.length) % galleryImages.length;
  updateLightbox();
}

function nextImage(e) {
  e.stopPropagation();
  currentImg = (currentImg + 1) % galleryImages.length;
  updateLightbox();
}

document.addEventListener("keydown", (e) => {
  if (lightbox.style.pointerEvents === "auto") {
    if (e.key === "Escape") closeLightbox(e, true);
    if (e.key === "ArrowLeft") {
      currentImg =
        (currentImg - 1 + galleryImages.length) % galleryImages.length;
      updateLightbox();
    }
    if (e.key === "ArrowRight") {
      currentImg = (currentImg + 1) % galleryImages.length;
      updateLightbox();
    }
  }
});

// ---- Toast ----
function showToast(msg, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `anim-slide-down ${type === "success" ? "bg-green-600" : "bg-red-600"} text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium max-w-xs`;
  const iconName = type === "success" ? "check-circle-2" : "alert-circle";
  toast.innerHTML = `<i data-lucide="${iconName}" class="w-5 h-5 flex-shrink-0"></i><span>${msg}</span>`;
  container.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.style.transition = "opacity 0.3s, transform 0.3s";
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ---- Contact Form ----
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !message) {
    showToast("Please fill in all fields.", "error");
    return;
  }

  const btn = document.getElementById("submit-btn");
  btn.innerHTML =
    '<svg class="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25"/><path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" class="opacity-75"/></svg> Sending...';
  btn.disabled = true;

  setTimeout(() => {
    contactForm.classList.add("hidden");
    formSuccess.classList.remove("hidden");
    formSuccess.style.animation =
      "fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards";
    showToast("Quote request sent!", "success");
    lucide.createIcons();
  }, 1500);
});

////////////////////////////
const mobileServicesBtn = document.getElementById("mobile-services-btn");
const mobileServicesDropdown = document.getElementById(
  "mobile-services-dropdown",
);
const mobileServicesArrow = document.getElementById("mobile-services-arrow");

mobileServicesBtn.addEventListener("click", () => {
  mobileServicesDropdown.classList.toggle("hidden");
  mobileServicesArrow.classList.toggle("rotate-180");
});

// Optional: Closes the sub-menu when any inner link is clicked
document
  .querySelectorAll("#mobile-services-dropdown .mob-link")
  .forEach((link) => {
    link.addEventListener("click", () => {
      mobileServicesDropdown.classList.add("hidden");
      mobileServicesArrow.classList.remove("rotate-180");
    });
  });
const backToTopBtn = document.getElementById("back-to-top-btn");

window.addEventListener("scroll", () => {
  // Shows the button once scrolled down 400px
  if (window.scrollY > 400) {
    backToTopBtn.classList.remove("scale-0", "translate-y-10", "opacity-0");
    backToTopBtn.classList.add("scale-100", "translate-y-0", "opacity-100");
  } else {
    backToTopBtn.classList.add("scale-0", "translate-y-10", "opacity-0");
    backToTopBtn.classList.remove("scale-100", "translate-y-0", "opacity-100");
  }
});

// Smooth scroll back up on click execution
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
