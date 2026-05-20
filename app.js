const conceptContent = {
  generate: {
    kicker: "Starting projection",
    title: "Start from something credible, not a blank workbook.",
    body:
      "Eligible projects receive a system-generated or system-assisted monthly billing forecast when enough project data is available. Early placeholders are clearly labeled, and detailed forecasts can be seeded from the selected Ediphi estimate.",
    points: [
      "Project attributes support early placeholder projections.",
      "Ediphi estimate versions seed bid-package-level detail.",
      "AI, historical patterns, standard curves, and rules can assist without becoming authoritative.",
    ],
    signals: [
      ["Trust signal", "System-generated and needs review"],
      ["Fallback", "Standard curves and manual dates"],
      ["Open decision", "Qualifying project threshold"],
    ],
  },
  refine: {
    kicker: "Forecast refinement",
    title: "Let project teams add the knowledge source systems do not have.",
    body:
      "PMs, PXs, Project Controls, and Project Accountants can refine monthly forecast values by bid package, apply schedule-driven distributions, and adjust future months while preserving the planning layer in the Hub.",
    points: [
      "Bid packages become the primary planning structure.",
      "Schedule dates or milestones drive monthly distribution where available.",
      "Manual dates and curves keep the workflow moving when source data is incomplete.",
    ],
    signals: [
      ["Primary surface", "Editable monthly forecast grid"],
      ["Distribution", "Flat, front-loaded, back-loaded, centered"],
      ["Owner", "PM/PX or assigned project-team role"],
    ],
  },
  reconcile: {
    kicker: "Actuals and mapping",
    title: "Connect forecast, owner billing, and actuals through one shared structure.",
    body:
      "The MVP includes a three-way mapping utility among bid package, owner billing code or SOV, and CMiC phase code. Actual billing months lock after close, future months stay editable, and variance becomes visible by period and package.",
    points: [
      "Unmapped and incomplete records are visually flagged.",
      "Closed actual billing months are visible and not editable.",
      "Variance thresholds and exact lock rules need validation before build-lock.",
    ],
    signals: [
      ["Mapping", "Bid package to owner SOV to CMiC phase"],
      ["Actuals", "Validated financial source TBD"],
      ["Control", "Closed months locked"],
    ],
  },
  share: {
    kicker: "Downstream visibility",
    title: "Make reviewed status and freshness part of the data product.",
    body:
      "Snapshots, review state, source freshness, stale indicators, and export guardrails help downstream consumers understand whether a forecast is current, reviewed, stale, superseded, or still system-generated.",
    points: [
      "Point-in-time snapshots preserve forecast state and mapping state.",
      "Owner-facing export can require acknowledgement when forecast status is risky.",
      "MSR and EPM consumption should include status metadata, not just forecast values.",
    ],
    signals: [
      ["Snapshot", "Forecast, mapping, source freshness"],
      ["Guardrail", "Warning before unreviewed export"],
      ["Dependency", "EPM payload requirements"],
    ],
  },
};

const journeySteps = [
  {
    title: "Project becomes eligible for forecast setup.",
    body:
      "The Hub recognizes a qualifying project or opportunity and prepares a placeholder projection when enough attributes exist.",
    tags: ["Project identity", "Threshold TBD", "Early placeholder"],
  },
  {
    title: "Estimate and schedule data seed the first detailed forecast.",
    body:
      "The user confirms the estimate version, bid packages populate the structure, and schedule dates or milestones shape the monthly distribution.",
    tags: ["Ediphi", "Schedule Viewer / P6 / OPC", "Standard curves"],
  },
  {
    title: "Three-way mapping resolves reconciliation gaps.",
    body:
      "Project teams connect bid package scope, owner billing or SOV structure, and CMiC phase codes so forecast, billing, and actuals share a usable logic.",
    tags: ["Bid package", "Owner billing / SOV", "CMiC phase code"],
  },
  {
    title: "Actual months lock while future forecast stays editable.",
    body:
      "Actual billings flow from the validated financial source, closed periods are protected, and variance makes review work visible.",
    tags: ["Locked actuals", "Variance", "Future months editable"],
  },
  {
    title: "Reviewed snapshots create a durable planning signal.",
    body:
      "Teams save progress, preserve a point-in-time snapshot, and expose status or stale indicators to controller, MSR, EPM, and leadership workflows.",
    tags: ["Snapshot", "Review status", "Export guardrail"],
  },
];

