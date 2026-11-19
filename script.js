
import { supabase } from "./config.js";

const $ = (selector) => document.querySelector(selector);

// ==============================
// Navigation
// ==============================

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const year = $("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// ==============================
// Register
// ==============================

const registerForm = $("#registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = $("#formMessage");
    const submit = registerForm.querySelector('[type="submit"]');

    if (!message || !submit) return;

    message.textContent = "";
    message.className = "form-message";

    const fullName = $("#fullName")?.value.trim();
    const email = $("#email")?.value.trim();
    const password = $("#password")?.value;

    if (!fullName || !email || !password) {
      message.textContent = "Please complete all fields.";
      message.classList.add("error");
      return;
    }

    if (password.length < 8) {
      message.textContent = "Use a password with at least 8 characters.";
      message.classList.add("error");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Creating account…";

    try {
      const redirectUrl = new URL(
        "./roadmap.html",
        window.location.href
      ).href;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          },
          emailRedirectTo: "http://127.0.0.1:5500/PathPilot-AI-Learning-Companion/pages/roadmap.html"
        }
      });

      if (error) throw error;

      if (data.session) {
        message.textContent = "Account created. Redirecting…";
        message.classList.add("success");

        window.location.href = "./roadmap.html";
      } else {
        message.textContent =
          "Account created. Check your email to confirm your account, then log in.";

        message.classList.add("success");
        registerForm.reset();
      }

    } catch (error) {
      message.textContent =
        error.message || "Could not create your account.";

      message.classList.add("error");

    } finally {
      submit.disabled = false;
      submit.textContent = "Create account";
    }
  });
}

// ==============================
// Login
// ==============================

const loginForm = $("#loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = $("#formMessage");
    const submit = loginForm.querySelector('[type="submit"]');

    if (!message || !submit) return;

    message.textContent = "";
    message.className = "form-message";

    submit.disabled = true;
    submit.textContent = "Logging in…";

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: $("#email").value.trim(),
        password: $("#password").value
      });

      if (error) throw error;

      window.location.href = "./roadmap.html";

    } catch (error) {
      message.textContent =
        error.message || "Login failed. Check your details and try again.";

      message.classList.add("error");

      submit.disabled = false;
      submit.textContent = "Log in";
    }
  });
}

// ==============================
// Logout
// ==============================

const logoutButton = $("#logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Could not log out. Please try again.");
      return;
    }

    window.location.href = "./login.html";
  });
}

// ==============================
// Roadmap Form
// ==============================

const roadmapForm = $("#roadmapForm");

