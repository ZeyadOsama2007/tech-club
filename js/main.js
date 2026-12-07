/* ==========================================================
   Tech Club Portal - Main script
   1. Shared layout (header + footer)
   2. Helper functions
   3. One init function per page (chosen by <body data-page="...">)
   ========================================================== */

/* ---------- 1. Shared layout ---------- */
const NAV_ITEMS = [
  ["index.html", "Home"], ["about.html", "About"], ["events.html", "Events"],
  ["news.html", "News"], ["members.html", "Members"], ["committees.html", "Committees"],
  ["gallery.html", "Gallery"], ["faq.html", "FAQ"], ["register.html", "Register"],
  ["contact.html", "Contact"], ["team.html", "Our Team"]
];

function currentFile() {
  const file = location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

function renderLayout() {
  const active = currentFile();
  // details pages highlight their parent in the menu
  const parent = { "event-details.html": "events.html", "news-details.html": "news.html" }[active] || active;

  const links = NAV_ITEMS.map(([href, label]) =>
    `<li><a href="${href}" class="${href === parent ? "active" : ""}">${label}</a></li>`).join("");

  document.getElementById("site-header").innerHTML = `
    <div class="container nav-bar">
      <a class="brand" href="index.html">Tech Club</a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">&#9776;</button>
      <ul class="nav-links" id="nav-links">${links}</ul>
    </div>`;

  document.getElementById("site-footer").innerHTML =
    `<p>&copy; 2026 Tech Club </p>`;
<footer>&copy; 2026 Tech Club<small>Borg El Arab Technological University · Web Development I</small></footer>
   
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

/* ---------- 2. Helpers ---------- */
function esc(text) { // prevent HTML injection when printing user text
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

function eventCard(e) {
  return `
    <article class="card">
      <span class="tag">${esc(e.category)}</span>
      <h3>${esc(e.title)}</h3>
      <p class="meta">${formatDate(e.date)} · ${esc(e.location)}</p>
      <div class="card-actions">
        <a class="btn small" href="register.html?event=${e.id}">Register</a>
        <a class="btn small outline" href="event-details.html?id=${e.id}">Details</a>
      </div>
    </article>`;
}

function newsCard(n) {
  return `
    <article class="card">
      <h3>${esc(n.title)}</h3>
      <p class="meta">${formatDate(n.date)}</p>
      <p>${esc(n.summary)}</p>
      <a class="btn small outline" href="news-details.html?id=${n.id}">Read more</a>
    </article>`;
}

function memberCard(m) {
  return `
    <article class="member">
      <div class="avatar">${esc(m.name.charAt(0))}</div>
      <h3>${esc(m.name)}</h3>
      <p class="role">${esc(m.role)}</p>
      <span class="tag">${esc(m.committee)}</span>
    </article>`;
}

function saveToStorage(key, item) {
  const list = JSON.parse(localStorage.getItem(key) || "[]");
  list.push(item);
  localStorage.setItem(key, JSON.stringify(list));
}

/* ----- Form validation helpers ----- */
function setError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", Boolean(message));
  field.querySelector(".error-msg").textContent = message || "";
  return !message;
}

function validateField(input) {
  const value = input.value.trim();
  const name = input.name;

  if (input.type === "checkbox") {
    return setError(input, input.checked ? "" : "You must accept this to continue.");
  }
  if (input.required && value === "") {
    return setError(input, "This field is required.");
  }
  if (name === "name" && value.length < 3) {
    return setError(input, "Please enter your full name (at least 3 characters).");
  }
  if (name === "studentId" && !/^\d{7}$/.test(value)) {
    return setError(input, "Student ID must be exactly 7 digits.");
  }
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return setError(input, "Please enter a valid email address.");
  }
  if (name === "phone" && !/^01[0125]\d{8}$/.test(value)) {
    return setError(input, "Enter an Egyptian mobile number, e.g. 01012345678.");
  }
  if (name === "message" && value.length < 10) {
    return setError(input, "Message must be at least 10 characters.");
  }
  return setError(input, "");
}

/* Attach live validation and return a function that checks the whole form */
function setupValidation(form, onValid) {
  const inputs = form.querySelectorAll("input, select, textarea");
  inputs.forEach(i => {
    i.addEventListener("blur", () => validateField(i));
    i.addEventListener("input", () => { if (i.closest(".field").classList.contains("invalid")) validateField(i); });
  });
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    let ok = true;
    inputs.forEach(i => { if (!validateField(i)) ok = false; });
    if (ok) onValid(form);
    else form.querySelector(".invalid input, .invalid select, .invalid textarea").focus();
  });
}

