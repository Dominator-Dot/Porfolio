document.addEventListener("DOMContentLoaded", () => {
  // ========== 1. SKILLS DASHBOARD TAB SYSTEM ==========
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetTab = button.getAttribute("data-tab");

      // Remove active state from all
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // Add active state to clicked tab
      button.classList.add("active");
      const targetContent = document.getElementById(targetTab);
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });

  // ========== 2. DYNAMIC NAVIGATION HIGHLIGHTING ==========
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      // Update when section is in viewport
      if (window.scrollY >= sectionTop - 200) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // Update nav links
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });

  // ========== 3. SMOOTH SCROLL ENHANCEMENT ==========
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // ========== 4. PROGRESS BAR ANIMATION ON SCROLL ==========
  const progressBars = document.querySelectorAll(".progress");

  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressElement = entry.target;
        const width = progressElement.style.width;
        progressElement.style.width = "0%";

        setTimeout(() => {
          progressElement.style.transition = "width 1s ease";
          progressElement.style.width = width;
        }, 10);

        observer.unobserve(progressElement);
      }
    });
  }, observerOptions);

  progressBars.forEach((bar) => observer.observe(bar));

  // ========== 5. HEADER SCROLL EFFECT ==========
  const header = document.querySelector(".hud-header");
  let lastScrollTop = 0;

  window.addEventListener("scroll", () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
      header.style.boxShadow = "0 4px 30px rgba(0, 242, 254, 0.15)";
    } else {
      header.style.boxShadow = "0 2px 20px rgba(0, 242, 254, 0.1)";
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });

  // ========== 6. FADE-IN ANIMATION ON SCROLL ==========
  const cards = document.querySelectorAll(
    ".project-card, .achievement-card, .skill-card",
  );

  const cardObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          cardObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    cardObserver.observe(card);
  });

  // ========== 7. FORM VALIDATION FOR CONTACT ==========
  const contactLinks = document.querySelectorAll('a[href^="mailto:"]');
  contactLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const email = this.getAttribute("href").replace("mailto:", "");
      if (!email.includes("@")) {
        e.preventDefault();
        alert("Please update your email address in the portfolio");
      }
    });
  });

  // ========== 8. KEYBOARD NAVIGATION ==========
  document.addEventListener("keydown", (e) => {
    // Quick navigation with keyboard
    if (e.code === "KeyN") {
      document.querySelector("#hero").scrollIntoView({ behavior: "smooth" });
    }
    if (e.code === "KeyS") {
      document.querySelector("#skills").scrollIntoView({ behavior: "smooth" });
    }
    if (e.code === "KeyP") {
      document
        .querySelector("#projects")
        .scrollIntoView({ behavior: "smooth" });
    }
    if (e.code === "KeyE") {
      document.querySelector("#education").scrollIntoView({ behavior: "smooth" });
    }
    if (e.code === "KeyC") {
      document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    }
  });

  // ========== 9. ACTIVE LINK INITIALIZATION ==========
  // Trigger scroll event on load to highlight the correct nav link
  window.dispatchEvent(new Event("scroll"));
});

// ========== 10. PERFORMANCE OPTIMIZATION ==========
// Defer non-critical animations
if ("requestIdleCallback" in window) {
  requestIdleCallback(() => {
    // Add any heavy operations here
    console.log("Portfolio loaded successfully");
  });
} else {
  setTimeout(() => {
    console.log("Portfolio loaded successfully");
  }, 1);
}
