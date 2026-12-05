
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initAnimations = () => {
  const serviceHoverCleanups = [];
  const magneticListeners = [];
  let refreshFrame;

  // Store all GSAP animations for safe cleanup
  const ctx = gsap.context(() => {

    /* =========================================
       NAVBAR
    ========================================= */

    if (document.querySelector(".navbar")) {
      gsap.from(".navbar", {
        y: -35,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });
    }


    /* =========================================
       HERO
    ========================================= */

    const heroTimeline = gsap.timeline({
      defaults: {
        ease: "power4.out",
      },
    });

    if (document.querySelector(".hero-eyebrow")) {
      heroTimeline.from(".hero-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.6,
      });
    }

    if (document.querySelector(".hero-title .hero-word")) {
      heroTimeline.from(
        ".hero-title .hero-word",
        {
          y: 70,
          opacity: 0,
          stagger: 0.08,
          duration: 0.75,
        },
        "-=0.2"
      );
    }

    if (document.querySelector(".hero-description")) {
      heroTimeline.from(
        ".hero-description",
        {
          y: 25,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.35"
      );
    }

    if (document.querySelector(".hero-cta")) {
      heroTimeline.from(
        ".hero-cta",
        {
          y: 25,
          opacity: 0,
          duration: 0.55,
        },
        "-=0.25"
      );
    }

    if (document.querySelector(".hero-trust span")) {
      heroTimeline.from(
        ".hero-trust span",
        {
          y: 15,
          opacity: 0,
          stagger: 0.08,
          duration: 0.45,
        },
        "-=0.2"
      );
    }

    if (document.querySelector(".hero-visual")) {
      heroTimeline.from(
        ".hero-visual",
        {
          x: 55,
          opacity: 0,
          duration: 0.9,
        },
        "-=0.65"
      );
    }


    /* =========================================
       HERO IMAGE PARALLAX
    ========================================= */

    if (document.querySelector(".hero-image")) {
      gsap.to(".hero-image", {
        yPercent: -5,
        scale: 1.04,
        ease: "none",

        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }


    /* =========================================
       IMAGE REVEALS
    ========================================= */

    gsap.utils.toArray(".gsap-image").forEach((image) => {
      gsap.fromTo(
        image,
        {
          scale: 1.12,
          clipPath: "inset(8% 8% 8% 8%)",
        },
        {
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: image,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });


    /* =========================================
       SECTION LABELS
    ========================================= */

    gsap.utils.toArray(".section-label").forEach((label) => {
      gsap.from(label, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",

        scrollTrigger: {
          trigger: label,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });


    /* =========================================
       SECTION TITLES
    ========================================= */

    gsap.utils.toArray(".section-title").forEach((title) => {
      gsap.from(title, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",

        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });


    /* =========================================
       ABOUT SECTION
       WorkMate - Full Image Background
    ========================================= */

    const aboutSection = document.querySelector(".about-section");

    if (aboutSection) {

      const background = aboutSection.querySelector(
        ".about-background-image-holder"
      );

      const overlay = aboutSection.querySelector(
        ".about-background-overlay"
      );

      const eyebrow = aboutSection.querySelector(
        ".about-eyebrow"
      );

      const heading = aboutSection.querySelector(
        ".about-heading"
      );

      const description = aboutSection.querySelector(
        ".about-description"
      );

      const highlights = aboutSection.querySelectorAll(
        ".about-highlight"
      );

      const button = aboutSection.querySelector(
        ".about-button"
      );

      const imageInfo = aboutSection.querySelector(
        ".about-image-info"
      );

      const bottomNote = aboutSection.querySelector(
        ".about-bottom-note"
      );


      /* 1. BACKGROUND IMAGE PARALLAX */

      if (background) {
        gsap.fromTo(
          background,
          {
            scale: 1.08,
            yPercent: -5,
          },
          {
            scale: 1.18,
            yPercent: 5,
            ease: "none",

            scrollTrigger: {
              trigger: aboutSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }


      /* 2. OVERLAY REVEAL */

      if (overlay) {
        gsap.fromTo(
          overlay,
          {
            opacity: 0.75,
          },
          {
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",

            scrollTrigger: {
              trigger: aboutSection,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }


      /* 3. ABOUT CONTENT TIMELINE */

      const aboutTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: aboutSection,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },

        defaults: {
          ease: "power3.out",
        },
      });


      // Eyebrow - slides from left

      if (eyebrow) {
        aboutTimeline.from(
          eyebrow,
          {
            x: -30,
            opacity: 0,
            duration: 0.7,
          }
        );
      }


      // Main heading - smooth reveal

      if (heading) {
        aboutTimeline.from(
          heading,
          {
            y: 45,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.3"
        );
      }


      // Description - fade and slide

      if (description) {
        aboutTimeline.from(
          description,
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        );
      }


      // Highlights - staggered reveal

      if (highlights.length > 0) {
        aboutTimeline.from(
          highlights,
          {
            x: -25,
            opacity: 0,
            duration: 0.6,
            stagger: 0.14,
          },
          "-=0.25"
        );
      }


      // More About Us button

      if (button) {
        aboutTimeline.from(
          button,
          {
            y: 25,
            opacity: 0,
            scale: 0.95,
            duration: 0.65,
            ease: "back.out(1.4)",
          },
          "-=0.15"
        );
      }


      // Since 2016 / Gurgaon, Haryana badge

      if (imageInfo) {
        aboutTimeline.from(
          imageInfo,
          {
            x: 30,
            y: 10,
            opacity: 0,
            scale: 0.94,
            duration: 0.8,
            ease: "power3.out",
          },
          0.25
        );
      }


      // Bottom footer text

      if (bottomNote) {
        aboutTimeline.from(
          bottomNote.children,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.15,
          },
          0.45
        );
      }
    }


    /* =========================================
       OLD ABOUT STATS (IF PRESENT)
    ========================================= */

    const aboutStats = document.querySelector(".about-stats");

    if (aboutStats) {
      gsap.from(".stat-item", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",

        scrollTrigger: {
          trigger: aboutStats,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }


/* =========================================
   SERVICES ANIMATIONS
========================================= */

const serviceCards = gsap.utils.toArray(".service-card");

if (serviceCards.length) {

  // Animate cards when the section enters the viewport
  gsap.fromTo(
    serviceCards,
    {
      y: 60,
      opacity: 0,
      scale: 0.96,
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      stagger: 0.12,
      duration: 0.8,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".services-list",
        start: "top 82%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Animate images inside service cards
  serviceCards.forEach((card) => {

    const image = card.querySelector("img");
    const title = card.querySelector("h3");

    if (image) {
      gsap.fromTo(
        image,
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Small title reveal
    if (title) {
      gsap.fromTo(
        title,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Ultra-smooth premium hover animation

const handleMouseEnter = () => {
  gsap.to(card, {
    y: -8,
    scale: 1.012,
    duration: 0.9,
    ease: "power4.out",
    overwrite: "auto",
  });

  if (image) {
    gsap.to(image, {
      scale: 1.06,
      duration: 1.3,
      ease: "power3.out",
      overwrite: "auto",
    });
  }
};

const handleMouseLeave = () => {
  gsap.to(card, {
    y: 0,
    scale: 1,
    duration: 1.1,
    ease: "power4.out",
    overwrite: "auto",
  });

  if (image) {
    gsap.to(image, {
      scale: 1,
      duration: 1.4,
      ease: "power3.out",
      overwrite: "auto",
    });
  }
};

card.addEventListener("mouseenter", handleMouseEnter);
card.addEventListener("mouseleave", handleMouseLeave);

serviceHoverCleanups.push(() => {
  card.removeEventListener("mouseenter", handleMouseEnter);
  card.removeEventListener("mouseleave", handleMouseLeave);
});

    // Remove listeners during cleanup
    serviceHoverCleanups.push(() => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    });

  });
}



/* =========================================
   PRODUCTS SECTION ANIMATIONS
========================================= */

// Products heading animation
const productHeading = document.querySelector(
  ".products-section .section-heading"
);

if (productHeading) {

  const eyebrow = productHeading.querySelector(".section-label");
  const heading = productHeading.querySelector(".section-title");
  const intro = productHeading.querySelector(".products-intro");

  const headingTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: productHeading,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });

  if (eyebrow) {
    headingTimeline.fromTo(
      eyebrow,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      }
    );
  }

  if (heading) {
    headingTimeline.fromTo(
      heading,
      { y: 45, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
      },
      "-=0.35"
    );
  }

  if (intro) {
    headingTimeline.fromTo(
      intro,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );
  }
}


// Product cards animation
const productCards = gsap.utils.toArray(".product-card");

// Store hover event cleanup functions
const productHoverCleanups = [];

productCards.forEach((card) => {

  const image = card.querySelector(".product-image img");
  const number = card.querySelector(".product-number");
  const title = card.querySelector("h3");
  const description = card.querySelector(".product-description");
  const features = card.querySelectorAll(".product-features li");
  const links = card.querySelector(".product-links");

  const cardTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });

  // Card entrance
  cardTimeline.fromTo(
    card,
    {
      y: 65,
      opacity: 0,
      scale: 0.97,
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: "power4.out",
    }
  );

  // Image zoom reveal
  if (image) {
    cardTimeline.fromTo(
      image,
      { scale: 1.18 },
      {
        scale: 1,
        duration: 1.4,
        ease: "power3.out",
      },
      "-=0.75"
    );
  }

  // Product number
  if (number) {
    cardTimeline.fromTo(
      number,
      { y: -15, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      },
      "-=0.9"
    );
  }

  // Title and description
  const content = [title, description].filter(Boolean);

  if (content.length) {
    cardTimeline.fromTo(
      content,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      },
      "-=0.65"
    );
  }

  // Features reveal
  if (features.length) {
    cardTimeline.fromTo(
      features,
      { x: -15, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.4"
    );
  }

  // Links reveal
  if (links) {
    cardTimeline.fromTo(
      links,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
      },
      "-=0.25"
    );
  }


  // Smooth premium hover
  const handleProductEnter = () => {

    gsap.to(card, {
      y: -9,
      duration: 0.9,
      ease: "power4.out",
      overwrite: "auto",
    });

    if (image) {
      gsap.to(image, {
        scale: 1.07,
        duration: 1.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const handleProductLeave = () => {

    gsap.to(card, {
      y: 0,
      duration: 1.1,
      ease: "power4.out",
      overwrite: "auto",
    });

    if (image) {
      gsap.to(image, {
        scale: 1,
        duration: 1.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  card.addEventListener("mouseenter", handleProductEnter);
  card.addEventListener("mouseleave", handleProductLeave);

  productHoverCleanups.push(() => {
    card.removeEventListener("mouseenter", handleProductEnter);
    card.removeEventListener("mouseleave", handleProductLeave);
  });

});



    /* =========================================
       WHY WORKMATE
    ========================================= */

    if (document.querySelector(".why-item")) {
      gsap.from(".why-item", {
        x: -30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".why-grid",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }


    
/* INDUSTRIES SECTION ANIMATIONS */

// Animate section heading
const industriesHeader = document.querySelector(".industries-header");

if (industriesHeader) {
  const label = industriesHeader.querySelector(".section-label");
  const heading = industriesHeader.querySelector(".section-title");
  const headingSpan = heading?.querySelector("span");

  const headingTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: industriesHeader,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });

  if (label) {
    headingTimeline.fromTo(
      label,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      }
    );
  }

  if (heading) {
    headingTimeline.fromTo(
      heading,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
      },
      "-=0.35"
    );
  }

  if (headingSpan) {
    headingTimeline.fromTo(
      headingSpan,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );
  }
}


// Animate industry cards
const industryCards = gsap.utils.toArray(".industry-card");

industryCards.forEach((card, index) => {
  const image = card.querySelector(".industry-image img");
  const content = card.querySelector(".industry-content");
  const title = content?.querySelector("h3");
  const description = content?.querySelector("p");
  const number = card.querySelector(".industry-number");

  const cardTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: "top 88%",
      toggleActions: "play none none reverse",
    },
  });

  cardTimeline.fromTo(
    card,
    {
      y: 55,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
    }
  );

  if (image) {
    cardTimeline.fromTo(
      image,
      { scale: 1.15 },
      {
        scale: 1,
        duration: 1.3,
        ease: "power3.out",
      },
      "-=0.7"
    );
  }

  if (number) {
    cardTimeline.fromTo(
      number,
      { y: -12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
      },
      "-=0.8"
    );
  }

  const textElements = [title, description].filter(Boolean);

  if (textElements.length) {
    cardTimeline.fromTo(
      textElements,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
      },
      "-=0.6"
    );
  }
});


// Smooth hover animations
const industryHoverCleanups = [];

industryCards.forEach((card) => {
  const image = card.querySelector(".industry-image img");

  const handleIndustryEnter = () => {
    gsap.to(card, {
      y: -8,
      duration: 0.8,
      ease: "power4.out",
      overwrite: "auto",
    });

    if (image) {
      gsap.to(image, {
        scale: 1.07,
        duration: 1.2,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const handleIndustryLeave = () => {
    gsap.to(card, {
      y: 0,
      duration: 1,
      ease: "power4.out",
      overwrite: "auto",
    });

    if (image) {
      gsap.to(image, {
        scale: 1,
        duration: 1.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  card.addEventListener("mouseenter", handleIndustryEnter);
  card.addEventListener("mouseleave", handleIndustryLeave);

  industryHoverCleanups.push(() => {
    card.removeEventListener("mouseenter", handleIndustryEnter);
    card.removeEventListener("mouseleave", handleIndustryLeave);
  });
});





/* =========================================
   PROCESS SECTION - FASTER SMOOTH ANIMATION
========================================= */

const processSection = document.querySelector(".process-section");

if (processSection) {
  const processHeader = processSection.querySelector(".process-header");
  const processPhoto = processSection.querySelector(".process-photo");
  const processImage = processSection.querySelector(".process-photo img");
  const processSteps = processSection.querySelectorAll(".process-step");
  const processLineFill = processSection.querySelector(".process-line-fill");

  const processTimeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
    scrollTrigger: {
      trigger: processSection,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });

  // 1. Heading reveal
  if (processHeader) {
    processTimeline.fromTo(
      processHeader.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
      }
    );
  }

  // 2. Image reveal
  if (processPhoto) {
    processTimeline.fromTo(
      processPhoto,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out",
      },
      "-=0.3"
    );
  }

  // 3. Gentle image zoom
  if (processImage) {
    processTimeline.fromTo(
      processImage,
      { scale: 1.08 },
      {
        scale: 1,
        duration: 1.3,
        ease: "power2.out",
      },
      "<"
    );
  }

  // 4. Steps reveal
  if (processSteps.length) {
    processTimeline.fromTo(
      processSteps,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.3"
    );
  }

  // 5. Timeline fill
  if (processLineFill) {
    processTimeline.fromTo(
      processLineFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1.8,
        ease: "power1.inOut",
      },
      "<"
    );
  }
}


/* =========================================
   TECHNOLOGIES SECTION - GSAP ANIMATION
========================================= */

const techCards = document.querySelectorAll(".technology-card");

if (techCards.length) {
  gsap.from(techCards, {
    scale: 0.94,
    y: 25,
    opacity: 0,
    stagger: 0.12,
    duration: 0.9,
    ease: "power3.out",

    scrollTrigger: {
      trigger: ".technologies-grid",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}



    /* =========================================
       EXPERTISE SECTION
    ========================================= */

    const expertiseSection = document.querySelector(
      ".expertise-section"
    );

    if (expertiseSection) {
      const expertiseTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: expertiseSection,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },

        defaults: {
          ease: "power3.out",
        },
      });

      const expertiseEyebrow = expertiseSection.querySelector(
        ".expertise-eyebrow"
      );

      const expertiseHeading = expertiseSection.querySelector(
        ".expertise-header h2"
      );

      const expertiseDescription = expertiseSection.querySelector(
        ".expertise-header p"
      );

      const expertiseSideText = expertiseSection.querySelector(
        ".expertise-side-text"
      );

      const expertiseCards = expertiseSection.querySelectorAll(
        ".expertise-card"
      );

      const expertiseFooter = expertiseSection.querySelectorAll(
        ".expertise-footer, .expertise-bottom"
      );


      if (expertiseEyebrow) {
        expertiseTimeline.from(expertiseEyebrow, {
          y: 20,
          opacity: 0,
          duration: 0.5,
        });
      }

      if (expertiseHeading) {
        expertiseTimeline.from(
          expertiseHeading,
          {
            y: 40,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.2"
        );
      }

      if (expertiseDescription) {
        expertiseTimeline.from(
          expertiseDescription,
          {
            y: 25,
            opacity: 0,
            duration: 0.55,
          },
          "-=0.3"
        );
      }

      if (expertiseSideText) {
        expertiseTimeline.from(
          expertiseSideText,
          {
            x: 30,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3"
        );
      }

      if (expertiseCards.length > 0) {
        expertiseTimeline.from(
          expertiseCards,
          {
            y: 45,
            opacity: 0,
            scale: 0.94,
            stagger: 0.08,
            duration: 0.65,
            ease: "back.out(1.2)",
          },
          "-=0.2"
        );
      }

      if (expertiseFooter.length > 0) {
        expertiseTimeline.from(
          expertiseFooter,
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.15"
        );
      }
    }


    
/* =========================================
   CONTACT - SMOOTH TRANSITIONS
========================================= */

// Contact heading - subtle fade and upward movement
if (document.querySelector(".contact-heading")) {
  gsap.from(".contact-heading", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",

    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
}

// Contact form - smooth sideways transition
if (document.querySelector(".contact-form")) {
  gsap.from(".contact-form", {
    x: 30,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",

    scrollTrigger: {
      trigger: ".contact-form",
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
  });
}

// Form fields - appear together without stagger
if (document.querySelector(".form-group")) {
  gsap.from(".form-group", {
    opacity: 0,
    duration: 0.4,
    ease: "power1.out",

    scrollTrigger: {
      trigger: ".contact-form",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
}


    /* =========================================
       MAGNETIC BUTTONS
    ========================================= */

    const magneticItems = gsap.utils.toArray(".magnetic");

    magneticItems.forEach((item) => {
      const move = (event) => {
        const rect = item.getBoundingClientRect();

        const x =
          event.clientX - (rect.left + rect.width / 2);

        const y =
          event.clientY - (rect.top + rect.height / 2);

        gsap.to(item, {
          x: x * 0.12,
          y: y * 0.12,
          duration: 0.3,
          ease: "power3.out",
        });
      };

      const leave = () => {
        gsap.to(item, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)",
        });
      };

      item.addEventListener("mousemove", move);
      item.addEventListener("mouseleave", leave);

      magneticListeners.push({
        item,
        move,
        leave,
      });
    });


    /* =========================================
       SCROLL PROGRESS
    ========================================= */

    if (document.querySelector(".scroll-progress")) {
      gsap.to(".scroll-progress", {
        scaleX: 1,
        transformOrigin: "left center",
        ease: "none",

        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });
    }


    /* =========================================
       FOOTER
    ========================================= */

    if (document.querySelector(".footer-content")) {
      gsap.from(".footer-content", {
        y: 35,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".footer",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    }

  });


  /* =========================================
     REFRESH SCROLLTRIGGER
  ========================================= */

  const refresh = () => {
    ScrollTrigger.refresh();
  };

  window.addEventListener("load", refresh);

  refreshFrame = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });


  /* =========================================
     CLEANUP
  ========================================= */

  return () => {
    window.removeEventListener("load", refresh);
    serviceHoverCleanups.forEach((cleanup) => cleanup());

    if (refreshFrame) {
      cancelAnimationFrame(refreshFrame);
    }

    // Remove magnetic event listeners
    magneticListeners.forEach(({ item, move, leave }) => {
      item.removeEventListener("mousemove", move);
      item.removeEventListener("mouseleave", leave);
    });

    // Revert all GSAP animations and ScrollTriggers
    ctx.revert();

    ScrollTrigger.refresh();
  };
};