const scopeItems = {
  mvp: [
    ["Forecast generation", "System-generated or system-assisted monthly starting projection, with clear labels for placeholder and reviewed states."],
    ["Bid-package planning", "Editable forecast values by package, with drill-in for schedule logic and distribution curves."],
    ["Three-way mapping", "Bid package / estimate scope to owner billing code / SOV to CMiC phase code."],
    ["Actual billing lock", "Closed actual billing months display as locked, with future months remaining editable."],
    ["Snapshots and status", "Save progress, save snapshots, track review state, freshness, stale signals, and source changes."],
    ["Owner-facing path", "Export/report concept organized by owner billing or SOV structure, pending format validation."],
  ],
  future: [
    ["Cash position modeling", "Receipts, payment timing, retainage, net cash, and treasury-style cash position remain future-state."],
    ["Advanced scenarios", "Scenario modeling, optimization, and full AI-driven recommendations stay outside MVP."],
    ["Portfolio dashboarding", "Hub-owned enterprise roll-up and portfolio dashboarding should not be part of v1 scope."],
    ["External workflows", "Subcontractor-facing entry, trade partner portal flow, SPW, and FOC workflows are deferred."],
    ["Source writeback", "MVP stores planning decisions in the Hub and does not write back to source systems."],
    ["Full mapping platform", "Mapping should serve the cashflow workflow only, avoiding broader platform creep."],
  ],
  decisions: [
    ["Eligibility threshold", "Define what makes a project qualifying and when a placeholder forecast should appear."],
    ["Actual billing source", "Validate the source of actual billings and the exact monthly close / lock rule."],
    ["EPM handoff", "Confirm payload, timing, status fields, and whether stale or unreviewed forecasts can feed finance workflows."],
    ["Export standard", "Set owner-facing export format and the acknowledgement rule for unreviewed or system-generated forecasts."],
    ["Multiple jobs", "Decide how sub-jobs, controlling jobs, related jobs, MSAs, and inclusion or exclusion review should work."],
    ["Credibility bar", "Define minimum acceptable starting-projection accuracy and AI/model readiness for pilot."],
  ],
};

const risks = [
  {
    level: "high",
    title: "EPM expectations unclear",
    impact: "Downstream finance output may not meet F&A needs.",
    mitigation: "Validate EPM payload, timing, and status requirements before build-lock.",
  },
  {
    level: "high",
    title: "Teams do not maintain forecasts",
    impact: "Forecasts become stale and lose trust.",
    mitigation: "Add workflow owner, review status, MSR visibility, and stale indicators.",
  },
  {
    level: "high",
    title: "Actual billing source unclear",
    impact: "Locking and variance may be inaccurate.",
    mitigation: "Validate source and close-period logic before build-lock.",
  },
  {
    level: "medium",
    title: "Mapping expands beyond cashflow MVP",
    impact: "Scope creeps into a broader mapping platform.",
    mitigation: "Build only the mapping needed for forecast, owner billing, and actual billing alignment.",
  },
  {
    level: "medium",
    title: "AI/model not ready",
    impact: "Starting projection may lack credibility.",
    mitigation: "Use rules-based and curve-based fallback so the workflow still works.",
  },
  {
    level: "medium",
    title: "Owner-facing export risk",
    impact: "An unreviewed forecast could be shared externally.",
    mitigation: "Add acknowledgement and warning guardrails before export.",
  },
];

