
////////////////////////// JavaScript for Lightbox//////////////////////////////////////////////////////////////////////
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = src;
  lightbox.style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}
// Attach lightbox to all images with class "lightbox-img-trigger"
document.querySelectorAll('.lightbox-img-trigger').forEach(img => {
  img.addEventListener('click', function() {
    openLightbox(this.src);
  });
});
/////////////////////JS for Modals///////////////////////////////////////////////////////////////////////////
const seeMoreButtons = document.querySelectorAll(".see-more-btn");
  const modals = document.querySelectorAll(".modal");
  const closeButtons = document.querySelectorAll(".close-btn");

  seeMoreButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modal = document.getElementById(btn.dataset.modal);
      modal.style.display = "flex";
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".modal").style.display = "none";
    });
  });

  window.addEventListener("click", (e) => {
    modals.forEach((modal) => {
      if (e.target === modal) modal.style.display = "none";
    });
  });

  /////////////////////////////////////////////////////////////////////////////////////////////////
  // ===== Modal functionality =====
  const modal = document.getElementById("resumeModal");
  const btn = document.getElementById("resumeBtn");
  const span = document.getElementsByClassName("close")[0];

  btn.onclick = () => modal.style.display = "block";
  span.onclick = () => modal.style.display = "none";
  window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };

  // ===== Mobile menu open/close =====
  function openmenu() {
    document.getElementById("sidemenu").style.right = "0";
  }

  function closemenu() {
    document.getElementById("sidemenu").style.right = "-200px";
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////
  // ===== Page load fade-in animation =====
  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });
  /////////////////////////////////////////////////////////////////////////////////////////////////
   /* ===== Active nav link on scroll & smooth scrolling ===== */
  /* ===== Active nav link on scroll & smooth scrolling ===== */
(function() {
  const navLinks = document.querySelectorAll('nav ul li a');
  const linkForId = {};

  // Map section IDs to nav links
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      linkForId[href.slice(1)] = link;
    }
  });

  // Navbar height for offset (adjust if using CSS variable)
  const navHeight = parseInt(getComputedStyle(document.documentElement)
                    .getPropertyValue('--nav-height')) || 80;

  // IntersectionObserver options
  const observerOptions = {
    root: null,
    rootMargin: `-${navHeight + 10}px 0px -40% 0px`,
    threshold: 0
  };

  // Observe sections to add/remove active class
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = linkForId[id];
      if (!link) return;

      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, observerOptions);

  Object.keys(linkForId).forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  // Smooth scroll on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      
     if (href === '#header') {
  const header = document.querySelector('#header');
  const y = header.offsetTop - navHeight;
  window.scrollTo({ top: y, behavior: 'smooth' });
} else {
  const y = target.getBoundingClientRect().top + window.pageYOffset - (navHeight + 8);
  window.scrollTo({ top: y, behavior: 'smooth' });
}

      // Update active class
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Close mobile menu if open
      const nav = document.querySelector('nav');
      if (nav && nav.classList.contains('menu-open')) {
        nav.classList.remove('menu-open');
      }
    });
  });
})();
  /////////////////////////////////////////////////////////////////////////////////////////////////
  // ===== Navbar background transition on scroll =====
 window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (!nav) return; // exit if nav not found
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
  /////////////////////////////////////////////////////////////////////////////////////////////////
// Select the logo
const logo = document.getElementById("logo");

if (logo) {
  logo.addEventListener("click", () => {
    // Force a full page reload from server
    window.location.reload(true);
  });
}

