
// ==========================
// HELPER (PERFORMANCE)
// ==========================
const throttle = (func, limit) => {
  let lastFunc;
  let lastRan;
  return function () {
    const context = this;
    const args = arguments;
    if (!lastRan) {
      func.apply(context, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if ((Date.now() - lastRan) >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
};


// ==========================
// NAVBAR SCROLL EFFECT
// ==========================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", throttle(() => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(11,11,12,0.85)";
    navbar.style.backdropFilter = "blur(10px)";
    navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)";
  } else {
    navbar.style.background = "transparent";
    navbar.style.boxShadow = "none";
  }
}, 100));


// ==========================
// SMOOTH SCROLL (OFFSET FIX)
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const offset = 80; // navbar height
      const top = target.offsetTop - offset;

      window.scrollTo({
        top: top,
        behavior: "smooth"
      });
    }
  });
});


// ==========================
// FADE-IN (STAGGER EFFECT)
// ==========================
const elements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${index * 0.1}s`;
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

elements.forEach(el => observer.observe(el));


// ==========================
// PARALLAX EFFECT (HERO)
// ==========================
const hero = document.querySelector(".hero");

window.addEventListener("scroll", throttle(() => {
  let offset = window.scrollY;
  hero.style.backgroundPositionY = offset * 0.5 + "px";
}, 10));


// ==========================
// CARD INTERACTION (SMOOTH)
// ==========================
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 20;
    const rotateY = (x - centerX) / 20;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  });

});


// ==========================
// HERO TEXT REVEAL (LETTER)
// ==========================
const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {
  const text = heroTitle.innerText;
  heroTitle.innerHTML = "";

  text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.innerText = char;
    span.style.opacity = "0";
    span.style.display = "inline-block";
    span.style.transition = "0.05s ease";
    span.style.transitionDelay = `${i * 0.03}s`;
    heroTitle.appendChild(span);

    setTimeout(() => {
      span.style.opacity = "1";
      span.style.transform = "translateY(0)";
    }, 50);
  });
}


// ==========================
// SCROLL PROGRESS BAR
// ==========================
const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "3px";
progressBar.style.background = "#D4AF37";
progressBar.style.zIndex = "999";
progressBar.style.width = "0%";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + "%";
});
