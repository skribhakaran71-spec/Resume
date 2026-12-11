window.PortfolioDB = {
  defaults: {
    profile: {
      name: 'S KRIBHAKARAN',
      role: 'Business Analyst | Data Analyst | CSBS Student',
      tagline:
        'An enthusiastic Computer Science and Business Systems student passionate about transforming data into meaningful insights, understanding business problems and developing technology-driven solutions.',
      location: 'Dindigul, Tamil Nadu, India',
      email: 'skribhakaran71@gmail.com',
      linkedin: 'https://www.linkedin.com/in/kribh',
      github: 'https://github.com/kribha111',
      resume_url: 'assets/resume/S_Kribhakaran_Resume.pdf',
      about_paragraphs: [
        'I am a B.Tech Computer Science and Business Systems (CSBS) undergraduate at Thiagarajar College of Engineering, Madurai, driven by a strong interest in bridging business strategy and data analytics.',
        'My academic background equips me with a dual perspective—understanding core business operations, marketing, and management principles alongside technical proficiency in programming, databases, and analytical tools.',
        'I thrive on analytical thinking and structured problem-solving, with a keen focus on business intelligence and data-driven decision-making. Always eager to learn and adapt to emerging technologies, I aim to help organizations turn complex datasets into actionable business outcomes.',
      ],
    },
    skills: [
      { category: 'Data Analytics', name: 'Microsoft Excel', level: 88 },
      { category: 'Data Analytics', name: 'Power BI', level: 85 },
      { category: 'Data Analytics', name: 'SQL (Basic)', level: 78 },
      { category: 'Programming', name: 'Python', level: 82 },
      { category: 'Programming', name: 'Java', level: 78 },
      { category: 'Programming', name: 'C++', level: 75 },
      { category: 'Tools & Platforms', name: 'GitHub', level: 85 },
      { category: 'Tools & Platforms', name: 'VS Code', level: 90 },
      { category: 'Tools & Platforms', name: 'Arduino IDE', level: 80 },
      { category: 'Tools & Platforms', name: 'Figma', level: 76 },
      { category: 'Business Skills', name: 'Business Strategy', level: 86 },
      { category: 'Business Skills', name: 'Marketing Management', level: 84 },
      { category: 'Business Skills', name: 'Fundamentals of Management', level: 85 },
      { category: 'Business Skills', name: 'Marketing Research', level: 82 },
      { category: 'Business Skills', name: 'Data-Driven Decision Making', level: 88 },
    ],
    projects: [
      {
        title: 'BANKTWIN',
        subtitle:
          'Digital Twin of Banking Operations for Predictive Decision-Making and Process Optimization',
        description:
          'A digital twin-based banking operations simulation platform designed to analyze customer queues, predict waiting times, monitor counter utilization and optimize banking operations using predictive analytics.',
        technologies: ['Digital Twin', 'Predictive Analytics', 'Simulation', 'Process Optimization'],
        live_demo: 'https://banktwin-digital-twin.vercel.app',
        github: 'https://github.com/Adithyagowdham/banktwin-digital-twin',
      },
      {
        title: 'Smart Bed Sore Prevention and Alert System',
        subtitle: 'IoT-Based Healthcare Monitoring & Patient Safety Solution',
        description:
          'An IoT-based healthcare monitoring solution using ESP32 and pressure sensors to detect prolonged pressure, monitor patient movement and generate alerts to support bed sore prevention.',
        technologies: ['ESP32', 'FSR Sensor', 'LCD', 'Buzzer', 'IoT'],
      },
      {
        title: 'Smart Parking Management System',
        subtitle: 'Sensor-Based Automated Parking Slot Monitoring',
        description:
          'An intelligent parking management solution designed to monitor parking slot availability, detect occupied and vacant spaces, and improve parking space utilization through sensor-based automation.',
        features: [
          'Real-time parking slot monitoring',
          'Automatic vehicle/slot detection',
          'Available and occupied slot indication',
          'LED-based parking status indicators',
          'Improved parking space management',
        ],
        technologies: ['ESP32 / Arduino', 'Sensors', 'IoT', 'Automation'],
      },
    ],
    education: {
      degree: 'B.Tech – Computer Science and Business Systems (CSBS)',
      institution: 'Thiagarajar College of Engineering, Madurai',
      cgpa: '7.66 / 10',
      location: 'Madurai, Tamil Nadu, India',
    },
    certifications: [
      { title: 'Wadhwani Foundation – Life Skills (Jeevan Kaushal) 2.0', issuer: 'Wadhwani Foundation', category: 'Professional & Soft Skills' },
      { title: 'NCC B Certificate', issuer: 'National Cadet Corps (NCC)', category: 'Discipline & Leadership' },
      { title: 'Data-Driven Decision Making and Generating Insights', issuer: 'Analytics & Decision Science', category: 'Data & Business Analytics' },
    ],
    leadership: [
      { role: 'Brand Ambassador (CSBS)', organization: 'Student Council', description: 'Represented the CSBS department in student council initiatives, fostering cross-departmental communication and event coordination.' },
      { role: 'Office Bearer', organization: 'IoT Club', description: 'Coordinated technical workshops, hands-on hardware sessions, and collaborative student projects.' },
      { role: 'Office Bearer', organization: 'CSBSA (Computer Science and Business Systems Association)', description: 'Organized departmental events, knowledge-sharing sessions, and peer-learning activities.' },
      { role: 'Cadet', organization: 'National Cadet Corps (NCC)', description: 'Developed discipline, teamwork, resilience, and leadership through structured training and camps.' },
      { role: 'Player', organization: 'Table Tennis', description: 'Practiced focus, agility, and sportsmanship through regular competitive and recreational play.' },
    ],
  },

  async fetchAll() {
    const db = window.supabaseClient;
    if (!db) return this.defaults;

    const [p, s, pr, e, c, l] = await Promise.all([
      db.from('portfolio_profile').select('*').eq('id', 1).maybeSingle(),
      db.from('skills').select('*').order('sort_order', { ascending: true }),
      db.from('projects').select('*').order('sort_order', { ascending: true }),
      db.from('education').select('*').eq('id', 1).maybeSingle(),
      db.from('certifications').select('*').order('sort_order', { ascending: true }),
      db.from('leadership').select('*').order('sort_order', { ascending: true }),
    ]);

    return {
      profile: p.data || this.defaults.profile,
      skills: s.data && s.data.length ? s.data : this.defaults.skills,
      projects: pr.data && pr.data.length ? pr.data : this.defaults.projects,
      education: e.data || this.defaults.education,
      certifications: c.data && c.data.length ? c.data : this.defaults.certifications,
      leadership: l.data && l.data.length ? l.data : this.defaults.leadership,
    };
  },

  async saveContactMessage(payload) {
    if (!window.supabaseClient) return;
    const { error } = await window.supabaseClient.from('contact_messages').insert([payload]);
    if (error) throw error;
  },

  async uploadFile(folder, file) {
    if (!window.supabaseClient) throw new Error('Supabase not configured');
    const path = `${folder}/${Date.now()}-${file.name}`;
    const { error } = await window.supabaseClient.storage
      .from('portfolio-assets')
      .upload(path, file, { upsert: true });
    if (error) throw error;
    const { data } = window.supabaseClient.storage
      .from('portfolio-assets')
      .getPublicUrl(path);
    return data.publicUrl;
  },
};