/////////////////////////////////////////////////////////////////////////////////// Tabs Function
function opentab(tabName) {

    // 1. Remove active classes
    const tabLinks = document.querySelectorAll(".tab-links");
    const tabContents = document.querySelectorAll(".tab-contents");

    tabLinks.forEach(link => link.classList.remove("active-link"));
    tabContents.forEach(content => content.classList.remove("active-tab"));

    // 2. Add active class to clicked tab link
    // event.target doesn't work with inline onclick reliably → so we find the link manually
    tabLinks.forEach(link => {
        const onClickAttr = link.getAttribute("onclick") || "";
        if (onClickAttr.includes(`'${tabName}'`)) {
            link.classList.add("active-link");
        }
    });

    // 3. Show the corresponding tab
    const tabElement = document.querySelector(`[id='${tabName}']`);

    if (tabElement) {
        tabElement.classList.add("active-tab");
    } else {
        console.error("No element found with ID:", tabName);
    }
}
//////////////////////////////////////////////////////////////////////////////
const tabs = document.querySelectorAll('.tab-links');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');
    });
  });

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function openTab(tabName) {
  const tabs = document.querySelectorAll('.tab-content');
  const links = document.querySelectorAll('.tab-links');

  // Hide all tab content
  tabs.forEach(tab => tab.style.display = 'none');

  // Remove active class from all links
  links.forEach(link => link.classList.remove('active-link'));

  // Show selected tab and add active class
  document.getElementById(tabName).style.display = 'block';
  event.currentTarget.classList.add('active-link');
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const tabLinks = document.querySelectorAll('.tab-links');
const tabContents = document.querySelectorAll('.tab-contents');

function openTab(tabName, element) {
  // Remove active state from all tabs
  tabLinks.forEach(tab => tab.classList.remove('active-link'));
  tabContents.forEach(content => content.classList.remove('active-tab'));

  // Activate clicked tab
  element.classList.add('active-link');
  document.getElementById(tabName).classList.add('active-tab');
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function loadBlog() {
  fetch("blog.html")
    .then(r => r.text())
    .then(html => {
      document.getElementById("blog").innerHTML = html;
      MathJax.typeset();
    });
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function openArticle(id) {
  document.querySelector('.blog-grid').style.display = 'none';
  document.querySelectorAll('.full-article').forEach(a => a.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');

  if (window.MathJax) MathJax.typeset();
}

function closeArticle() {
  document.querySelector('.blog-grid').style.display = 'grid';
  document.querySelectorAll('.full-article').forEach(a => a.classList.add('hidden'));
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const nav = document.querySelector("nav");

function toggleMenu() {
  nav.classList.toggle("menu-open");
}

function closeMenu() {
  nav.classList.remove('menu-open');
}

// Close menu when clicking on menu links
document.querySelectorAll('#sidemenu a').forEach(link => {
  link.addEventListener('click', function(e) {
    // Close the menu immediately
    nav.classList.remove('menu-open');
  });
});

// Optional: Close menu when clicking outside
document.addEventListener('click', function(event) {
  const menu = document.getElementById('sidemenu');
  const hamburger = document.querySelector('.fa-bars');
  const closeIcon = document.querySelector('.fa-circle-xmark');
  
  if (nav.classList.contains('menu-open') && 
      !menu.contains(event.target) && 
      event.target !== hamburger && 
      event.target !== closeIcon) {
    nav.classList.remove('menu-open');
  }
});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// ============================================== 
// NAVIGATION - SHOW/HIDE SECTIONS
// ============================================== 
document.addEventListener("DOMContentLoaded", function() {
  const blogSection = document.getElementById("blog-section");
  
  // All main sections that should show/hide together
  const mainSectionIds = ["header", "about", "experience-section", "projects-section", "contact"];

  const links = {
    "home-link": "header",
    "about-link": "about",
    "experience-link": "experience-section",
    "projects-link": "projects-section",
    "blog-link": "blog-section",
    "contact-link": "contact"
  };

  Object.keys(links).forEach(linkId => {
    const link = document.getElementById(linkId);
    
    if (!link) {
      console.warn(`⚠️ Navigation link "${linkId}" not found in HTML`);
      return;
    }
    
    link.addEventListener("click", (e) => {
      e.preventDefault();

      // Remove active class from all links
      document.querySelectorAll('#sidemenu a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');

      if (linkId === "blog-link") {
        // BLOG MODE: Hide all main sections, show blog
        mainSectionIds.forEach(id => {
          const section = document.getElementById(id);
          if (section) section.style.display = "none";
        });
        
        if (blogSection) {
          blogSection.style.display = "block";
          blogSection.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // NORMAL MODE: Show all main sections, hide blog
        mainSectionIds.forEach(id => {
          const section = document.getElementById(id);
          if (section) section.style.display = "block";
        });
        
        if (blogSection) {
          blogSection.style.display = "none";
        }
        
        // Scroll to the target section
        const targetSection = document.getElementById(links[linkId]);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // INITIALIZE: Show main sections, hide blog on page load
  mainSectionIds.forEach(id => {
    const section = document.getElementById(id);
    if (section) section.style.display = "block";
  });
  if (blogSection) blogSection.style.display = "none";
  
  console.log('✅ Navigation initialized');
});

// ============================================== // ============================================== //
///////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////


// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // Replace these with your actual image paths:
  const logoSources = [
    'images/YAZAKI BLANC.png',
    'images/STELLANTIS BLANC.png',
    'images/SEGULA BLANC.png',
    'images/safran BLANC .png'
  ];

  const logoStrip = document.getElementById('logoStrip');
  
  // Debug check
  if (!logoStrip) {
    console.error('logoStrip element not found! Check your HTML has id="logoStrip"');
    return;
  }
  
  let scrollPosition = 0;
  let animationId = null;
  let isPaused = false;
  const scrollSpeed = 1; // Pixels per frame (adjust for speed)

  // Create enough logo copies to fill screen + buffer
  function initLogos() {
    const copies = 8; // Create 8 copies (2 full sets)
    
    for (let i = 0; i < copies; i++) {
      logoSources.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Logo ${index + 1}`;
        logoStrip.appendChild(img);
        
        // Stagger fade-in for first 4 logos only
        if (i === 0) {
          setTimeout(() => {
            img.classList.add('fade-in');
          }, index * 200);
        } else {
          // Others start visible
          img.style.opacity = '0.4';
        }
      });
    }
  }

  // Smooth scroll function using requestAnimationFrame
  function smoothScroll() {
    if (isPaused) {
      animationId = requestAnimationFrame(smoothScroll);
      return;
    }

    scrollPosition += scrollSpeed;

    // Get the width of one complete set (4 logos + gaps)
    const firstImg = logoStrip.children[0];
    if (firstImg) {
      const imgWidth = firstImg.offsetWidth;
      const gap = 50; // Must match CSS gap
      const oneSetWidth = (imgWidth + gap) * 4; // 4 logos per set

      // When we've scrolled one full set, reset position
      if (scrollPosition >= oneSetWidth) {
        scrollPosition = 0;
      }

      // Apply transform
      logoStrip.style.transform = `translate3d(-${scrollPosition}px, 0, 0)`;
    }

    animationId = requestAnimationFrame(smoothScroll);
  }

  // Pause on hover
  logoStrip.addEventListener('mouseenter', () => {
    console.log('Mouse entered - pausing');
    isPaused = true;
  });

  logoStrip.addEventListener('mouseleave', () => {
    console.log('Mouse left - resuming');
    isPaused = false;
  });

  // Initialize
  initLogos();

  // Start animation after images load
  setTimeout(() => {
    smoothScroll();
  }, 100);

  // Handle window resize
  window.addEventListener('resize', () => {
    // Reset scroll position on resize to prevent glitches
    scrollPosition = 0;
  });

}); 
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');

const sendEmail = (e) => {
  e.preventDefault();

  emailjs.sendForm(
    'service_1kifk4p',      // Service ID
    'template_1yem5sk',     // Template ID
    '#contact-form',
    '6iqKa1zcJ2dcabACa'       // Public Key
  )
  .then(() => {
    contactMessage.textContent = 'Message sent successfully ✅';
    contactMessage.style.color = 'green';
    contactForm.reset();

    setTimeout(() => {
      contactMessage.textContent = '';
    }, 5000);
  })
  .catch(() => {
    contactMessage.textContent = 'Message not sent ❌';
    contactMessage.style.color = 'red';
  });
};

contactForm.addEventListener('submit', sendEmail);
//////////////////////////////////////////////////////////////////

// ============================================== 
// HEADER SECTION ANIMATIONS
// ============================================== 

// ============================================== 
// HEADER SECTION ANIMATIONS
// ============================================== 

document.addEventListener('DOMContentLoaded', function() {
  
  // Get all elements immediately
  const headerPhoto = document.querySelector('.header-photo-wrapper');
  const p1 = document.querySelector('#header .header-text > p:first-child');
  const nameElement = document.querySelector('#header h1');
  const h2 = document.querySelector('#header h2');
  const tagline = document.querySelector('#header .tagline');
  const description = document.querySelector('#header .header-text > p:last-of-type');
  const buttons = document.querySelector('#header .buttons');

  // IMMEDIATELY hide all elements (before any rendering)
  const elements = [p1, nameElement, h2, tagline, description, buttons, headerPhoto];
  elements.forEach(el => {
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
  });

  // Special handling for photo - simple fade-in
  if (headerPhoto) {
    headerPhoto.style.transition = 'opacity 0.8s ease';
  }
  
  // 1️⃣ FADE IN ELEMENTS sequentially
  function animateHeaderElements() {
    // Animation sequence with delays
    setTimeout(() => {
      if (p1) {
        p1.style.opacity = '1';
        p1.style.transform = 'translateY(0)';
      }
    }, 200);

    setTimeout(() => {
      if (nameElement) {
        nameElement.style.opacity = '1';
        nameElement.style.transform = 'translateY(0)';
      }
    }, 500);

    setTimeout(() => {
      if (h2) {
        h2.style.opacity = '1';
        h2.style.transform = 'translateY(0)';
      }
    }, 900);

    setTimeout(() => {
      if (tagline) {
        tagline.style.opacity = '1';
        tagline.style.transform = 'translateY(0)';
      }
    }, 1300);

    setTimeout(() => {
      if (description) {
        description.style.opacity = '1';
        description.style.transform = 'translateY(0)';
      }
    }, 1700);

    setTimeout(() => {
      if (buttons) {
        buttons.style.opacity = '1';
        buttons.style.transform = 'translateY(0)';
      }
    }, 2100);

    // Photo simple fade-in
    setTimeout(() => {
      if (headerPhoto) {
        headerPhoto.style.opacity = '1';
      }
    }, 1000);
  }

  // 2️⃣ BUTTON HOVER PULSE EFFECT
  const headerButtons = document.querySelectorAll('#header .btn');
  headerButtons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  // 3️⃣ START ANIMATIONS
  // Trigger only when header is visible
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateHeaderElements();
        headerObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  const header = document.getElementById('header');
  if (header) {
    headerObserver.observe(header);
  }

  console.log('✅ Header animations initialized');
});

// ============================================== 
// ABOUT SECTION ANIMATIONS (Similar to project cards)
// ============================================== 

document.addEventListener('DOMContentLoaded', () => {
  // Select all elements in about section that should animate
  const aboutElements = [
    document.querySelector('#about .sub-title'),
    document.querySelector('#about .about-text'),
    document.querySelector('#about .tab-titles'),
    ...document.querySelectorAll('#about .skill-section'),
    ...document.querySelectorAll('#about .software-item-02'),
    ...document.querySelectorAll('#about ul')
  ].filter(el => el !== null); // Remove any null elements

  console.log('About section - elements to animate:', aboutElements.length);

  if (aboutElements.length === 0) {
    console.error('⚠️ No about elements found!');
    return;
  }

  // Set initial state
  aboutElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        console.log('✅ Showing about element:', entry.target.className);

        // Small delay ensures animation is visible
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 100);

        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  aboutElements.forEach(el => observer.observe(el));

  console.log('✅ About section animations initialized');
});


// ============================================== 
// EXPERIENCE SECTION ANIMATIONS
// ============================================== 

document.addEventListener('DOMContentLoaded', () => {
  // Select the title and all timeline items
  const expTitle = document.querySelector('#experience-section .sub-title');
  const timelineItems = document.querySelectorAll('#experience-section .timeline-item');

  console.log('Experience title found:', expTitle ? 'Yes' : 'No');
  console.log('Timeline items found:', timelineItems.length);

  // Collect all elements to animate
  const elementsToAnimate = [];
  
  if (expTitle) {
    elementsToAnimate.push(expTitle);
  }
  
  timelineItems.forEach(item => {
    elementsToAnimate.push(item);
  });

  if (elementsToAnimate.length === 0) {
    console.error('⚠️ No experience elements found!');
    return;
  }

  // Set initial state
  elementsToAnimate.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        console.log('✅ Showing experience element');

        // Small delay ensures animation is visible
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 100);

        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  elementsToAnimate.forEach(el => observer.observe(el));

  console.log('✅ Experience section animations initialized -', elementsToAnimate.length, 'elements');
});


// ============================================== 
// PROJECTS SECTION ANIMATIONS
// ============================================== 

document.addEventListener('DOMContentLoaded', () => {
  // Select the title and all project cards
  const projectTitle = document.querySelector('#projects-section .section-title');
  const projectCards = document.querySelectorAll('#projects-section .project-card');

  console.log('Project title found:', projectTitle ? 'Yes' : 'No');
  console.log('Project cards found:', projectCards.length);

  // Collect all elements to animate
  const elementsToAnimate = [];
  
  if (projectTitle) {
    elementsToAnimate.push(projectTitle);
  }
  
  projectCards.forEach(card => {
    elementsToAnimate.push(card);
  });

  if (elementsToAnimate.length === 0) {
    console.error('⚠️ No project elements found!');
    return;
  }

  // Set initial state
  elementsToAnimate.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        console.log('✅ Showing project element');

        // Small delay ensures animation is visible
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 100);

        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  elementsToAnimate.forEach(el => observer.observe(el));

  console.log('✅ Projects section animations initialized -', elementsToAnimate.length, 'elements');
});