if (roadmapForm) {
  const message = $("#formMessage");
  const output = $("#roadmapOutput");
  const result = $("#roadmapResult");
  const userEmail = $("#userEmail");

  const submit = roadmapForm.querySelector('[type="submit"]');

  // Check logged-in user
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  const session = sessionData?.session;

  if (sessionError || !session) {
    window.location.replace("./login.html");
  } else {
    if (userEmail) {
      userEmail.textContent = session.user.email || "";
    }
  }

  roadmapForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!message || !output || !result || !submit) return;

    message.textContent = "";
    message.className = "form-message";
    output.classList.remove("visible");

    // Get fresh session
    const { data: freshSessionData, error: freshSessionError } =
      await supabase.auth.getSession();

    const activeSession = freshSessionData?.session;

    if (freshSessionError || !activeSession) {
      message.textContent =
        "Your session has expired. Please log in again.";

      message.classList.add("error");
      window.location.replace("./login.html");
      return;
    }

    // Collect form data
    const payload = {
      skill: $("#skill")?.value.trim(),
      current_level: $("#currentLevel")?.value,
      learning_goal: $("#learningGoal")?.value.trim(),
      daily_hours: Number($("#weeklyHours")?.value),
      target_duration: $("#duration")?.value
    };

    // Basic validation
    if (
      !payload.skill ||
      !payload.current_level ||
      !payload.learning_goal ||
      !payload.target_duration ||
      !Number.isInteger(payload.daily_hours) ||
      payload.daily_hours < 1 ||
      payload.daily_hours > 24
    ) {
      message.textContent =
        "Please complete all fields correctly.";

      message.classList.add("error");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Creating your roadmap…";

    try {
      // Load webhook URL from config.js
      const { ROADMAP_WEBHOOK_URL } =
        await import("./config.js");

      if (
        !ROADMAP_WEBHOOK_URL ||
        ROADMAP_WEBHOOK_URL.includes("YOUR_N8N")
      ) {
        throw new Error(
          "The n8n webhook URL has not been configured yet."
        );
      }

      // Send request to n8n
      const response = await fetch(ROADMAP_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${activeSession.access_token}`
        },
        body: JSON.stringify(payload)
      });

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          responseData.message ||
          "The roadmap service could not process your request."
        );
      }

      // Display generated roadmap
     
// Display generated roadmap
let roadmap =
  responseData.roadmap ||
  responseData.data?.roadmap;

if (!roadmap) {
  throw new Error("Roadmap data was not found in the response.");
}

// If roadmap arrives as JSON text, parse it
if (typeof roadmap === "string") {
  roadmap = JSON.parse(roadmap);
}

if (!roadmap.title || !Array.isArray(roadmap.phases)) {
  throw new Error("Invalid roadmap structure received.");
}

// Escape dynamic content for safe HTML rendering
const escapeHTML = (value) => {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
};

const makeList = (items) => {
  if (!Array.isArray(items) || items.length === 0) {
    return "<li>No items available</li>";
  }

  return items.map(item =>
    `<li>${escapeHTML(item)}</li>`
  ).join("");
};

// Render learning phases
const phasesHTML = roadmap.phases.map(phase => `
  <article class="roadmap-phase">
    <div class="phase-heading">
      <span class="phase-number">PHASE ${escapeHTML(phase.phase)}</span>
      <h3>${escapeHTML(phase.title)}</h3>
      <p>${escapeHTML(phase.duration)}</p>
    </div>

    <h4>Topics</h4>
    <ul>${makeList(phase.topics)}</ul>

    <h4>Practical Tasks</h4>
    <ul>${makeList(phase.practical_tasks)}</ul>

    <div class="phase-project">
      <h4>Project</h4>
      <p>${escapeHTML(phase.project)}</p>
    </div>

    <div class="phase-milestone">
      <h4>Milestone</h4>
      <p>${escapeHTML(phase.milestone)}</p>
    </div>
  </article>
`).join("");

// Render complete roadmap
result.innerHTML = `
  <div class="roadmap-dashboard">

    <div class="roadmap-header">
      <h2>${escapeHTML(roadmap.title)}</h2>
      <p>${escapeHTML(roadmap.learning_goal)}</p>
    </div>

    <div class="roadmap-info">
      <div><strong>Skill</strong><span>${escapeHTML(roadmap.skill)}</span></div>
      <div><strong>Level</strong><span>${escapeHTML(roadmap.current_level)}</span></div>
      <div><strong>Duration</strong><span>${escapeHTML(roadmap.target_duration)}</span></div>
      <div><strong>Daily Hours</strong><span>${escapeHTML(roadmap.daily_hours)} Hours</span></div>
    </div>

    <section class="roadmap-phases">
      <h2>Your Learning Journey</h2>
      ${phasesHTML}
    </section>

    <section class="roadmap-final">
      <h2>Final Project</h2>
      <p>${escapeHTML(roadmap.final_project)}</p>
    </section>

    <section class="roadmap-outcome">
      <h2>Expected Outcome</h2>
      <p>${escapeHTML(roadmap.expected_outcome)}</p>
    </section>

    <section class="roadmap-tips">
      <h2>Success Tips</h2>
      <ul>${makeList(roadmap.success_tips)}</ul>
    </section>

  </div>
`;

output.classList.add("visible");


      message.textContent = responseData.email_sent
        ? "Your roadmap is ready and an email has been sent."
        : "Your roadmap is ready. Email delivery status will be confirmed separately.";

      message.classList.add("success");

    } catch (error) {
      message.textContent =
        error.message || "Something went wrong. Please try again.";

      message.classList.add("error");

    } finally {
      submit.disabled = false;
      submit.textContent = "Generate my learning roadmap";
    }
  });
}
