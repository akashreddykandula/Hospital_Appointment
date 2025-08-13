// Mobile Menu Toggle
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');
const overlay = document.getElementById('overlay');
const navbar = document.getElementById('navbar');

// Toggle menu
menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  overlay.classList.toggle('active');
});

// Close menu when clicking a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
  });
});

// Close menu when clicking overlay
overlay.addEventListener('click', () => {
  navLinks.classList.remove('active');
  overlay.classList.remove('active');
});

// Change navbar background on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});





// Scroll Animation
function revealOnScroll() {
    const elements = document.querySelectorAll('.animate-text, .animate-image');
    const windowHeight = window.innerHeight;

    elements.forEach(el => {
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            el.classList.add('show');
        }
    });
}

// Initial animation on load
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.animate-text, .animate-image').forEach(el => {
            el.classList.add('show');
        });
    }, 300);
});

// Trigger scroll animations
window.addEventListener('scroll', revealOnScroll);


document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".hero-img img").style.animationDelay = "0.6s";
});



document.addEventListener("scroll", () => {
    const aboutImg = document.querySelector(".about-img");
    const aboutText = document.querySelector(".about-text");

    const triggerPoint = window.innerHeight * 0.8;

    if (aboutImg.getBoundingClientRect().top < triggerPoint) {
        aboutImg.classList.add("show");
        aboutText.classList.add("show");
    }
});

 AOS.init({ duration: 1000, once: true });




 // services.js
document.addEventListener("scroll", () => {
  document.querySelectorAll(".service-card").forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      card.classList.add("show");
    }
  });
});





document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  let cards = Array.from(track.children);
  const dotsContainer = document.querySelector(".carousel-dots");

  // Clone first and last cards for infinite loop
  const firstClone = cards[0].cloneNode(true);
  const lastClone = cards[cards.length - 1].cloneNode(true);
  firstClone.classList.add("clone");
  lastClone.classList.add("clone");

  track.appendChild(firstClone);
  track.insertBefore(lastClone, cards[0]);

  cards = Array.from(track.children);
  let currentIndex = 1;
  const cardWidth = cards[0].getBoundingClientRect().width + 20;
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

  // Create dots for each real slide
  const totalSlides = cards.length - 2;
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("button");
    if (i === 0) dot.classList.add("active");
    dotsContainer.appendChild(dot);
  }
  const dots = Array.from(dotsContainer.children);

  function moveToSlide(index) {
    track.style.transition = "transform 0.6s ease";
    track.style.transform = `translateX(-${index * cardWidth}px)`;
    currentIndex = index;
  }

  function updateDots() {
    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex - 1]?.classList.add("active");
  }

  track.addEventListener("transitionend", () => {
    if (cards[currentIndex].classList.contains("clone")) {
      track.style.transition = "none";
      if (currentIndex === 0) {
        currentIndex = cards.length - 2;
      } else if (currentIndex === cards.length - 1) {
        currentIndex = 1;
      }
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
    updateDots();
  });

  // Dots click
  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      moveToSlide(idx + 1);
    });
  });

  // Auto-slide
  setInterval(() => {
    moveToSlide(currentIndex + 1);
  }, 4000);

  // Swipe for mobile
  let startX = 0;
  track.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) {
      moveToSlide(currentIndex + 1);
    } else if (endX - startX > 50) {
      moveToSlide(currentIndex - 1);
    }
  });
});


document.getElementById("appointmentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    name: this.name.value.trim(),
    email: this.email.value.trim(),
    phone: this.phone.value.trim(),
    address: this.address.value.trim(),
    department: this.department.value,
    doctor: this.doctor.value,
    date: this.date.value,
    time: this.time.value,
    message: this.message.value.trim(),
  };

  if (!/^\d{10}$/.test(formData.phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  console.log("Form submitted:", formData);

  // Backend connection placeholder
  /*
  fetch("/api/appointments", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(formData)
  })
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
  */

  alert("Appointment submitted successfully!");
  this.reset();
});


// Simple fade-in animation for footer elements
document.addEventListener("DOMContentLoaded", () => {
  const footerColumns = document.querySelectorAll(".footer-column");
  footerColumns.forEach((col, index) => {
    col.style.opacity = 0;
    setTimeout(() => {
      col.style.transition = "opacity 0.6s ease";
      col.style.opacity = 1;
    }, index * 200);
  });
});



function scrollToSection(id) {
  const target = document.getElementById(id);
  const targetPosition = target.getBoundingClientRect().top + window.scrollY;
  let start = null;
  
  function animationStep(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    const ease = progress / 800; // 800ms duration
    const easeInOut = ease < 0.5
      ? 2 * ease * ease
      : -1 + (4 - 2 * ease) * ease;
    
    window.scrollTo(0, window.scrollY + (targetPosition - window.scrollY) * easeInOut);
    if (progress < 800) requestAnimationFrame(animationStep);
  }
  
  requestAnimationFrame(animationStep);
}

document.querySelector(".scroll-btn").addEventListener("click", () => {
  scrollToSection("appointment");
});