function renderForecastBars() {
  const target = document.querySelector(".chart-bars");
  if (!target) return;

  const heights = [28, 38, 46, 58, 74, 88, 100, 93, 80, 61, 42, 30];
  target.innerHTML = heights
    .map((height, index) => {
      const state = index < 3 ? "actual" : index === 5 ? "flagged" : "";
      return `<span class="chart-bar ${state}" style="height:${height}%"></span>`;
    })
    .join("");
}

function renderConcept(key = "generate") {
  const detail = document.querySelector("#conceptDetail");
  const content = conceptContent[key];
  if (!detail || !content) return;

  detail.innerHTML = `
    <p class="eyebrow">${content.kicker}</p>
    <h3>${content.title}</h3>
    <p>${content.body}</p>
    <ul>${content.points.map((point) => `<li>${point}</li>`).join("")}</ul>
    <div class="signal-row">
      ${content.signals
        .map(([label, value]) => `<div><strong>${label}</strong><span>${value}</span></div>`)
        .join("")}
    </div>
  `;
}

function renderJourney(index = 0) {
  const target = document.querySelector("#journeyCopy");
  const item = journeySteps[index];
  if (!target || !item) return;

  target.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.body}</p>
    <div class="tag-list">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
  `;
}

function renderScope(filter = "mvp") {
  const target = document.querySelector("#scopeGrid");
  const items = scopeItems[filter] || [];
  if (!target) return;

  target.innerHTML = items
    .map(
      ([title, body]) => `
        <article class="scope-card">
          <span>${filter === "mvp" ? "MVP" : filter === "future" ? "Future" : "Decision"}</span>
          <h3>${title}</h3>
          <p>${body}</p>
        </article>
      `,
    )
    .join("");
}

function renderRisks() {
  const target = document.querySelector("#riskList");
  if (!target) return;

  target.innerHTML = risks
    .map(
      (risk, index) => `
        <article class="risk-item ${risk.level} ${index === 0 ? "open" : ""}">
          <button type="button" aria-expanded="${index === 0 ? "true" : "false"}">
            <span class="risk-severity"></span>
            <span>
              <span class="risk-title">${risk.title}</span>
              <span class="risk-impact">${risk.impact}</span>
            </span>
            <span class="risk-toggle">${index === 0 ? "-" : "+"}</span>
          </button>
          <div class="risk-body">${risk.mitigation}</div>
        </article>
      `,
    )
    .join("");
}

function setActiveGroup(buttons, activeButton) {
  buttons.forEach((button) => {
    const active = button === activeButton;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function bindInteractions() {
  const conceptButtons = Array.from(document.querySelectorAll(".concept-node"));
  conceptButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveGroup(conceptButtons, button);
      renderConcept(button.dataset.concept);
    });
  });

  const journeyButtons = Array.from(document.querySelectorAll(".journey-step"));
  journeyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveGroup(journeyButtons, button);
      renderJourney(Number(button.dataset.step));
    });
  });

  const scopeButtons = Array.from(document.querySelectorAll(".scope-filter"));
  scopeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveGroup(scopeButtons, button);
      renderScope(button.dataset.filter);
    });
  });

  document.querySelector("#riskList")?.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const item = button.closest(".risk-item");
    const open = !item.classList.contains("open");
    item.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".risk-toggle").textContent = open ? "-" : "+";
  });

  const navLinks = Array.from(document.querySelectorAll(".top-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    { rootMargin: "-20% 0px -60% 0px", threshold: [0.2, 0.45, 0.7] },
  );

  sections.forEach((section) => sectionObserver.observe(section));

  window.addEventListener(
    "scroll",
    () => {
      const doc = document.documentElement;
      const progress = doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight);
      document.querySelector("#scrollMeter").style.width = `${progress * 100}%`;
    },
    { passive: true },
  );
}

renderForecastBars();
renderConcept();
renderJourney();
renderScope();
renderRisks();
bindInteractions();
