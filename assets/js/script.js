'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  if (modalContainer && overlay) {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }
}

// add click event to all modal items (only if elements exist)
if (testimonialsItem.length > 0) {
  for (let i = 0; i < testimonialsItem.length; i++) {

    testimonialsItem[i].addEventListener("click", function () {

      modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
      modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
      modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
      modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

      testimonialsModalFunc();

    });

  }
}

// add click event to modal close button (only if elements exist)
if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
}
if (overlay) {
  overlay.addEventListener("click", testimonialsModalFunc);
}



// project modal variables
const projectModalContainer = document.querySelector("[data-project-modal-container]");
const projectModalCloseBtn = document.querySelector("[data-project-modal-close-btn]");
const projectOverlay = document.querySelector("[data-project-overlay]");
const projectModalContent = document.querySelector("[data-project-modal-content]");
const projectLinks = document.querySelectorAll("[data-project-link]");

// project modal toggle function
const projectModalFunc = function () {
  if (projectModalContainer) {
    projectModalContainer.classList.toggle("active");
    projectOverlay.classList.toggle("active");
  }
}

// Function to handle carousel navigation
function plusSlides(n, projectKey) {
  showSlides(slideIndex += n, projectKey);
}

function currentSlide(n, projectKey) {
  showSlides(slideIndex = n, projectKey);
}

let slideIndex = 1;

function showSlides(n, projectKey) {
  let i;
  let slides = document.getElementsByClassName("carousel-slide");
  let dots = document.getElementsByClassName("dot");
  
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  
  for (i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    slides[i].style.display = "none";  
  }
  
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  slides[slideIndex-1].style.display = "block";  
  slides[slideIndex-1].classList.add("active");
  dots[slideIndex-1].className += " active";
}

// project details data
const projectDetails = {
  profolio: {
    title: "Profolio: Bayut's B2B Property Management App",
    company: "Bayut (Dubizzle Labs)",
    duration: "Jun 2024 — July 2025",
    role: "Software Engineer",
    technologies: ["Expo", "React Native", "TypeScript", "Tanstack Query", "Elastic Search", "Firebase", "Git", "Xcode/Android Studio"],
    description: "A cross-platform mobile computing solution exploring human-centered design principles for B2B real estate management. The project investigates adaptive user interfaces, data-driven interaction patterns, and visualization techniques to enhance decision-making workflows for diverse user populations across UAE and Egypt.",
    features: [
      "Designed adaptive onboarding flows improving task completion by 40% through iterative UX research",
      "Developed interactive data visualizations translating complex analytics into actionable insights",
      "Implemented multimodal feedback mechanisms (haptic, visual) increasing user satisfaction by 25%",
      "Created navigation paradigms optimized for mobile-first professional workflows",
      "Built dynamic filtering systems enabling efficient data exploration and property discovery"
    ],
    impact: [
      "Scaled to 50,000+ monthly active users across cross-cultural contexts",
      "Demonstrated 15-20% improvement in user engagement through HCI-driven design",
      "Applied data visualization principles to enhance agent decision-making",
      "Advanced mobile interaction patterns for B2B application domains"
    ],
    images: [
      "./assets/images/profolio-1.webp",
      "./assets/images/profolio-2.webp",
      "./assets/images/profolio-3.webp",
      "./assets/images/profolio-4.webp",
      "./assets/images/profolio-5.webp",
      "./assets/images/profolio-6.webp"
    ]
  },
  triangle: {
    title: "Triangle Wallet: Cross-Platform Crypto Wallet",
    company: "Devsinc",
    duration: "Aug 2023 — May 2024",
    role: "Associate Software Engineer",
    technologies: ["React Native", "Express.js", "Fireblocks API", "Redux Toolkit"],
    description: "A mobile computing project investigating real-time data visualization and secure interaction paradigms for cryptocurrency management. The application explores effective presentation of complex financial data through interactive visualizations and examines user authentication patterns in high-security mobile contexts.",
    features: [
      "Designed temporal data visualizations for cryptocurrency trends using dynamic graphing techniques",
      "Developed secure authentication flows balancing usability and security in mobile interfaces",
      "Implemented real-time data synchronization patterns for financial information display",
      "Created interactive visual analytics enabling users to explore 24-hour price movements",
      "Built responsive transaction interfaces optimized for cross-platform mobile experiences"
    ],
    impact: [
      "Advanced mobile data visualization for complex financial datasets",
      "Demonstrated effective HCI patterns for secure mobile authentication",
      "Enabled real-time decision-making through interactive visual feedback",
      "Applied cross-platform mobile computing principles for consistent user experience"
    ],
    images: [
      "./assets/images/triangle (1).jpeg",
      "./assets/images/triangle (2).jpeg",
      "./assets/images/triangle (3).jpeg",
      "./assets/images/triangle (4).jpeg",
      "./assets/images/triangle (5).jpeg",
      "./assets/images/triangle (6).jpeg"
    ]
  },
  nitrogen: {
    title: "Nitrogen Estimation App",
    company: "Punjab University College of Information Technology",
    duration: "Aug 2025 — Present",
    role: "Research Volunteer (with Dr. Muhammad Hassan Khan)",
    technologies: ["React Native", "Expo", "Mobile UX Design", "Prototyping", "Localization", "Usability-focused Development"],
    description: "Mobile app that operationalizes a computer-vision model for estimating nitrogen in plant leaves to support smallholder farmers. Leading front-end and UX design to turn research into a practical tool for low-literacy users.",
    features: [
      "Led front-end development with guided capture flows and audio prompts for low-literacy users",
      "Designed nitrogen data visualizations and recommendations to help farmers interpret model outputs",
      "Localized interface and iterated on prototypes based on farmer feedback",
      "Structured data-collection flows and simplified result screens for clear fertiliser decisions"
    ],
    impact: [
      "Enabled low-literacy farmers to confidently use computer-vision technology",
      "Transformed research model into accessible mobile tool for smallholder farmers",
      "Improved farmer decision-making through clear visualizations and localized UX"
    ],
    images: [
      "./assets/images/Nitrogen app (1).jpeg",
      "./assets/images/Nitrogen app (2).jpeg",
      "./assets/images/Nitrogen app (3).jpeg",
      "./assets/images/Nitrogen app (4).jpeg",
      "./assets/images/Nitrogen app (5).jpeg",
      "./assets/images/Nitrogen app (6).jpeg",
      "./assets/images/Nitrogen app (7).jpeg",
    ]
  },
  airwatch: {
    title: "Airwatch",
    company: "NASA International Space Apps Challenge 2025",
    duration: "Oct 2025",
    role: "Team Lead & Frontend Developer",
    website: "https://airwatch.health",
    technologies: ["Next.js", "ReactJS", "Typescript", "Mapbox", "Ant Design", "Vercel"],
    description: "An MVP web application exploring interactive data visualization techniques for environmental monitoring. The project investigates how complex satellite and ground-based air quality data can be transformed into accessible visual interfaces, examining human-centered design approaches for communicating real-time environmental health information through geospatial visualizations.",
    features: [
      "Designed interactive geospatial visualizations using Mapbox for regional air-quality trends",
      "Built responsive data dashboard with dynamic charts exploring temporal air quality patterns",
      "Integrated UI with FastAPI endpoints, managing asynchronous data flows and state handling",
      "Implemented user-centered layouts optimizing information hierarchy for environmental data"
    ],
    impact: [
      "Transformed complex NASA TEMPO satellite data into accessible visualizations",
      "Demonstrated effective data visualization principles for environmental decision-making",
      "Applied HCI best practices for presenting real-time geospatial information",
      "Deployed scalable solution with CI/CD pipeline for continuous delivery"
    ],
    images: [
      "./assets/images/airwatch-1.png",
      "./assets/images/airwatch-2.png",
      "./assets/images/airwatch-3.png",
      "./assets/images/airwatch-4.png"
    ]
  }
};

