

/* ── Job Data ── */
let jobsData = [
  {
    id: 1, company: "Mobile First Corp", position: "React Native Developer",
    location: "Remote", type: "Full-time", salary: "$80,000 – $110,000",
    description: "Build cross-platform mobile applications using React Native. Work on products used by millions worldwide.",
    status: "not-applied"
  },
  {
    id: 2, company: "WebFlow Agency", position: "Web Designer & Developer",
    location: "Los Angeles, CA", type: "Part-time", salary: "$80,000 – $120,000",
    description: "Create stunning web experiences for high-profile clients. Strong portfolio and modern web design trends required.",
    status: "not-applied"
  },
  {
    id: 3, company: "DataViz Solutions", position: "Data Visualization Specialist",
    location: "Boston, MA", type: "Full-time", salary: "$105,000 – $145,000",
    description: "Transform complex data into compelling visualizations using D3.js, React, and strong analytical thinking.",
    status: "not-applied"
  },
  {
    id: 4, company: "CloudFirst Inc", position: "Backend Developer",
    location: "Seattle, WA", type: "Full-time", salary: "$140,000 – $190,000",
    description: "Design and maintain scalable backend systems using Python and AWS. DevOps practices and cloud infrastructure experience valued.",
    status: "not-applied"
  },
  {
    id: 5, company: "Innovation Labs", position: "UI/UX Engineer",
    location: "Austin, TX", type: "Full-time", salary: "$110,000 – $150,000",
    description: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.",
    status: "not-applied"
  },
  {
    id: 6, company: "MegaCorp Solutions", position: "JavaScript Developer",
    location: "New York, NY", type: "Full-time", salary: "$120,000 – $170,000",
    description: "Build enterprise applications with JavaScript and modern frameworks. Competitive compensation, health insurance, and professional growth.",
    status: "not-applied"
  },
  {
    id: 7, company: "StartupXYZ", position: "Full-Stack Engineer",
    location: "Remote", type: "Full-time", salary: "$100,000 – $160,000",
    description: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.",
    status: "not-applied"
  },
  {
    id: 8, company: "TechCorp Industries", position: "Senior Frontend Developer",
    location: "San Francisco, CA", type: "Full-time", salary: "$150,000 – $195,000",
    description: "Build scalable web applications using React and TypeScript with a talented team on cutting-edge projects.",
    status: "not-applied"
  }
];

let activeTab = "all";
let nextId = jobsData.length + 1;

/* ── Helpers ── */
function getStatusLabel(s) {
  if (s === "interview") return "Interview";
  if (s === "rejected")  return "Rejected";
  return "Not Applied";
}

function getStatusDot(s) {
  if (s === "interview") return "●";
  if (s === "rejected")  return "✕";
  return "○";
}

