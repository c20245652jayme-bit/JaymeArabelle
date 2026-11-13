
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

console.log("GSAP Version:", gsap.version);

// 1. TIMELINE
const tl = gsap.timeline({
  defaults: {
    duration: 0.8,
    ease: "back.out",
  },
});

// 2. HERO TITLE
tl.from("h1", {
  y: -60,
  opacity: 0,
  duration: 1,
});

// 3. STAGGER - NAVIGATION
tl.from(
  "nav a",
  {
    y: -60,
    opacity: 0,
    stagger: 0.1,
  },
  "-=0.5"
);

// 4. SECTION ENTRANCE
tl.from(
  "#hero",
  {
    y: 40,
    opacity: 0,
  },
  "-=0.3"
);

// 5. REPLAY TIMELINE
const replayBtn = document.querySelector("#replay");

if (replayBtn) {
  replayBtn.addEventListener("click", () => {
    tl.restart();
  });
}

// 6. PROJECTS SECTION - SCROLLTRIGGER
const projectsSection = document.querySelector("#projects");

if (projectsSection) {
  gsap.from(projectsSection, {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: projectsSection,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}

// 7. OTHER SECTIONS - SCROLL ANIMATION
gsap.utils.toArray("#about, #skills, #education, #experience, #contact").forEach(
  (section) => {
    gsap.from(section.querySelectorAll("h2, .glass-card"), {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  }
);

// Scroll progress
const progressBar = document.querySelector("#progressBar");

if (progressBar) {
  gsap.fromTo(
    progressBar,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: "none",
      transformOrigin: "left center",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
      },
    }
  );
}

const servicesSection = document.querySelector("#services");

if (servicesSection) {
  ScrollTrigger.create({
    trigger: servicesSection,
    start: "top top",
    end: "+=500",
    pin: true,
  });
}