/* ---------- 3. Page scripts ---------- */
const pages = {
  home() {
    const nextEvents = EVENTS.slice(0, 3);
    document.getElementById("home-events").innerHTML = nextEvents.map(eventCard).join("");
    document.getElementById("home-news").innerHTML = NEWS.slice(0, 3).map(newsCard).join("");
    document.getElementById("stat-members").textContent = MEMBERS.length * 10;
    document.getElementById("stat-events").textContent = EVENTS.length;
    document.getElementById("stat-news").textContent = NEWS.length;
  },

  events() {
    const list = document.getElementById("events-list");
    const search = document.getElementById("event-search");
    const filter = document.getElementById("event-category");

    const categories = [...new Set(EVENTS.map(e => e.category))];
    filter.innerHTML += categories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");

    function draw() {
      const q = search.value.trim().toLowerCase();
      const cat = filter.value;
      const result = EVENTS.filter(e =>
        (cat === "all" || e.category === cat) &&
        (e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)));
      list.innerHTML = result.length
        ? result.map(eventCard).join("")
        : `<p class="empty">No events match your search. Try a different word or category.</p>`;
    }
    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    draw();
  },

  eventDetails() {
    const box = document.getElementById("event-detail");
    const e = EVENTS.find(x => x.id === Number(getParam("id")));
    if (!e) {
      box.innerHTML = `<p class="empty">Event not found. <a href="events.html">Back to events</a></p>`;
      return;
    }
    document.title = e.title + " - Tech Club";
    box.innerHTML = `
      <div class="detail-box">
        <span class="tag">${esc(e.category)}</span>
        <h2>${esc(e.title)}</h2>
        <ul class="info-list">
          <li><b>Date</b> ${formatDate(e.date)}</li>
          <li><b>Time</b> ${esc(e.time)}</li>
          <li><b>Location</b> ${esc(e.location)}</li>
          <li><b>Seats</b> ${e.seats}</li>
        </ul>
        <p>${esc(e.description)}</p>
        <br>
        <div class="card-actions">
          <a class="btn" href="register.html?event=${e.id}">Register for this event</a>
          <a class="btn outline" href="events.html">Back to events</a>
        </div>
      </div>`;
  },

  news() {
    document.getElementById("news-list").innerHTML = NEWS.map(newsCard).join("");
  },

  newsDetails() {
    const box = document.getElementById("news-detail");
    const n = NEWS.find(x => x.id === Number(getParam("id")));
    if (!n) {
      box.innerHTML = `<p class="empty">Article not found. <a href="news.html">Back to news</a></p>`;
      return;
    }
    document.title = n.title + " - Tech Club";
    box.innerHTML = `
      <div class="detail-box">
        <h2>${esc(n.title)}</h2>
        <p class="meta" style="color:var(--teal-mid);margin-bottom:14px">${formatDate(n.date)}</p>
        <p>${esc(n.content)}</p><br>
        <a class="btn outline" href="news.html">Back to news</a>
      </div>`;
  },

  members() {
    const list = document.getElementById("members-list");
    const search = document.getElementById("member-search");
    const filter = document.getElementById("member-committee");
    const committees = [...new Set(MEMBERS.map(m => m.committee))];
    filter.innerHTML += committees.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");

    function draw() {
      const q = search.value.trim().toLowerCase();
      const c = filter.value;
      const result = MEMBERS.filter(m =>
        (c === "all" || m.committee === c) &&
        (m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)));
      list.innerHTML = result.length
        ? result.map(memberCard).join("")
        : `<p class="empty">No members found.</p>`;
    }
    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    draw();
  },

  committees() {
    document.getElementById("committees-list").innerHTML = COMMITTEES.map(c => {
      const count = MEMBERS.filter(m => m.committee === c.name).length;
      return `
        <article class="card">
          <h3>${esc(c.name)}</h3>
          <p class="meta">${count} core members</p>
          <p>${esc(c.text)}</p>
          <a class="btn small outline" href="members.html">See members</a>
        </article>`;
    }).join("");
  },

  gallery() {
    document.getElementById("gallery-list").innerHTML =
      GALLERY.map(g => `<div class="shot ${g.cls}">${esc(g.title)}</div>`).join("");
  },

  faq() {
    document.getElementById("faq-list").innerHTML =
      FAQS.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  },

  register() {
    const form = document.getElementById("register-form");
    const select = document.getElementById("event");
    select.innerHTML += EVENTS.map(e =>
      `<option value="${e.id}">${esc(e.title)} - ${formatDate(e.date)}</option>`).join("");

    const preselected = getParam("event");
    if (preselected) select.value = preselected;

    setupValidation(form, f => {
      const data = Object.fromEntries(new FormData(f));
      const ev = EVENTS.find(x => x.id === Number(data.event));
      const old = JSON.parse(localStorage.getItem("registrations") || "[]");

      if (old.some(r => r.studentId === data.studentId && r.eventId === ev.id)) {
        setError(f.studentId, "This student ID is already registered for this event.");
        return;
      }
      saveToStorage("registrations", {
        eventId: ev.id, name: data.name, studentId: data.studentId,
        email: data.email, phone: data.phone, year: data.year, date: new Date().toISOString()
      });

      document.getElementById("success-text").textContent =
        `Thank you, ${data.name}. You are registered for "${ev.title}" on ${formatDate(ev.date)} at ${ev.location}.`;
      form.classList.add("hidden");
      document.getElementById("success").classList.remove("hidden");
      document.getElementById("success").focus();
    });

    document.getElementById("register-another").addEventListener("click", () => {
      form.reset();
      form.classList.remove("hidden");
      document.getElementById("success").classList.add("hidden");
    });
  },

  contact() {
    const form = document.getElementById("contact-form");
    setupValidation(form, f => {
      const data = Object.fromEntries(new FormData(f));
      saveToStorage("messages", { ...data, date: new Date().toISOString() });
      form.classList.add("hidden");
      document.getElementById("success").classList.remove("hidden");
      document.getElementById("success").focus();
    });
  },

  team() {
    document.getElementById("team-list").innerHTML = TEAM.map(t => `
      <article class="member ${t.leader ? "leader" : ""}">
        <div class="avatar">${esc(t.name.charAt(0))}</div>
        <h3>${esc(t.name)}</h3>
        <p class="role">${esc(t.role)}</p>
      </article>`).join("");
  },

  about() {} // static page
};

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  const page = document.body.dataset.page;
  if (pages[page]) pages[page]();
});
