/* =============================================
   PROBLEM SCANNER — script.js
   Keyword Detection + UI Logic
   ============================================= */

// ---- KEYWORD → PROBLEM + STARTUP IDEA MAP ----
const ideaDatabase = [
  {
    keywords: ["late", "wake up", "morning", "alarm", "sleep", "snooze", "oversleep"],
    problem: "Struggling to wake up on time and start the day productively",
    idea: {
      emoji: "⏰",
      title: "SmartRise",
      desc: "An AI sleep coach that analyzes your sleep cycles and wakes you at the perfect moment using smart lighting and gradual sound.",
      solves: "Oversleeping and morning grogginess",
      audience: "Students, remote workers, shift workers"
    }
  },
  {
    keywords: ["tired", "exhausted", "fatigue", "no energy", "drained", "sluggish"],
    problem: "Persistent fatigue and low energy throughout the day",
    idea: {
      emoji: "⚡",
      title: "VitalPulse",
      desc: "A wearable-linked app that tracks your energy patterns and suggests micro-recovery rituals — 5-min breathing, power naps, hydration alerts.",
      solves: "Chronic fatigue and energy crashes",
      audience: "Professionals, parents, athletes"
    }
  },
  {
    keywords: ["forgot", "forget", "memory", "remind", "missed", "lost track", "can't remember"],
    problem: "Forgetting important tasks, items, and appointments regularly",
    idea: {
      emoji: "🧠",
      title: "MindMesh",
      desc: "A proactive AI reminder that learns your habits and sends context-aware nudges — 'You usually forget your charger when leaving quickly.'",
      solves: "Forgetfulness and missed commitments",
      audience: "Busy professionals, students, caregivers"
    }
  },
  {
    keywords: ["rush", "hurry", "running late", "traffic", "commute", "stuck", "delay"],
    problem: "Wasted time during commutes and daily travel delays",
    idea: {
      emoji: "🚀",
      title: "FlowRoute",
      desc: "A hyperlocal commute optimizer that pre-calculates your best departure time based on traffic, weather, and your personal pace history.",
      solves: "Unpredictable commute delays",
      audience: "Urban commuters, office workers"
    }
  },
  {
    keywords: ["social media", "scrolling", "phone", "distracted", "procrastinate", "doom scroll", "tiktok", "instagram", "twitter"],
    problem: "Losing hours to mindless scrolling and digital distractions",
    idea: {
      emoji: "📵",
      title: "FocusVault",
      desc: "An anti-distraction OS layer that gamifies your screen time — earn real-world rewards for staying off distracting apps during work hours.",
      solves: "Digital addiction and lost productivity",
      audience: "Students, knowledge workers, parents"
    }
  },
  {
    keywords: ["food", "eat", "hungry", "meal", "lunch", "diet", "healthy", "cooking", "grocery", "nutrition"],
    problem: "Difficulty maintaining a healthy and consistent diet",
    idea: {
      emoji: "🥗",
      title: "NutraNear",
      desc: "A hyperlocal healthy meal finder that maps restaurants and meal-prep services near you filtered by your dietary goals and budget.",
      solves: "Unhealthy eating due to convenience",
      audience: "Health-conscious urban professionals"
    }
  },
  {
    keywords: ["password", "login", "account", "security", "forgot password", "2fa", "locked out"],
    problem: "Managing too many passwords and getting locked out of accounts",
    idea: {
      emoji: "🔐",
      title: "KeyHaven",
      desc: "A biometric-first password manager with one-tap smart vault unlock — your face or fingerprint is the only password you ever need.",
      solves: "Password fatigue and security vulnerabilities",
      audience: "General consumers, SMB professionals"
    }
  },
  {
    keywords: ["bored", "boring", "nothing to do", "lonely", "isolated", "no plans"],
    problem: "Feeling bored or disconnected with nothing stimulating to do",
    idea: {
      emoji: "🎭",
      title: "SpontaneaGo",
      desc: "A real-time local activity suggester that pushes hyperlocal micro-events, meetups, and spontaneous group activities within walking distance.",
      solves: "Boredom and urban loneliness",
      audience: "Young professionals, students, new residents"
    }
  },
  {
    keywords: ["money", "finance", "expenses", "budget", "debt", "savings", "broke", "afford", "cost", "expensive"],
    problem: "Poor visibility into personal spending and saving habits",
    idea: {
      emoji: "💰",
      title: "CentSense",
      desc: "An AI financial mirror that shows exactly where every rupee/dollar goes and nudges you with tiny habit changes to hit savings goals.",
      solves: "Lack of financial awareness and saving discipline",
      audience: "Millennials, gig workers, students"
    }
  },
  {
    keywords: ["work", "tasks", "todo", "deadline", "overload", "meetings", "emails", "productivity", "overwhelmed"],
    problem: "Work overload and inability to prioritize tasks effectively",
    idea: {
      emoji: "🎯",
      title: "ZenDesk AI",
      desc: "A smart task prioritization assistant that auto-sorts your to-do list by urgency, energy required, and your personal productivity rhythm.",
      solves: "Task overwhelm and poor prioritization",
      audience: "Remote workers, freelancers, team leads"
    }
  },
  {
    keywords: ["exercise", "gym", "workout", "fitness", "health", "weight", "lazy", "out of shape"],
    problem: "Struggling to maintain a consistent fitness routine",
    idea: {
      emoji: "💪",
      title: "HabitForge",
      desc: "A micro-workout app that slots 7-min movement sessions into natural gaps in your calendar — between meetings, after lunch, or pre-commute.",
      solves: "Inconsistent exercise habits",
      audience: "Desk workers, busy parents, beginners"
    }
  },
  {
    keywords: ["learn", "study", "skill", "course", "reading", "book", "knowledge", "education"],
    problem: "Lack of time and structure for continuous self-learning",
    idea: {
      emoji: "📚",
      title: "SnippetLearn",
      desc: "Bite-sized daily skill lessons (3–5 min) delivered as conversational audio during your commute, exercise, or morning routine.",
      solves: "No time for learning new skills",
      audience: "Professionals, lifelong learners, career switchers"
    }
  },
  {
    keywords: ["stress", "anxiety", "mental health", "overwhelmed", "burnout", "pressure", "worry"],
    problem: "High stress levels and mental health strain from daily pressures",
    idea: {
      emoji: "🌿",
      title: "CalmCore",
      desc: "A passive stress-monitoring app (using phone usage patterns) that detects stress spikes and auto-launches a calming intervention routine.",
      solves: "Unmanaged daily stress and burnout",
      audience: "High-achieving professionals, students, parents"
    }
  },
  {
    keywords: ["park", "parking", "drive", "car", "traffic", "transport"],
    problem: "Wasted time and frustration finding parking or navigating traffic",
    idea: {
      emoji: "🚗",
      title: "ParkPilot",
      desc: "A predictive parking finder that uses real-time sensor data and historical patterns to guide you to an open spot before you even arrive.",
      solves: "Parking frustration and fuel waste",
      audience: "Urban drivers, daily commuters"
    }
  },
  {
    keywords: ["meeting", "calls", "zoom", "conference", "remote", "video"],
    problem: "Meeting fatigue and poorly organized video calls draining productivity",
    idea: {
      emoji: "🤝",
      title: "BriefBot",
      desc: "An AI meeting co-pilot that auto-generates agendas, takes notes, and sends crisp 5-bullet summaries with action items to all participants.",
      solves: "Unproductive meetings and lost follow-ups",
      audience: "Teams, managers, remote workers"
    }
  }
];

