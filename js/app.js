/**
 * Siddi Vinayaka Youth Association - Ganesh Utsav Committee Website Logic
 * 
 * Dynamically renders the webpage from data.js and handles interactive UI features:
 * - Preloader animation
 * - Sticky navigation and mobile hamburger menu
 * - Scroll progress bar
 * - Devotional intro & interactive values section
 * - Interactive timeline scrolling and year selection
 * - Image gallery filtering & dynamic layout
 * - Fully functional custom Lightbox (Modal) with keyboard support
 * - Scroll animation trigger using IntersectionObserver
 * - Back to top button
 */

document.addEventListener("DOMContentLoaded", () => {
  const data = window.GaneshSiteData;
  if (!data) {
    console.error("GaneshSiteData not found! Please check js/data.js loading order.");
    return;
  }

  // 0. Preloader
  initPreloader();

  // 1. Initial Page Render from Data Config
  renderHeaderAndHero(data);
  renderAboutSection(data.about);
  renderGallery(data.gallery);
  renderCommittee(data.committee);
  renderFooter(data);
  initFestivalCountdown();

  // 2. Navigation Scroll & Scroll Styling
  initNavigation();
  initScrollProgress();
  initBackToTop();

  // 3. Setup Interactive Components (Gallery Filter, Lightbox, Scroll Reveal)
  initGalleryFilter(data.gallery);
  initLightbox();
  initScrollReveal();
});

/**
 * Hide Preloader with fade-out animation
 */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("preloader-hidden");
      document.body.classList.add("page-loaded");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 600);
    }, 400);
  });

  // Fallback: hide after 4 seconds max
  setTimeout(() => {
    preloader.classList.add("preloader-hidden");
    document.body.classList.add("page-loaded");
    setTimeout(() => {
      preloader.style.display = "none";
    }, 600);
  }, 4000);
}

/**
 * Scroll Progress Bar
 */