function showToast(msg, icon = "✅") {
  const existing = document.querySelector(".toast-msg");
  if (existing) existing.remove();

  const el = document.createElement("div");
  el.className = "toast-msg";
  el.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

/* ── Dashboard Counters ── */
function updateDashboard() {
  const interview = jobsData.filter(j => j.status === "interview").length;
  const rejected  = jobsData.filter(j => j.status === "rejected").length;
  const total     = jobsData.length;

  document.getElementById("count-total").textContent     = total;
  document.getElementById("count-interview").textContent = interview;
  document.getElementById("count-rejected").textContent  = rejected;

  let visible;
  if (activeTab === "all")            visible = total;
  else if (activeTab === "interview") visible = interview;
  else                                visible = rejected;

  const badge = document.getElementById("jobs-count-badge");
  badge.textContent = visible + (visible === 1 ? " job" : " jobs");
}

/* ── Render Cards ── */
function renderCards() {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  let jobs;
  if (activeTab === "all")            jobs = jobsData;
  else if (activeTab === "interview") jobs = jobsData.filter(j => j.status === "interview");
  else                                jobs = jobsData.filter(j => j.status === "rejected");

  if (jobs.length === 0) {
    const icons  = { interview: "🤝", rejected: "❌", all: "📋" };
    const titles = {
      interview: "No interviews scheduled yet",
      rejected:  "No rejections recorded yet",
      all:       "No jobs added yet"
    };
    const subs = {
      interview: "Click Interview on any job card to track it here.",
      rejected:  "Click Rejected on any job card to track it here.",
      all:       'Click "Add Job" in the navbar to get started.'
    };
    container.innerHTML = `
      <div class="empty-state">
        <div class="text-5xl mb-4 opacity-40">${icons[activeTab]}</div>
        <p class="font-extrabold text-base mb-1" style="font-family:'Syne',sans-serif">${titles[activeTab]}</p>
        <p class="text-sm text-base-content/40">${subs[activeTab]}</p>
      </div>`;
    updateDashboard();
    return;
  }

  jobs.forEach((job, i) => {
    const card = document.createElement("div");
    card.className = "job-card card bg-base-100 border border-base-content/10 shadow-md";
    card.style.animationDelay = (i * 0.05) + "s";
    card.dataset.id = job.id;

    const isInterview = job.status === "interview";
    const isRejected  = job.status === "rejected";

    card.innerHTML = `
      <div class="card-body p-5 flex flex-col gap-3">

        <!-- Top row: company + delete -->
        <div class="flex justify-between items-start gap-2">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-primary">${job.company}</p>
            <p class="font-semibold text-base leading-tight mt-0.5">${job.position}</p>
          </div>
          <button class="delete-btn" title="Remove" onclick="deleteJob(${job.id})">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>

        <!-- Badges -->
        <div class="flex flex-wrap gap-2">
          <span class="badge badge-ghost text-xs font-semibold">📍 ${job.location}</span>
          <span class="badge badge-ghost badge-outline text-xs font-semibold text-primary border-primary/30">⚡ ${job.type}</span>
          <span class="badge text-xs font-semibold bg-success/10 text-success border border-success/25">💰 ${job.salary}</span>
        </div>

        <!-- Description -->
        <p class="text-sm text-base-content/50 leading-relaxed">${job.description}</p>

        <!-- Status badge -->
        <span class="status-badge status-${job.status === 'not-applied' ? 'not-applied' : job.status}
          inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full w-fit">
          ${getStatusDot(job.status)} ${getStatusLabel(job.status)}
        </span>

        <!-- Action buttons -->
        <div class="flex gap-2 mt-1">
          <button class="btn-interview-action ${isInterview ? 'active' : ''}"
            onclick="setStatus(${job.id}, 'interview')">✓ Interview</button>
          <button class="btn-rejected-action ${isRejected ? 'active' : ''}"
            onclick="setStatus(${job.id}, 'rejected')">✕ Rejected</button>
        </div>

      </div>`;

    container.appendChild(card);
  });

  updateDashboard();
}

/* ── Actions ── */
function setStatus(id, status) {
  const job = jobsData.find(j => j.id === id);
  if (!job) return;
  const prev = job.status;
  job.status = (job.status === status) ? "not-applied" : status;

  const msgs = {
    interview: "Marked as Interview 🤝",
    rejected:  "Marked as Rejected ❌",
    "not-applied": "Status cleared"
  };
  showToast(msgs[job.status]);
  renderCards();
}

function deleteJob(id) {
  const idx = jobsData.findIndex(j => j.id === id);
  if (idx === -1) return;
  jobsData.splice(idx, 1);
  showToast("Job removed", "🗑️");
  renderCards();
}

/* ── Add Job ── */
function addJob() {
  const company  = document.getElementById("input-company").value.trim();
  const position = document.getElementById("input-position").value.trim();
  const location = document.getElementById("input-location").value.trim();
  const type     = document.getElementById("input-type").value;
  const salary   = document.getElementById("input-salary").value.trim();
  const desc     = document.getElementById("input-desc").value.trim();

  if (!company || !position) {
    showToast("Company and Position are required", "⚠️");
    return;
  }

  jobsData.push({
    id: nextId++,
    company, position,
    location: location || "N/A",
    type,
    salary: salary || "Not specified",
    description: desc || "No description provided.",
    status: "not-applied"
  });

  // Clear inputs
  ["input-company","input-position","input-location","input-salary","input-desc"]
    .forEach(id => document.getElementById(id).value = "");
  document.getElementById("input-type").selectedIndex = 0;

  document.getElementById("add_modal").close();
  showToast(`"${position}" added!`, "🎉");

  // Switch to All tab so user can see the new card
  switchTab("all");
}

/* ── Tabs ── */
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll(".tab").forEach(btn => {
    btn.classList.toggle("tab-active", btn.dataset.tab === tab);
  });
  renderCards();
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

/* ── Init ── */
renderCards();
