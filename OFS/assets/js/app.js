/* ==========================================================================
   THE ORIENTAL FOUNDATION SCHOOL (OFS) - Shared UI, Header, Footer & Interactions
   ========================================================================== */

(function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  function isActive(href) {
    return currentPage === href ? "active" : "";
  }

  function renderHeader() {
    const headerHost = document.getElementById("site-header-mount");
    if (!headerHost) return;

    const school = window.OFS_DATA.school;
    const pinnedNotices = window.OFS_DATA.notices.filter((n) => n.pinned);
    const tickerContent = pinnedNotices
      .concat(window.OFS_DATA.notices.slice(0, 3))
      .map(
        (n) =>
          `<a href="notices.html" class="ticker-item"><span class="dot"></span> <strong>[${n.category}]</strong> ${n.title}</a>`
      )
      .join("");

    headerHost.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-left">
            <span class="badge-cbse">CBSE Affiliated • Session ${school.session}</span>
            <a href="tel:+917033841626">📞 ${school.phone}</a>
            <a href="mailto:${school.email}">✉️ ${school.email}</a>
          </div>
          <div class="top-bar-right">
            <a href="disclosure.html">Mandatory Public Disclosure</a>
            <a href="notices.html">Circulars & Notices</a>
            <a href="contact.html">Campus Visit</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="mainHeader">
        <div class="container nav-wrapper">
          <a href="index.html" class="brand" aria-label="The Oriental Foundation School Home">
            <img src="${school.logo}" alt="OFS School Crest Logo" class="brand-logo" />
            <div class="brand-text">
              <span class="brand-name">THE ORIENTAL FOUNDATION SCHOOL</span>
              <span class="brand-sub">CBSE Senior Secondary • Co-Educational</span>
            </div>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${isActive("index.html")}">Home</a>
            </div>
            <div class="nav-item">
              <a href="about.html" class="nav-link ${isActive("about.html")}">About Us ▾</a>
              <div class="nav-dropdown">
                <a href="about.html#heritage">Heritage & Vision</a>
                <a href="about.html#principal">Principal's Desk</a>
                <a href="about.html#houses">House System</a>
                <a href="disclosure.html">CBSE Public Disclosure</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="academics.html" class="nav-link ${isActive("academics.html")}">Academics ▾</a>
              <div class="nav-dropdown">
                <a href="academics.html#stages">NEP 2020 Stages</a>
                <a href="academics.html#streams">Senior Secondary Streams</a>
                <a href="academics.html#syllabus">Syllabus & Booklist</a>
                <a href="campus.html">Labs & Smart Classes</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="admissions.html" class="nav-link ${isActive("admissions.html")}">Admissions</a>
            </div>
            <div class="nav-item">
              <a href="campus.html" class="nav-link ${isActive("campus.html") || isActive("co-curricular.html")}">Campus Life ▾</a>
              <div class="nav-dropdown">
                <a href="campus.html">Campus & Facilities</a>
                <a href="co-curricular.html">Sports & Co-Curricular</a>
                <a href="gallery.html">Photo Gallery</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="notices.html" class="nav-link ${isActive("notices.html")}">Notices</a>
            </div>
            <div class="nav-item">
              <a href="contact.html" class="nav-link ${isActive("contact.html")}">Contact</a>
            </div>
          </nav>

          <div class="nav-cta">
            <a href="admissions.html#apply" class="btn btn-primary">Apply 2026–27</a>
            <button class="mobile-toggle" id="mobileMenuBtn" aria-label="Open Navigation Menu">
              <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="ticker-bar" role="region" aria-label="Latest Announcements">
        <div class="ticker-label">📢 Updates</div>
        <div class="ticker-track">
          ${tickerContent}${tickerContent}
        </div>
      </div>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="drawer-backdrop" id="drawerBackdrop"></div>
        <div class="drawer-panel">
          <div class="drawer-header">
            <div class="brand">
              <img src="${school.logo}" alt="OFS Logo" class="brand-logo" style="width:42px;height:42px;" />
              <div class="brand-text">
                <span class="brand-name" style="font-size:0.92rem;">OFS</span>
                <span class="brand-sub" style="font-size:0.65rem;">CBSE School</span>
              </div>
            </div>
            <button id="drawerCloseBtn" aria-label="Close Menu" style="background:none;border:none;font-size:1.6rem;cursor:pointer;color:var(--navy-900);">&times;</button>
          </div>
          <div class="drawer-links">
            <a href="index.html" class="${isActive("index.html")}">Home <span>→</span></a>
            <a href="about.html" class="${isActive("about.html")}">About Us <span>→</span></a>
            <a href="academics.html" class="${isActive("academics.html")}">Academics <span>→</span></a>
            <a href="admissions.html" class="${isActive("admissions.html")}">Admissions 2026–27 <span>→</span></a>
            <a href="campus.html" class="${isActive("campus.html")}">Campus & Facilities <span>→</span></a>
            <a href="co-curricular.html" class="${isActive("co-curricular.html")}">Sports & Co-Curricular <span>→</span></a>
            <a href="notices.html" class="${isActive("notices.html")}">Notices & Circulars <span>→</span></a>
            <a href="gallery.html" class="${isActive("gallery.html")}">Photo Gallery <span>→</span></a>
            <a href="disclosure.html" class="${isActive("disclosure.html")}">CBSE Disclosure <span>→</span></a>
            <a href="contact.html" class="${isActive("contact.html")}">Contact Us <span>→</span></a>
          </div>
          <a href="admissions.html#apply" class="btn btn-primary" style="margin-top:auto;width:100%;">Apply for Admission</a>
        </div>
      </div>
    `;
  }

  function initNavigationInteractions() {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const closeBtn = document.getElementById("drawerCloseBtn");
    const backdrop = document.getElementById("drawerBackdrop");
    const header = document.getElementById("mainHeader");
    const backToTop = document.getElementById("backToTop");

    function toggleDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (mobileBtn) mobileBtn.addEventListener("click", () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));

    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 30);
      if (backToTop) backToTop.classList.toggle("show", window.scrollY > 380);
    });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initScrollRevealAndCounters() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }

    // Animated counters
    const counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
      const cObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.getAttribute("data-count"), 10);
            const suffix = el.getAttribute("data-suffix") || "";
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 45));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = target + suffix;
                clearInterval(timer);
              } else {
                el.textContent = current + suffix;
              }
            }, 24);
            cObs.unobserve(el);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((c) => cObs.observe(c));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    initNavigationInteractions();
    initScrollRevealAndCounters();
  });
})();