function initScrollProgress() {
  const progressBar = document.querySelector(".scroll-progress-bar");
  if (!progressBar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${scrollPercent}%`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

/**
 * Back to Top Button
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/**
 * Render Header Logo/Name and Hero Section
 */
function renderHeaderAndHero(data) {
  // Brand Logo and Name in Nav
  const logoEl = document.getElementById("nav-logo");
  const navTitleEl = document.getElementById("nav-title");
  
  if (logoEl) {
    logoEl.src = data.logoPath;
    logoEl.alt = `${data.committeeName} Logo`;
  }
  if (navTitleEl) navTitleEl.textContent = data.committeeName;

  // Hero Section Elements
  const heroSub = document.getElementById("hero-subtitle");
  const heroTitle = document.getElementById("hero-title");
  const heroDesc = document.getElementById("hero-description");
  const heroImg = document.getElementById("hero-ganesh-img");

  if (heroSub) {
    heroSub.innerHTML = `<span class="label-diamond">✦</span> Ganesh Utsav <span class="label-diamond">✦</span>`;
  }
  if (heroTitle) heroTitle.textContent = data.committeeName;
  if (heroDesc) heroDesc.textContent = data.shortDesc;
  if (heroImg) {
    heroImg.src = data.heroGaneshImage;
    heroImg.alt = `${data.committeeName} Ganesh Idol`;
  }
}

/**
 * Render About Section Content & Core Values Cards
 */
function renderAboutSection(aboutData) {
  const storyText = document.getElementById("about-story");
  const purposeText = document.getElementById("about-purpose");
  const valuesGrid = document.getElementById("about-values-grid");

  if (storyText) storyText.textContent = aboutData.story;
  if (purposeText) purposeText.textContent = aboutData.purpose;

  if (valuesGrid) {
    valuesGrid.innerHTML = "";
    aboutData.values.forEach(val => {
      const card = document.createElement("div");
      card.className = "value-card scroll-reveal";
      card.innerHTML = `
        <div class="value-icon">${val.icon}</div>
        <h3 class="value-card-title">${val.title}</h3>
        <p class="value-card-desc">${val.desc}</p>
      `;
      valuesGrid.appendChild(card);
    });
  }
}

/**
 * Render Gallery Items (Init)
 */
let currentFilteredImages = []; // Stores currently visible images for Lightbox index calculation

function renderGallery(galleryItems) {
  const galleryGrid = document.getElementById("gallery-grid");
  if (!galleryGrid) return;

  galleryGrid.innerHTML = "";
  
  galleryItems.forEach((img, index) => {
    const item = document.createElement("div");
    item.className = "gallery-item scroll-reveal";
    item.setAttribute("data-year", img.year);
    item.setAttribute("data-category", img.category);
    item.setAttribute("data-original-index", index);

    // Render masonry style via grid span variations based on description/index
    let spanClass = "";
    if (index % 4 === 0) spanClass = "tall";
    else if (index % 5 === 0) spanClass = "wide";

    if (spanClass) item.classList.add(spanClass);

    item.innerHTML = `
      <img src="${img.src}" alt="${img.title}" class="gallery-img" loading="lazy">
      <div class="gallery-overlay">
        <div class="gallery-item-info">
          <span class="gallery-item-tag">${img.year} • ${img.category.toUpperCase()}</span>
          <h4 class="gallery-item-title">${img.title}</h4>
          <p class="gallery-item-desc">${img.desc}</p>
          <span class="gallery-item-zoom" aria-hidden="true">⤢</span>
        </div>
      </div>
    `;
    galleryGrid.appendChild(item);
  });

  // Save the full list initially for Lightbox
  currentFilteredImages = [...galleryItems];
}

/**
 * Render Committee Cards
 */
function renderCommittee(committeeData) {
  const committeeHeading = document.getElementById("committee-heading");
  const committeeSubtitle = document.getElementById("committee-subtitle");
  const committeeGrid = document.getElementById("committee-grid");

  if (committeeHeading) committeeHeading.textContent = committeeData.title;
  if (committeeSubtitle) committeeSubtitle.textContent = committeeData.subtitle;

  if (committeeGrid) {
    committeeGrid.innerHTML = "";
    if (!committeeData.members || committeeData.members.length === 0) {
      committeeGrid.innerHTML = `
        <div class="community-callout scroll-reveal">
          <span class="community-callout-icon" aria-hidden="true">🙏</span>
          <p>We celebrate with devotion, togetherness, and community spirit every year during Ganesh Chaturthi.</p>
        </div>
      `;
      return;
    }

    committeeData.members.forEach(member => {
      const card = document.createElement("div");
      card.className = "committee-card scroll-reveal";
      card.innerHTML = `
        <div class="member-img-wrapper">
          <img src="${member.image}" alt="${member.name}" class="member-img" loading="lazy">
        </div>
        <h4 class="member-name">${member.name}</h4>
        <span class="member-role">${member.role}</span>
      `;
      committeeGrid.appendChild(card);
    });
  }
}

/**
 * Render Footer Info & Social Links
 */
function renderFooter(data) {
  const footerLogo = document.getElementById("footer-logo");
  const footerTitle = document.getElementById("footer-title");
  const footerCopyright = document.getElementById("footer-copyright");

  if (footerLogo) {
    footerLogo.src = data.logoPath;
    footerLogo.alt = `${data.committeeName} Logo`;
  }
  if (footerTitle) footerTitle.textContent = data.committeeName;
  if (footerCopyright) {
    const year = new Date().getFullYear();
    footerCopyright.innerHTML = `&copy; ${year} ${data.committeeName}. All rights reserved. <br><span style="font-size: 0.8rem; opacity: 0.6; margin-top: 5px; display: inline-block;">Preserving Devotion & Tradition 🙏</span>`;
  }

  // Populate social links
  const container = document.getElementById("footer-socials");
  if (container) {
    container.innerHTML = "";
    const links = data.socialLinks;
    
    const socials = [
      { name: "instagram", icon: "📷", label: "Instagram" }
    ];

    socials.forEach(soc => {
      if (links[soc.name]) {
        const a = document.createElement("a");
        a.href = links[soc.name];
        a.className = `social-link ${soc.name}`;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.ariaLabel = `Visit our ${soc.label}`;
        a.innerHTML = `<span class="social-icon">${soc.icon}</span><span class="social-label">${soc.label}</span>`;
        container.appendChild(a);
      }
    });
  }
}

/**
 * Handle sticky navigation background toggle and hamburger menu
 */
function initNavigation() {
  const header = document.querySelector(".header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Sticky Scroll background
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  });

  // Mobile hamburger menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);
      navToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
      document.body.classList.toggle("no-scroll");

      // Add staggered link animation on open
      if (navMenu.classList.contains("active")) {
        navLinks.forEach((link, i) => {
          link.style.transitionDelay = `${i * 0.08 + 0.1}s`;
        });
      } else {
        navLinks.forEach(link => {
          link.style.transitionDelay = "0s";
        });
      }
    });
  }

  // Menu closing on clicking links
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      
      // Close mobile menu if open
      if (navMenu.classList.contains("active")) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.classList.remove("no-scroll");
      }

      scrollToSection(targetId);
    });
  });

  // Click handler for explore buttons in Hero/CTA sections
  document.querySelectorAll(".btn-scroll").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute("href").substring(1);
      scrollToSection(targetId);
    });
  });
}

/**
 * Smooth scroll to target section
 */
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  
  const headerHeight = document.querySelector(".header").offsetHeight;
  const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

  window.scrollTo({
    top: targetPosition,
    behavior: "smooth"
  });
}

/**
 * Setup gallery filters (All, Years, Programs)
 */
function initGalleryFilter(allGalleryItems) {
  const filterContainer = document.getElementById("gallery-filters");
  if (!filterContainer) return;

  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItemsElements = document.querySelectorAll(".gallery-item");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      let visibleCount = 0;
      currentFilteredImages = [];

      galleryItemsElements.forEach(item => {
        const itemYear = item.getAttribute("data-year");
        const itemCat = item.getAttribute("data-category");
        const originalIndex = parseInt(item.getAttribute("data-original-index"), 10);

        let isMatch = false;
        if (filterVal === "all") {
          isMatch = true;
        } else if (filterVal === "programs") {
          isMatch = (itemCat === "programs");
        } else if (filterVal === "past") {
          isMatch = (itemYear === "past");
        } else {
          isMatch = (itemYear === filterVal);
        }

        if (isMatch) {
          item.style.display = "block";
          item.style.animation = "fadeInUp 0.6s ease forwards";
          currentFilteredImages.push(allGalleryItems[originalIndex]);
          item.style.animationDelay = `${(visibleCount % 5) * 0.1}s`;
          visibleCount++;
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}

/**
 * Initialize Lightbox controls and state
 */
let lightboxIndex = 0;

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxCount = document.getElementById("lightbox-count");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!lightbox) return;

  // Open Lightbox on Gallery Item Click
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item");
      if (item) {
        // Find clicked image src in currentFilteredImages to get correct filtered index
        const clickedImgSrc = item.querySelector(".gallery-img").getAttribute("src");
        const index = currentFilteredImages.findIndex(img => img.src === clickedImgSrc);
        
        if (index !== -1) {
          openLightbox(index);
        }
      }
    });
  }

  function openLightbox(index) {
    lightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add("active");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }

  function showNext() {
    if (currentFilteredImages.length === 0) return;
    lightboxIndex = (lightboxIndex + 1) % currentFilteredImages.length;
    updateLightboxContent();
  }

  function showPrev() {
    if (currentFilteredImages.length === 0) return;
    lightboxIndex = (lightboxIndex - 1 + currentFilteredImages.length) % currentFilteredImages.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const item = currentFilteredImages[lightboxIndex];
    if (!item) return;

    // Fade out then swap content
    lightboxImg.style.opacity = "0";
    lightboxImg.style.transform = "scale(0.98)";
    
    setTimeout(() => {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
      lightboxTitle.textContent = item.title;
      lightboxDesc.textContent = `${item.year} - ${item.desc}`;
      lightboxCount.textContent = `${lightboxIndex + 1} / ${currentFilteredImages.length}`;
      
      lightboxImg.style.opacity = "1";
      lightboxImg.style.transform = "scale(1)";
    }, 150);
  }

  // Lightbox Click Listeners
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);
  if (nextBtn) nextBtn.addEventListener("click", showNext);

  // Close lightbox by clicking backdrop (overlay wrapper itself)
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-wrapper")) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowRight") {
      showNext();
    } else if (e.key === "ArrowLeft") {
      showPrev();
    }
  });
}

/**
 * Setup Intersection Observer for Scroll Reveals
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".scroll-reveal");
  if (elements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  elements.forEach(el => observer.observe(el));
}

function initFestivalCountdown() {
  const festivalDate = new Date("2026-09-14T18:00:00");
  const timeBlocks = [
    document.getElementById("days"),
    document.getElementById("hours"),
    document.getElementById("minutes"),
    document.getElementById("seconds")
  ];

  if (timeBlocks.some(el => !el)) return;

  function animateValue(el) {
    const parent = el.closest(".countdown-item");
    if (!parent) return;
    parent.classList.remove("is-updating");
    void parent.offsetWidth;
    parent.classList.add("is-updating");
  }

  function updateCountdown() {
    const now = new Date();
    const diff = festivalDate - now;

    if (diff <= 0) {
      timeBlocks.forEach(el => {
        el.textContent = "00";
        animateValue(el);
      });
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const values = [days, hours, minutes, seconds];
    values.forEach((value, index) => {
      const formatted = String(value).padStart(2, "0");
      if (timeBlocks[index].textContent !== formatted) {
        timeBlocks[index].textContent = formatted;
        animateValue(timeBlocks[index]);
      }
    });
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}