// ---- DOM REFERENCES ----
const routineInput  = document.getElementById("routineInput");
const scanBtn       = document.getElementById("scanBtn");
const loadingWrapper= document.getElementById("loadingWrapper");
const outputSection = document.getElementById("outputSection");
const problemsList  = document.getElementById("problemsList");
const ideasGrid     = document.getElementById("ideasGrid");
const charCount     = document.getElementById("charCount");
const rescanBtn     = document.getElementById("rescanBtn");
const musicToggle   = document.getElementById("musicToggle");
const bgMusic       = document.getElementById("bgMusic");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

// ---- CHAR COUNTER ----
routineInput.addEventListener("input", () => {
  charCount.textContent = routineInput.value.length;
});

// ---- MUSIC TOGGLE ----
let musicPlaying = false;
musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicToggle.classList.remove("playing");
    musicToggle.querySelector(".music-label").textContent = "Ambient";
  } else {
    bgMusic.play().catch(() => {
      // Browser autoplay blocked — silently fail
    });
    musicToggle.classList.add("playing");
    musicToggle.querySelector(".music-label").textContent = "Playing";
  }
  musicPlaying = !musicPlaying;
});

// ---- SCAN BUTTON ----
scanBtn.addEventListener("click", () => {
  const text = routineInput.value.trim();
  if (!text || text.length < 10) {
    shakeInput();
    return;
  }
  startScan(text);
});

