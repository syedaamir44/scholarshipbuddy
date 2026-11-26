  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

  // Smooth-scroll buttons (non-anchor elements)
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.scroll);
      if(target) target.scrollIntoView({behavior:'smooth'});
      navLinks.classList.remove('open');
    });
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ---- Opportunity data ----
  const OPPS = [
    {tier:'national', disc:'engineering', type:'scholarship', title:'National Merit Scholarship for UG Engineering', provider:'Ministry of Education, GoI', amount:'₹75,000/yr', deadline:'18 days', match:'96% match', desc:'Merit-and-income-based scholarship for undergraduate engineering students across India. Renewable annually if academic standing is maintained.'},
    {tier:'national', disc:'medicine', type:'scholarship', title:'State Health Sciences Merit-cum-Means Award', provider:'Karnataka State Govt.', amount:'₹1,20,000/yr', deadline:'27 days', match:'88% match', desc:"State-funded award for medical undergraduates from low-income households, disbursed directly to the student's bank account each semester."},
    {tier:'national', disc:'arts', type:'grant', title:'Cultural Heritage Research Grant', provider:'Sahitya Foundation Trust', amount:'₹2,00,000', deadline:'41 days', match:'74% match', desc:'One-time research grant for postgraduate students studying regional languages, folk art, or cultural preservation.'},
    {tier:'national', disc:'engineering', type:'internship', title:'DBT-Funded Summer Research Internship', provider:'IISc Bengaluru', amount:'₹15,000/mo', deadline:'9 days', match:'91% match', desc:'Eight-week hands-on research internship in biotechnology and applied sciences labs, stipend paid monthly.'},
    {tier:'national', disc:'research', type:'grant', title:'Early Career Research Award', provider:'SERB, Dept. of Science &amp; Tech', amount:'Up to ₹35L', deadline:'52 days', match:'69% match', desc:'Multi-year research funding for early-career PhD holders setting up an independent research programme in India.'},
    {tier:'national', disc:'engineering', type:'loan', title:'Collateral-Free Education Loan — Tech UG/PG', provider:'Canara Bank Partner Desk', amount:'Up to ₹20L', deadline:'Rolling', match:'—', desc:'No-collateral education loan for technology degrees at recognised institutions, with a moratorium period until course completion.'},
    {tier:'global', disc:'research', type:'fellowship', title:'DAAD WISE Research Internship', provider:'DAAD, Germany', amount:'€900/mo + travel', deadline:'23 days', match:'93% match', desc:'Summer research placement in German engineering and science labs for Indian undergraduates, includes travel grant and monthly stipend.'},
    {tier:'global', disc:'arts', type:'fellowship', title:"Fulbright-Nehru Master's Fellowship", provider:'United States-India Ed. Fdn.', amount:'Fully funded', deadline:'18 days', match:'85% match', desc:"Fully funded master's fellowship covering tuition, living costs, airfare and health insurance for study in the United States."},
    {tier:'global', disc:'medicine', type:'grant', title:'Wellcome Trust Global Health Grant', provider:'Wellcome Trust, UK', amount:'£10,000–£50,000', deadline:'60 days', match:'71% match', desc:'Research funding for early-career global health researchers working on public health challenges relevant to low- and middle-income countries.'},
    {tier:'global', disc:'engineering', type:'scholarship', title:'Chevening Scholarship — STEM Track', provider:'UK Government', amount:'Fully funded', deadline:'35 days', match:'82% match', desc:"Fully funded one-year master's scholarship in the UK for future STEM leaders, including a dedicated leadership and networking programme."},
    {tier:'global', disc:'research', type:'fellowship', title:'Erasmus Mundus Joint Master Degree', provider:'European Commission', amount:'€1,400/mo + tuition', deadline:'44 days', match:'78% match', desc:"Two-year joint master's programme delivered across at least two European universities, with a monthly living allowance."},
    {tier:'global', disc:'engineering', type:'internship', title:'Google Summer Research Internship', provider:'Google APAC', amount:'Paid + relocation', deadline:'12 days', match:'89% match', desc:'Twelve-week paid research internship with a Google engineering team, including relocation support for eligible candidates.'},
  ];

  const grid = document.getElementById('oppGrid');
  let activeTier = 'all';
  let activeChip = 'all';

  function render(){
    grid.innerHTML = '';
    const filtered = OPPS.filter(o =>
      (activeTier === 'all' || o.tier === activeTier) &&
      (activeChip === 'all' || o.disc === activeChip)
    );
    if(filtered.length === 0){
      grid.innerHTML = '<p style="color:var(--muted); font-size:0.9rem;">No listings match this filter yet — try widening your search.</p>';
      return;
    }
    filtered.forEach((o, i) => {
      const card = document.createElement('div');
      card.className = 'opp-card';
      card.innerHTML = `
        <div class="opp-top">
          <span class="badge ${o.type}">${o.type}</span>
          <span class="match-tag">${o.match}</span>
        </div>
        <h4>${o.title}</h4>
        <div class="provider">${o.provider} · ${o.tier === 'national' ? 'India' : 'Global'}</div>
        <div class="opp-meta">
          <span class="amt">${o.amount}</span>
          <span>${o.deadline === 'Rolling' ? 'Rolling' : 'Closes in ' + o.deadline}</span>
        </div>
        <button class="apply" data-opp-index="${OPPS.indexOf(o)}">View &amp; Apply</button>
      `;
      grid.appendChild(card);
    });
    grid.querySelectorAll('.apply').forEach(btn => {
      btn.addEventListener('click', () => {
        const o = OPPS[btn.dataset.oppIndex];
        openModal(`
          <span class="tag">${o.type} · ${o.tier === 'national' ? 'India' : 'Global'}</span>
          <h3>${o.title}</h3>
          <p><b>Provider:</b> ${o.provider}</p>
          <p>${o.desc}</p>
          <p><b>Funding:</b> ${o.amount} &nbsp;·&nbsp; <b>Deadline:</b> ${o.deadline === 'Rolling' ? 'Rolling, no fixed date' : 'Closes in ' + o.deadline}</p>
          <button class="btn btn-primary" style="margin-top:14px;" data-lead-inline="${o.title}">Get help applying</button>
        `);
        const b = modalContent.querySelector('[data-lead-inline]');
        if(b) b.addEventListener('click', () => { closeModal(); openLead('Apply: ' + b.dataset.leadInline); });
      });
    });
  }

  document.querySelectorAll('.tier-tab[data-tier]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tier-tab[data-tier]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTier = btn.dataset.tier;
      render();
    });
  });
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeChip = btn.dataset.chip;
      render();
    });
  });
  render();

  // Journey reveal on scroll
  const steps = document.querySelectorAll('.journey-step');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        const el = entry.target;
        const delay = Array.from(steps).indexOf(el) * 120;
        setTimeout(() => el.classList.add('in'), delay);
        io.unobserve(el);
      }
    });
  }, {threshold:0.25});
  steps.forEach(s => io.observe(s));

  // ---- Modal system ----
  const MODALS = {
    'parent-safety': `
      <span class="tag">For parents</span>
      <h3>Is this safe for my child's documents?</h3>
      <p>Every document — marksheets, income certificates, ID proof — is encrypted in storage and only ever shared with a provider your child chooses to apply to.</p>
      <ul>
        <li>Documents are never sold or used for advertising.</li>
        <li>Only the specific provider your child applies to can view the specific documents attached to that application.</li>
        <li>You can ask your child to remove any document from their vault at any time.</li>
      </ul>
      <div class="cta-line">Have a specific concern? Use "Talk to us" in the footer and we'll answer directly.</div>
    `,
    'parent-fees': `
      <span class="tag">For parents</span>
      <h3>Are there any hidden fees?</h3>
      <p>No. Creating a profile, searching, matching, and applying to any listed scholarship, fellowship, grant, or internship is free for students.</p>
      <p>If any provider on the platform ever asks your child to pay a "processing fee" or "registration fee" to apply, that is against our policy — please report it immediately so we can suspend that listing.</p>
      <div class="cta-line">Loan products are the one category involving money changing hands — and even there, we only show comparisons. You choose the bank, not us.</div>
    `,
    contact: `
      <span class="tag">Contact</span>
      <h3>Talk to us</h3>
      <p>Leave your name and mobile number and our team will call you back. Students, parents and scholarship providers can all reach us this way.</p>
      <p>We're based in Bengaluru, Karnataka, India.</p>
      <button class="btn btn-primary" data-lead-inline="Contact">Request a call back</button>
    `,
    'post-listing': `
      <span class="tag">For providers</span>
      <h3>Post a scholarship</h3>
      <p>Providers go through a short verification step before any listing goes live:</p>
      <ul>
        <li>Submit organisation registration documents for KYC review.</li>
        <li>Define eligibility criteria, funding amount, and required documents.</li>
        <li>Our verification team reviews the listing before it's published to students.</li>
        <li>After launch, you manage applicants and log disbursements directly from the Provider Portal.</li>
      </ul>
      <div class="cta-line">In the live product, this button opens the Provider onboarding flow.</div>
    `,
    'trust-score': `
      <span class="tag">For providers</span>
      <h3>How the trust score works</h3>
      <p>A provider's trust score compares how many applications were <b>approved</b> against how many were actually <b>disbursed</b>.</p>
      <p>A provider that approves students but rarely follows through with payment will show a lower score — visible to every student browsing their listings. New providers show as "verified, building history" until there's enough data to score fairly.</p>
    `,
    privacy: `
      <span class="tag">Platform</span>
      <h3>Security &amp; privacy</h3>
      <p>Sensitive documents and financial details are encrypted both in transit and at rest. Access to any student's documents is restricted to that student and the specific provider they've applied to.</p>
      <ul>
        <li>Multi-factor authentication for provider and admin accounts.</li>
        <li>Time-limited, single-use links for every document download.</li>
        <li>Regular independent security review of the platform.</li>
      </ul>
    `,
    dpdp: `
      <span class="tag">Platform</span>
      <h3>Data protection (DPDP)</h3>
      <p>Personal and financial data is handled in line with India's Digital Personal Data Protection Act, and equivalent protections such as GDPR for applicants outside India.</p>
      <ul>
        <li>Data is collected only for eligibility-matching and application purposes.</li>
        <li>Students can request a copy of their data, or request deletion, at any time.</li>
        <li>Data is never sold to third parties, including advertisers.</li>
      </ul>
    `,
    mentors: `
      <span class="tag">Guidance</span>
      <h3>Mentorship</h3>
      <p>Mentors are tagged by what they actually help with — SOP review, interview prep, or education-loan guidance — and rated by the students they've worked with.</p>
      <div class="cta-line">In the live product, this opens a bookable list of mentors filtered to your field of study.</div>
    `,
    loans: `
      <span class="tag">Guidance</span>
      <h3>Education Loan Desk</h3>
      <p>Compare partner-bank interest rates, whether collateral is required, and the moratorium period, side by side, before submitting any inquiry.</p>
      <div class="cta-line">In the live product, this opens a comparison table you can filter by loan amount and course type.</div>
    `,
    courses: `
      <span class="tag">Guidance</span>
      <h3>Eligibility-boosting courses</h3>
      <p>Certain scholarships and fellowships require specific skills — like an IELTS score or research methodology experience. Completing a tagged course updates your profile and can unlock new matches.</p>
      <div class="cta-line">In the live product, this opens the course catalogue with eligibility tags shown on each course.</div>
    `,
  };

  const overlay = document.getElementById('modalOverlay');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  function openModal(html){
    modalContent.innerHTML = html;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.modal;
      if(MODALS[key]){
        openModal(MODALS[key]);
        const b = modalContent.querySelector('[data-lead-inline]');
        if(b) b.addEventListener('click', () => { closeModal(); openLead(b.dataset.leadInline); });
      }
    });
  });
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape'){ closeModal(); closeLead(); } });

  // ---- Scholarships by stage (from the original site) ----
  const STAGES = {
    school: [
      { name: "National Merit Scholarship", type: "Merit Based", deadline: "20 Aug" },
      { name: "State Talent Scholarship", type: "Government", deadline: "28 Aug" },
      { name: "Girl Child Education Grant", type: "Scholarships for Girls", deadline: "31 Aug" },
      { name: "Minority School Scholarship", type: "Minority", deadline: "05 Sep" }
    ],
    pre: [
      { name: "PUC Merit Aid", type: "Merit Based", deadline: "22 Aug" },
      { name: "Board Excellence Scholarship", type: "Need Based", deadline: "30 Aug" },
      { name: "SC/ST Pre-University Support", type: "Government", deadline: "04 Sep" },
      { name: "Student Continuation Fund", type: "Need Based", deadline: "10 Sep" }
    ],
    grad: [
      { name: "Future Graduate Grant", type: "Graduate", deadline: "02 Sep" },
      { name: "UG Merit Scholarship", type: "Merit Based", deadline: "08 Sep" },
      { name: "College Fee Support Program", type: "Need Based", deadline: "12 Sep" },
      { name: "Laptop Assistance Scholarship", type: "Government", deadline: "18 Sep" }
    ],
    post: [
      { name: "PG Merit Fellowship", type: "Post Graduate", deadline: "06 Sep" },
      { name: "Research Excellence Scholarship", type: "Research", deadline: "14 Sep" },
      { name: "State PG Support Scheme", type: "Government", deadline: "21 Sep" },
      { name: "Women Postgraduate Grant", type: "Scholarships for Girls", deadline: "25 Sep" }
    ],
    abroad: [
      { name: "Global Study Grant", type: "Abroad", deadline: "11 Sep" },
      { name: "UK Academic Excellence Scholarship", type: "Merit Based", deadline: "19 Sep" },
      { name: "Germany International Aid", type: "Need Based", deadline: "26 Sep" },
      { name: "Canada Student Success Scholarship", type: "Abroad", deadline: "30 Sep" }
    ]
  };
  const stageList = document.getElementById('stageList');
  function renderStage(key){
    stageList.innerHTML = STAGES[key].map(i => `
      <li><div><div class="n">${i.name}</div><div class="t">Type: ${i.type}</div></div><span class="d">${i.deadline}</span></li>`).join('');
  }
  document.querySelectorAll('.stage-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.stage-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderStage(btn.dataset.stage);
    });
  });
  renderStage('school');

  // ---- Events (past events hide themselves) ----
  const EVENTS = [
    { date: "2026-05-15T18:00:00+05:30", label: "15 May 2026 | 6:00 PM", title: "How to Apply for Government Scholarships" },
    { date: "2026-05-20T17:00:00+05:30", label: "20 May 2026 | 5:00 PM", title: "Abroad Scholarship Funding Strategies" },
  ];
  const eventsGrid = document.getElementById('eventsGrid');
  const upcoming = EVENTS.filter(e => new Date(e.date) > new Date());
  eventsGrid.innerHTML = upcoming.length
    ? upcoming.map(e => `<article class="event-card"><div class="when">${e.label}</div><h4>${e.title}</h4></article>`).join('')
    : '<div class="events-empty">New sessions on government and abroad scholarships are being planned. Register below and we will tell you the date of the next one.</div>';

  // ---- Lead capture -> Supabase ----
  const SUPABASE_URL = 'https://poxdogbtrhebpfzxhlvy.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_z_RbpFesjP6g9bfjXvi75A_50N31XOF';
  const leadOverlay = document.getElementById('leadOverlay');
  const leadModalForm = document.getElementById('leadModalForm');
  const leadFormHTML = leadModalForm.innerHTML;

  function openLead(source){
    leadModalForm.innerHTML = leadFormHTML;
    leadModalForm.dataset.source = source || 'CTA';
    leadOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    navLinks.classList.remove('open');
    setTimeout(() => { const f = leadModalForm.querySelector('input[name=name]'); if(f) f.focus(); }, 50);
  }
  function closeLead(){
    leadOverlay.classList.remove('open');
    if(!overlay.classList.contains('open')) document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-lead]').forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); openLead(el.dataset.lead); }));
  document.getElementById('leadClose').addEventListener('click', closeLead);
  leadOverlay.addEventListener('click', (e) => { if(e.target === leadOverlay) closeLead(); });

  document.querySelectorAll('.lead-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const btn = form.querySelector('button[type=submit]');
      const v = n => (form.elements[n] && form.elements[n].value || '').trim();
      const name = v('name'), mobile = v('mobile').replace(/[\s-]/g, ''), email = v('email');
      msg.className = 'form-msg';
      if(!name){ msg.textContent = 'Please enter the student name.'; msg.classList.add('err'); return; }
      if(!/^(\+91)?[6-9]\d{9}$/.test(mobile)){ msg.textContent = 'Please enter a valid 10-digit mobile number.'; msg.classList.add('err'); return; }
      if(email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ msg.textContent = 'Please check the email address.'; msg.classList.add('err'); return; }
      const payload = {
        name, mobile,
        email: email || null,
        stage: v('stage') || null,
        city: v('city') || null,
        need: v('need') || null,
        source: (form.dataset.source || 'CTA').slice(0, 100),
        page: location.href.slice(0, 300)
      };
      btn.disabled = true; msg.textContent = 'Sending…';
      try{
        const res = await fetch(SUPABASE_URL + '/rest/v1/scholarshipbuddy_leads', {
          method: 'POST',
          headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify(payload)
        });
        if(!res.ok) throw new Error('HTTP ' + res.status);
        const safeName = name.replace(/[<>&"]/g, '');
        form.innerHTML = '<div class="form-done"><div class="tick">✓</div><h4>Thank you, ' + safeName + '!</h4><p>Our scholarship expert will call you on ' + mobile.replace(/[^0-9+]/g, '') + ' soon.</p></div>';
      }catch(err){
        btn.disabled = false;
        msg.textContent = 'Something went wrong. Please try again in a minute.';
        msg.classList.add('err');
      }
    });
  });

