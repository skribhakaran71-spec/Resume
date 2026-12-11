window.PortfolioAdmin = {
  isAdmin: false,
  editMode: false,

  async init() {
    const session = await window.PortfolioAuth.getSession();
    this.isAdmin = Boolean(session);

    const toolbar = document.getElementById('adminToolbar');
    if (!this.isAdmin || !toolbar) return;

    toolbar.style.display = 'flex';

    const toggleBtn = document.getElementById('toggleEditModeBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    toggleBtn.addEventListener('click', () => {
      this.editMode = !this.editMode;
      toggleBtn.textContent = this.editMode ? 'Edit Mode: ON' : 'Edit Mode: OFF';
      toggleBtn.className = this.editMode ? 'btn-edit-on' : 'btn-edit-off';
      this.renderControls();
    });

    logoutBtn.addEventListener('click', async () => {
      await window.PortfolioAuth.signOut();
      this.isAdmin = false;
      this.editMode = false;
      toolbar.style.display = 'none';
      this.renderControls();
    });
  },

  renderControls() {
    const containers = [
      'heroEditContainer',
      'aboutEditContainer',
      'skillsEditContainer',
      'projectsEditContainer',
      'educationEditContainer',
      'certsEditContainer',
      'leadershipEditContainer',
    ];

    containers.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = '';
    });

    if (!this.isAdmin || !this.editMode) return;

    this.mountHeroEdit();
    this.mountAboutEdit();
    this.mountEducationEdit();
  },

  mountHeroEdit() {
    const box = document.getElementById('heroEditContainer');
    const p = window.PortfolioApp.data.profile;
    box.innerHTML = `<button type="button" class="inline-edit-btn" id="editHeroBtn">&#9998; Edit Hero &amp; Resume</button>`;
    document.getElementById('editHeroBtn').addEventListener('click', () => {
      box.innerHTML = `
        <form class="inline-form" id="heroInlineForm">
          <div class="form-group"><label>Name</label><input id="eHeroName" class="form-control" value="${p.name}" /></div>
          <div class="form-group"><label>Role</label><input id="eHeroRole" class="form-control" value="${p.role}" /></div>
          <div class="form-group"><label>Tagline</label><textarea id="eHeroTagline" rows="3" class="form-control">${p.tagline}</textarea></div>
          <div class="form-group"><label>Upload Resume PDF</label><input id="eResumeFile" type="file" accept="application/pdf" class="form-control" /></div>
          <div class="btn-group" style="margin-top: 10px;">
            <button type="submit" class="btn btn-primary" style="padding: 8px 14px;">Save</button>
            <button type="button" id="cancelHeroEdit" class="btn btn-secondary" style="padding: 8px 14px;">Cancel</button>
          </div>
        </form>
      `;
      document.getElementById('cancelHeroEdit').addEventListener('click', () => this.renderControls());
      document.getElementById('heroInlineForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!window.supabaseClient) return;
        let resumeUrl = p.resume_url;
        const file = document.getElementById('eResumeFile').files[0];
        if (file) {
          resumeUrl = await window.PortfolioDB.uploadFile('resumes', file);
        }
        await window.supabaseClient.from('portfolio_profile').upsert({
          id: 1,
          name: document.getElementById('eHeroName').value.trim(),
          role: document.getElementById('eHeroRole').value.trim(),
          tagline: document.getElementById('eHeroTagline').value.trim(),
          resume_url: resumeUrl,
          updated_at: new Date().toISOString(),
        });
        await window.PortfolioApp.loadAndRender();
      });
    });
  },

  mountAboutEdit() {
    const box = document.getElementById('aboutEditContainer');
    const paragraphs = window.PortfolioApp.data.profile.about_paragraphs || [];
    box.innerHTML = `<button type="button" class="inline-edit-btn" id="editAboutBtn" style="margin: 0 0 14px 0;">&#9998; Edit About Me</button>`;
    document.getElementById('editAboutBtn').addEventListener('click', () => {
      box.innerHTML = `
        <form class="inline-form" id="aboutInlineForm" style="margin-bottom: 16px;">
          <div class="form-group"><label>About Paragraphs (separate with blank line)</label><textarea id="eAboutText" rows="5" class="form-control">${paragraphs.join('\n\n')}</textarea></div>
          <div class="btn-group" style="margin-top: 10px;">
            <button type="submit" class="btn btn-primary" style="padding: 8px 14px;">Save</button>
            <button type="button" id="cancelAboutEdit" class="btn btn-secondary" style="padding: 8px 14px;">Cancel</button>
          </div>
        </form>
      `;
      document.getElementById('cancelAboutEdit').addEventListener('click', () => this.renderControls());
      document.getElementById('aboutInlineForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!window.supabaseClient) return;
        const updated = document.getElementById('eAboutText').value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
        await window.supabaseClient.from('portfolio_profile').upsert({
          id: 1,
          about_paragraphs: updated,
          updated_at: new Date().toISOString(),
        });
        await window.PortfolioApp.loadAndRender();
      });
    });
  },

  mountEducationEdit() {
    const box = document.getElementById('educationEditContainer');
    const edu = window.PortfolioApp.data.education;
    box.innerHTML = `<button type="button" class="inline-edit-btn" id="editEduBtn" style="margin: 0 0 12px 0;">&#9998; Edit Education</button>`;
    document.getElementById('editEduBtn').addEventListener('click', () => {
      box.innerHTML = `
        <form class="inline-form" id="eduInlineForm" style="margin-bottom: 14px;">
          <div class="form-group"><label>Degree</label><input id="eEduDegree" class="form-control" value="${edu.degree}" /></div>
          <div class="form-group"><label>Institution</label><input id="eEduInst" class="form-control" value="${edu.institution}" /></div>
          <div class="form-group"><label>CGPA</label><input id="eEduCgpa" class="form-control" value="${edu.cgpa}" /></div>
          <div class="btn-group" style="margin-top: 10px;">
            <button type="submit" class="btn btn-primary" style="padding: 8px 14px;">Save</button>
            <button type="button" id="cancelEduEdit" class="btn btn-secondary" style="padding: 8px 14px;">Cancel</button>
          </div>
        </form>
      `;
      document.getElementById('cancelEduEdit').addEventListener('click', () => this.renderControls());
      document.getElementById('eduInlineForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!window.supabaseClient) return;
        await window.supabaseClient.from('education').upsert({
          id: 1,
          degree: document.getElementById('eEduDegree').value.trim(),
          institution: document.getElementById('eEduInst').value.trim(),
          cgpa: document.getElementById('eEduCgpa').value.trim(),
          location: edu.location,
          updated_at: new Date().toISOString(),
        });
        await window.PortfolioApp.loadAndRender();
      });
    });
  },
};

document.addEventListener('DOMContentLoaded', () => {
  window.PortfolioAdmin.init();
});
