window.PortfolioApp = {
  data: null,

  async init() {
    document.getElementById('year').textContent = new Date().getFullYear();
    this.setupNavigation();
    this.setupContactForm();
    await this.loadAndRender();
  },

  async loadAndRender() {
    this.data = await window.PortfolioDB.fetchAll();
    this.renderProfile(this.data.profile);
    this.renderAbout(this.data.profile.about_paragraphs || []);
    this.renderSkills(this.data.skills || []);
    this.renderProjects(this.data.projects || []);
    this.renderEducation(this.data.education);
    this.renderCertifications(this.data.certifications || []);
    this.renderLeadership(this.data.leadership || []);
    if (window.PortfolioAdmin) {
      window.PortfolioAdmin.renderControls();
    }
  },

  setupNavigation() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    window.addEventListener(
      'scroll',
      () => {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
      },
      { passive: true }
    );
  },

  renderProfile(p) {
    document.getElementById('heroName').textContent = p.name;
    document.getElementById('heroRole').textContent = p.role;
    document.getElementById('heroTagline').textContent = p.tagline;
    document.getElementById('resumeDownloadLink').href =
      p.resume_url || 'assets/resume/S_Kribhakaran_Resume.pdf';

    const emailLink = document.getElementById('contactEmailLink');
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;
    document.getElementById('contactLocation').textContent = p.location;

    const li = document.getElementById('contactLinkedinLink');
    li.href = p.linkedin;
    const gh = document.getElementById('contactGithubLink');
    gh.href = p.github;
  },

  renderAbout(paragraphs) {
    const container = document.getElementById('aboutContent');
    container.innerHTML = paragraphs
      .map((p) => `<p style="color: var(--text-secondary);">${p}</p>`)
      .join('');
  },

  renderSkills(skills) {
    const grouped = skills.reduce((acc, s) => {
      acc[s.category] = acc[s.category] || [];
      acc[s.category].push(s);
      return acc;
    }, {});

    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = Object.entries(grouped)
      .map(
        ([category, list]) => `
        <div class="glass-card card-pad">
          <h3 style="margin-bottom: 18px;">${category}</h3>
          <div style="display: grid; gap: 14px;">
            ${list
              .map(
                (s) => `
              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.875rem;">
                  <span>${s.name}</span>
                  <span style="color: var(--text-muted);">${s.level}%</span>
                </div>
                <div class="skill-bar-bg">
                  <div class="skill-bar-fill" style="width: ${s.level}%;"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `
      )
      .join('');
  },

  renderProjects(projects) {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = projects
      .map(
        (p) => `
      <article class="glass-card card-pad" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          ${p.image_url ? `<img src="${p.image_url}" alt="${p.title}" class="project-img" loading="lazy" />` : ''}
          <h3 style="font-size: 1.35rem;">${p.title}</h3>
          ${p.subtitle ? `<p style="color: #a5b4fc; font-size: 0.875rem; margin-top: 4px;">${p.subtitle}</p>` : ''}
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 12px;">${p.description}</p>
          ${
            p.features && p.features.length
              ? `<ul style="margin-top: 12px; padding-left: 18px; color: var(--text-secondary); font-size: 0.85rem;">
                  ${p.features.map((f) => `<li>${f}</li>`).join('')}
                </ul>`
              : ''
          }
          <div style="margin-top: 14px;">
            ${(p.technologies || []).map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
        ${
          p.live_demo || p.github
            ? `<div class="btn-group" style="margin-top: 20px;">
                ${p.live_demo ? `<a href="${p.live_demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 8px 14px; font-size: 0.8rem;">Live Demo</a>` : ''}
                ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 8px 14px; font-size: 0.8rem;">GitHub</a>` : ''}
              </div>`
            : ''
        }
      </article>
    `
      )
      .join('');
  },

  renderEducation(edu) {
    document.getElementById('eduDegree').textContent = edu.degree;
    document.getElementById('eduInstitution').textContent = edu.institution;
    document.getElementById('eduCgpa').textContent = `CGPA: ${edu.cgpa}`;
    document.getElementById('snapshotCgpa').textContent = edu.cgpa;
    document.getElementById('eduLocation').textContent = edu.location;
  },

  renderCertifications(certs) {
    const list = document.getElementById('certsList');
    list.innerHTML = certs
      .map(
        (c) => `
      <div class="glass-card" style="padding: 14px; background: rgba(15, 23, 42, 0.7);">
        <span class="tag" style="margin: 0 0 6px 0;">${c.category}</span>
        <h4 style="font-size: 0.95rem;">${c.title}</h4>
        <p style="font-size: 0.8rem; color: var(--text-muted);">${c.issuer}</p>
      </div>
    `
      )
      .join('');
  },

  renderLeadership(items) {
    const grid = document.getElementById('leadershipGrid');
    grid.innerHTML = items
      .map(
        (item) => `
      <div class="glass-card card-pad">
        <p style="font-size: 0.75rem; color: #a5b4fc; font-weight: 600;">${item.role}</p>
        <h3 style="font-size: 1rem; margin-top: 4px;">${item.organization}</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 8px;">${item.description}</p>
      </div>
    `
      )
      .join('');
  },

  setupContactForm() {
    const form = document.getElementById('contactForm');
    const statusBox = document.getElementById('contactStatus');
    const submitBtn = document.getElementById('contactSubmitBtn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitBtn.disabled) return;

      const name = document.getElementById('cName').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const subject = document.getElementById('cSubject').value.trim();
      const message = document.getElementById('cMessage').value.trim();

      if (!name || !email || !subject || !message) {
        statusBox.innerHTML =
          '<div class="alert alert-error">Please fill in all required fields.</div>';
        return;
      }

      if (window.location.protocol === 'file:') {
        statusBox.innerHTML =
          '<div class="alert alert-error">The contact form cannot send from a local HTML file. Open the portfolio through a web server (for example, VS Code Live Server or `python -m http.server`) or use the deployed website.</div>';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      statusBox.innerHTML = '';

      try {
        const res = await fetch('https://formsubmit.co/ajax/skribhakaran71@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: `Portfolio Contact: ${subject}`,
            _template: 'table',
          }),
        });

        const result = await res.json();
        if (
          !res.ok ||
          !result ||
          (result.success !== true && result.success !== 'true')
        ) {
          throw new Error(result.message || 'Failed to send message.');
        }

        let archiveWarning = '';
        if (window.supabaseClient) {
          try {
            await window.PortfolioDB.saveContactMessage({ name, email, subject, message });
          } catch (err) {
            console.error('Message was emailed but could not be saved to Supabase.', err);
            archiveWarning = ' The message could not be saved to the site database.';
          }
        }

        statusBox.innerHTML = '<div class="alert alert-success"></div>';
        statusBox.firstElementChild.textContent =
          `Message accepted. If this is the first submission, check skribhakaran71@gmail.com for FormSubmit's activation email.${archiveWarning}`;
        form.reset();
      } catch (err) {
        statusBox.innerHTML = '<div class="alert alert-error"></div>';
        statusBox.firstElementChild.textContent = err.message || 'Failed to send message.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  },
};

document.addEventListener('DOMContentLoaded', () => {
  window.PortfolioApp.init();
});
