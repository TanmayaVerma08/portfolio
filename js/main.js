/* ============================================================
   MAIN JS — Data Hydration, Interactions & Animations
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof PORTFOLIO_DATA === "undefined") return;

  // 1. Hydrate Hero Stats
  const statsGrid = document.getElementById("hero-stats-grid");
  if (statsGrid) {
    statsGrid.innerHTML = PORTFOLIO_DATA.heroStats
      .map(
        (stat) => `
        <div class="stat-card">
          <div class="stat-value">${stat.value}</div>
          <div class="stat-label">${stat.label}</div>
        </div>
      `
      )
      .join("");
  }

  // 2. Hydrate About Bio & Traits
  const bioEl = document.getElementById("about-bio-text");
  if (bioEl) {
    bioEl.innerHTML = PORTFOLIO_DATA.profile.bio
      .map((p) => `<p>${p}</p>`)
      .join("");
  }

  const traitsGrid = document.getElementById("about-traits-grid");
  if (traitsGrid) {
    traitsGrid.innerHTML = PORTFOLIO_DATA.traits
      .map(
        (t) => `
        <div class="trait-card">
          <span>${t.title}</span>
          ${t.desc}
        </div>
      `
      )
      .join("");
  }

  // 3. Hydrate Skills Tabs & Grid (with direct proof links)
  const skillsTabsEl = document.getElementById("skills-tabs");
  const skillsContainerEl = document.getElementById("skills-category-container");

  if (skillsTabsEl && skillsContainerEl) {
    const allSkills = PORTFOLIO_DATA.skillCategories
      .filter((c) => c.id !== "all")
      .flatMap((c) => c.skills);

    const categories = PORTFOLIO_DATA.skillCategories.map((c) =>
      c.id === "all" ? { ...c, skills: allSkills } : c
    );

    skillsTabsEl.innerHTML = categories
      .map(
        (cat, idx) => `
        <button class="skill-tab ${idx === 0 ? "active" : ""}" data-cat="${cat.id}">
          ${cat.label}
        </button>
      `
      )
      .join("");

    skillsContainerEl.innerHTML = categories
      .map(
        (cat, idx) => `
        <div class="skills-category ${idx === 0 ? "active" : ""}" id="cat-${cat.id}">
          <div class="skills-grid">
            ${cat.skills
              .map(
                (skill) => `
                <div class="skill-card">
                  <div class="skill-card-top">
                    <span class="skill-name">${skill.name}</span>
                    <span class="skill-level ${skill.level}">${skill.levelLabel}</span>
                  </div>
                  <div class="skill-bar">
                    <div class="skill-bar-fill" data-percent="${skill.percent}"></div>
                  </div>
                  <p class="skill-desc">${skill.desc}</p>
                  ${
                    skill.proofs && skill.proofs.length
                      ? `<div class="skill-proof-links">
                          ${skill.proofs
                            .map(
                              (p) =>
                                `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="skill-proof-link">${p.label} ↗</a>`
                            )
                            .join("")}
                        </div>`
                      : ""
                  }
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    const animateSkillBars = (container) => {
      container.querySelectorAll(".skill-bar-fill").forEach((bar) => {
        const pct = bar.getAttribute("data-percent");
        requestAnimationFrame(() => {
          bar.style.width = `${pct}%`;
        });
      });
    };

    const activeCat = skillsContainerEl.querySelector(".skills-category.active");
    if (activeCat) {
      setTimeout(() => animateSkillBars(activeCat), 200);
    }

    skillsTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".skill-tab");
      if (!btn) return;
      const targetId = btn.getAttribute("data-cat");

      skillsTabsEl.querySelectorAll(".skill-tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");

      skillsContainerEl.querySelectorAll(".skills-category").forEach((catEl) => {
        catEl.classList.remove("active");
        catEl.querySelectorAll(".skill-bar-fill").forEach((b) => (b.style.width = "0%"));
      });

      const nextCat = document.getElementById(`cat-${targetId}`);
      if (nextCat) {
        nextCat.classList.add("active");
        setTimeout(() => animateSkillBars(nextCat), 50);
      }
    });
  }

  // 4. Hydrate S&AI Open-Source Contributions
  const contribGrid = document.getElementById("contributions-grid");
  if (contribGrid && PORTFOLIO_DATA.saiContributions) {
    contribGrid.innerHTML = PORTFOLIO_DATA.saiContributions
      .map(
        (pr) => `
        <article class="pr-card">
          <div class="pr-card-top">
            <span class="pr-task-id">${pr.taskId}</span>
            <span class="pr-number">PR ${pr.prNumber} · S-AI-Projects/c</span>
          </div>
          <h3 class="pr-title">${pr.title}</h3>
          <p class="pr-detail"><strong>Changes:</strong> ${pr.changes}</p>
          <p class="pr-detail"><strong>Rationale:</strong> ${pr.rationale}</p>
          <div class="pr-footer">
            <span class="pr-exercise">${pr.exercise}</span>
            <a href="${pr.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View PR ↗</a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 5. Hydrate Projects (with Problem, Architecture, Role & Repo Links)
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.innerHTML = PORTFOLIO_DATA.projects
      .map(
        (proj) => `
        <article class="project-card">
          <div class="project-card-header">
            <div class="project-icon">${proj.icon}</div>
            <span class="project-status ${proj.status}">${proj.statusLabel}</span>
          </div>
          <div class="project-card-body">
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-meta-block"><strong>Problem:</strong> ${proj.problem}</p>
            <p class="project-meta-block"><strong>Architecture:</strong> ${proj.architecture}</p>
            <p class="project-meta-block"><strong>Role:</strong> ${proj.role}</p>
            <div class="project-tags">
              ${proj.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
            </div>
          </div>
          <div class="project-card-footer">
            <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub Repo ↗</a>
            <a href="${proj.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View Live / Docs</a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 6. Hydrate Education & Verified Achievements Timeline
  const timelineEl = document.getElementById("experience-timeline");
  if (timelineEl) {
    timelineEl.innerHTML = PORTFOLIO_DATA.timeline
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="timeline-period">${item.period}</div>
          <h3 class="timeline-title">${item.title}</h3>
          <div class="timeline-org">${item.org}</div>
          <p class="timeline-desc">${item.desc}</p>
          <div class="timeline-tags">
            ${item.tags.map((t) => `<span class="timeline-tag">${t}</span>`).join("")}
          </div>
          ${
            item.proofUrl
              ? `<a href="${item.proofUrl}" target="_blank" rel="noopener noreferrer" class="timeline-proof">${item.proofLabel} ↗</a>`
              : ""
          }
        </div>
      `
      )
      .join("");
  }

  // 7. Navbar scroll & mobile toggle & active section highlighting
  const navbar = document.getElementById("navbar");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }

    const scrollPos = window.scrollY + 120;
    document.querySelectorAll("main section").forEach((sec) => {
      const id = sec.getAttribute("id");
      if (!id) return;
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
    navLinks.forEach((link) => {
      link.addEventListener("click", () => navMenu.classList.remove("open"));
    });
  }

  // 8. Copy Email Button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
        const label = copyEmailBtn.querySelector("span");
        copyEmailBtn.classList.add("copied");
        if (label) label.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.classList.remove("copied");
          if (label) label.textContent = "Copy Email";
        }, 2000);
      } catch {
        window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
      }
    });
  }

  // 9. Contact Form Handler
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");

      const existingMsg = contactForm.querySelector(".form-success");
      if (existingMsg) existingMsg.remove();

      const successBox = document.createElement("div");
      successBox.className = "form-success";
      successBox.innerHTML = `<span>Thanks ${String(name).replace(/</g, "&lt;")}! Your email client is ready to send this to ${PORTFOLIO_DATA.profile.email}.</span>`;
      contactForm.appendChild(successBox);

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`;

      contactForm.reset();
    });
  }

  // 10. Scroll Reveal Animation
  const revealTargets = document.querySelectorAll(
    ".section-header, .feature-box, .pr-card, .project-card, .timeline-item, .contact-info-card, .contact-form"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealTargets.forEach((el) => observer.observe(el));
});