// ---- SHAKE ANIMATION on empty input ----
function shakeInput() {
  const wrapper = document.querySelector(".input-wrapper");
  wrapper.style.animation = "none";
  wrapper.style.borderColor = "rgba(239,68,68,0.5)";
  wrapper.style.boxShadow   = "0 0 20px rgba(239,68,68,0.2)";
  setTimeout(() => {
    wrapper.style.borderColor = "";
    wrapper.style.boxShadow   = "";
  }, 1500);
}

// ---- MAIN SCAN LOGIC ----
function startScan(text) {
  // Reset UI
  outputSection.classList.remove("visible");
  problemsList.innerHTML = "";
  ideasGrid.innerHTML    = "";
  scanBtn.disabled = true;

  // Show loading
  loadingWrapper.classList.add("active");
  [step1, step2, step3].forEach(s => s.classList.remove("active","done"));

  // Scroll to loading
  setTimeout(() => loadingWrapper.scrollIntoView({ behavior: "smooth", block: "center" }), 100);

  // ---- Step 1: Detect keywords ----
  setTimeout(() => {
    step1.classList.add("active");
  }, 300);

  setTimeout(() => {
    step1.classList.replace("active","done");
    step1.textContent = "✓ Pain points detected";
    step2.classList.add("active");
  }, 1200);

  setTimeout(() => {
    step2.classList.replace("active","done");
    step2.textContent = "✓ Problems mapped";
    step3.classList.add("active");
  }, 2100);

  setTimeout(() => {
    step3.classList.replace("active","done");
    step3.textContent = "✓ Ideas generated";
  }, 2900);

  // ---- Finish and render ----
  setTimeout(() => {
    loadingWrapper.classList.remove("active");
    scanBtn.disabled = false;

    const matched = analyzeText(text);
    renderOutput(matched, text);
  }, 3400);
}

// ---- ANALYZE TEXT ----
function analyzeText(text) {
  const lower = text.toLowerCase();
  const matched = [];
  const usedTitles = new Set();

  for (const entry of ideaDatabase) {
    for (const kw of entry.keywords) {
      if (lower.includes(kw) && !usedTitles.has(entry.idea.title)) {
        matched.push(entry);
        usedTitles.add(entry.idea.title);
        break;
      }
    }
  }

  // If nothing matched, return a default generic set
  if (matched.length === 0) {
    return [ideaDatabase[0], ideaDatabase[1], ideaDatabase[9]];
  }

  return matched;
}

// ---- RENDER OUTPUT ----
function renderOutput(matched, rawText) {
  // Problems
  if (matched.length === 0) {
    problemsList.innerHTML = `<li>No specific problems detected — try being more descriptive!</li>`;
  } else {
    matched.forEach((entry, i) => {
      const li = document.createElement("li");
      li.textContent = entry.problem;
      li.style.animationDelay = `${i * 80}ms`;
      problemsList.appendChild(li);
    });
  }

  // Ideas
  matched.forEach((entry, i) => {
    const card = createIdeaCard(entry.idea, i);
    ideasGrid.appendChild(card);
  });

  // Show section
  outputSection.classList.add("visible");
  setTimeout(() => outputSection.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
}

// ---- CREATE IDEA CARD ----
function createIdeaCard(idea, index) {
  const card = document.createElement("div");
  card.className = "idea-card";
  card.style.animationDelay = `${index * 100}ms`;

  card.innerHTML = `
    <span class="idea-emoji">${idea.emoji}</span>
    <div class="idea-title">${idea.title}</div>
    <div class="idea-desc">${idea.desc}</div>
    <div class="idea-meta">
      <div class="idea-meta-row">
        <span class="meta-label">Solves</span>
        <span class="meta-value">${idea.solves}</span>
      </div>
      <div class="idea-meta-row">
        <span class="meta-label">Audience</span>
        <span class="meta-value">${idea.audience}</span>
      </div>
    </div>
  `;

  return card;
}

// ---- RESCAN BUTTON ----
rescanBtn.addEventListener("click", () => {
  outputSection.classList.remove("visible");
  routineInput.value = "";
  charCount.textContent = "0";
  document.getElementById("scanner").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => routineInput.focus(), 600);
});

// ---- HERO CTA SCROLL ----
document.querySelector(".cta-btn").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("scanner").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => routineInput.focus(), 600);
});

// ---- KEYBOARD SHORTCUT: Cmd/Ctrl + Enter to Scan ----
routineInput.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
    scanBtn.click();
  }
});

// ---- ENTRANCE ANIMATIONS on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".output-block, .scanner-container").forEach(el => {
  observer.observe(el);
});