// add click event to all project links
for (let i = 0; i < projectLinks.length; i++) {
  projectLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
    
    const projectKey = this.getAttribute("data-project-link");
    const project = projectDetails[projectKey];
    
    if (project) {
      // Generate slides HTML
      const slidesHTML = project.images.map((img, index) => `
        <div class="carousel-slide ${index === 0 ? 'active' : ''}">
          <img src="${img}" alt="${project.title} - Image ${index + 1}" loading="lazy">
        </div>
      `).join('');

      // Generate dots HTML
      const dotsHTML = project.images.map((_, index) => `
        <span class="dot ${index === 0 ? 'active' : ''}" onclick="currentSlide(${index + 1}, '${projectKey}')"></span>
      `).join('');

      // Build modal content with carousel
      let modalHTML = `
        <div class="project-detail-header">
          <h2 class="h2">${project.title}</h2>
          <p class="project-meta">${project.company} | ${project.role}</p>
          <p class="project-duration">${project.duration}</p>
          ${project.website ? `<body class="project-website"> <a href="${project.website}" target="_blank" rel="noopener noreferrer" style="color: var(--orange-yellow-crayola); text-decoration: underline;">${project.website.replace('https://', '')}</a></body>` : ''}
        </div>

        <div class="carousel-container">
          ${slidesHTML}
          
          <a class="carousel-prev" onclick="plusSlides(-1, '${projectKey}')">❮</a>
          <a class="carousel-next" onclick="plusSlides(1, '${projectKey}')">❯</a>
          
          <div class="carousel-indicators">
            ${dotsHTML}
          </div>
        </div>

        <div class="project-detail-content">
          <h3 class="h3">About the Project</h3>
          <p class="project-description">${project.description}</p>

          <h3 class="h3">Skills</h3>
          <ul class="tech-list">
            ${project.technologies.map(tech => `<li class="tech-item">${tech}</li>`).join('')}
          </ul>

          <h3 class="h3">Key Features</h3>
          <ul class="feature-list">
            ${project.features.map(feature => `<li class="feature-item"><ion-icon name="checkmark-circle-outline"></ion-icon> ${feature}</li>`).join('')}
          </ul>

          <h3 class="h3">Impact & Results</h3>
          <ul class="impact-list">
            ${project.impact.map(item => `<li class="impact-item"><ion-icon name="trending-up-outline"></ion-icon> ${item}</li>`).join('')}
          </ul>
        </div>
      `;
      
      projectModalContent.innerHTML = modalHTML;
      slideIndex = 1; // Reset slide index
      showSlides(1, projectKey); // Initialize carousel
      projectModalFunc();
    }
  });
}

// add click event to modal close button and overlay
if (projectModalCloseBtn) {
  projectModalCloseBtn.addEventListener("click", projectModalFunc);
}
if (projectOverlay) {
  projectOverlay.addEventListener("click", projectModalFunc);
}




// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}