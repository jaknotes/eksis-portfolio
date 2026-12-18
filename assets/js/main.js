// Konfigurasi Supabase: isi dengan URL dan Publishable Key project Supabase milik Aisyah
const SUPABASE_CONFIG = {
  url: "https://wnrwiqgegppaiciemaft.supabase.co",
  anonKey: "sb_publishable_sIPJ8ptsMe0Fyv-Dm62pdw_PI6oYrU0",
};

const PROFILE_SLUG = "aisyah-nur-ad-diin";

const isSupabaseConfigured = () => {
  return (
    SUPABASE_CONFIG.url.startsWith("https://") &&
    !SUPABASE_CONFIG.url.includes("xyzcompany") &&
    !SUPABASE_CONFIG.url.includes("YOUR_PROJECT_ID") &&
    SUPABASE_CONFIG.anonKey.length > 20 &&
    !SUPABASE_CONFIG.anonKey.startsWith("YOUR_")
  );
};

let supabaseClient = null;
if (window.supabase && isSupabaseConfigured()) {
  try {
    supabaseClient = window.supabase.createClient(
      SUPABASE_CONFIG.url,
      SUPABASE_CONFIG.anonKey,
    );
  } catch (err) {
    console.warn("Gagal menginisialisasi Supabase client:", err);
  }
}

// Data cadangan lokal agar portofolio tetap tampil saat database belum terhubung
const DEFAULT_PROFILE_DATA = {
  slug: PROFILE_SLUG,
  full_name: "Aisyah Nur Ad-diin",
  headline: "Junior Fullstack Developer",
  hero_subtitle: "Project portofolio untuk program EKSIS 2026.",
  avatar_url: "assets/img/profile.jpg",
  about_paragraphs: [
    "Saya adalah mahasiswa Program Studi Sistem Informasi. Minat saya berakar pada titik temu antara proses bisnis dan rekayasa perangkat lunak modern.",
    "Melalui program EKSIS, kita membangun fondasi web secara runtut: menyusun struktur semantik HTML5, menata tampilan responsif dengan CSS modern, menambahkan logika interaktif via JavaScript, serta menghubungkan data form langsung ke cloud database Supabase dan publikasi ke Vercel.",
  ],
  study_program: "Sistem Informasi",
  study_focus: "Fullstack Web & Cloud Database",
  program_name: "EKSIS 2026",
  whatsapp_url: null,
  instagram_url: null,
  github_url: null,
  skills: [
    {
      category: "Frontend",
      description:
        "HTML5 Semantik, CSS3 Modern, Flexbox, Responsive Design, Vanilla JavaScript (DOM & Web Storage).",
    },
    {
      category: "Cloud Backend & DB",
      description:
        "Supabase (PostgreSQL Cloud, Row Level Security, Realtime REST API).",
    },
    {
      category: "Workflow & CI/CD",
      description:
        "Git, GitHub, Vercel Deployment, AI-Assisted Prompting & Code Review.",
    },
  ],
  projects: [
    {
      title: "Portofolio Pribadi Modern Fullstack",
      badge: "Project EKSIS",
      description:
        "Website portofolio yang dilengkapi fitur dark mode persisten, formulir kontak terhubung langsung ke database Supabase secara asinkron (AJAX/Fetch), dan dideploy otomatis via Vercel.",
      tech_tags: ["HTML5", "CSS3", "JavaScript", "Supabase", "Vercel"],
      image_url: "assets/img/thumb-portfolio.webp",
      image_alt: "Preview Portofolio Pribadi Modern Fullstack",
      live_url: "#contact",
      live_label: "Coba Buku Tamu ↓",
      repo_url: "https://github.com/jaknotes/eksis-portfolio",
    },
    {
      title: "CapyLingo — Belajar Bahasa Interaktif",
      badge: "Web App",
      description:
        "Aplikasi web pembelajaran Bahasa Inggris, Jepang, dan Mandarin yang bekerja offline dengan eksplorer kamus kosakata, kurikulum bertingkat, pilihan tema, serta mini-game interaktif.",
      tech_tags: ["HTML5", "CSS3", "JavaScript", "Offline Web App"],
      image_url: "assets/img/thumb-capylingo.webp",
      image_alt: "Preview Aplikasi CapyLingo",
      live_url: "capylingo/index.html",
      live_label: "Buka CapyLingo →",
      repo_url: "https://github.com/Treaaaaaa/capylingo",
    },
  ],
};

function getProjectMediaFallback(title) {
  const normalized = String(title || "").toLowerCase();
  if (normalized.includes("capylingo")) {
    return DEFAULT_PROFILE_DATA.projects[1];
  }
  if (normalized.includes("portofolio")) {
    return DEFAULT_PROFILE_DATA.projects[0];
  }
  return {};
}

// Data simulasi awal agar website langsung dapat diuji tanpa konfigurasi database
let localMessages = [
  {
    id: 1,
    name: "Dimas Wahyu",
    email: "dimas@kampus.id",
    message: "Desain baru ini jauh lebih bersih, modern, dan nyaman dibaca.",
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 2,
    name: "Siti Aisyah",
    email: "siti@example.com",
    message:
      "Portofolionya keren Kak Aisyah! Sukses selalu untuk program EKSIS!",
    created_at: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi@example.com",
    message: "Inspiratif sekali buat kami yang baru belajar web engineering.",
    created_at: new Date(Date.now() - 1800000).toISOString(),
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const rootElement = document.documentElement;

  function applyTheme(theme) {
    if (theme === "dark") {
      rootElement.setAttribute("data-theme", "dark");
      if (themeIcon) themeIcon.className = "fa-solid fa-sun";
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Beralih ke mode terang");
        themeToggle.setAttribute("title", "Beralih ke mode terang");
      }
    } else {
      rootElement.removeAttribute("data-theme");
      if (themeIcon) themeIcon.className = "fa-solid fa-moon";
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Beralih ke mode gelap");
        themeToggle.setAttribute("title", "Beralih ke mode gelap");
      }
    }
  }

  const savedTheme = localStorage.getItem("eksis_theme");
  const systemPrefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isCurrentlyDark = rootElement.getAttribute("data-theme") === "dark";
      const nextTheme = isCurrentlyDark ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("eksis_theme", nextTheme);
    });
  }

  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const messageTextarea = document.getElementById("message");
  const charCounter = document.getElementById("char-count");

  if (messageTextarea && charCounter) {
    const maxLimit = 1000;
    function updateCounter() {
      const currentLength = messageTextarea.value.length;
      charCounter.textContent = `${currentLength} / ${maxLimit}`;
    }
    messageTextarea.addEventListener("input", updateCounter);
    updateCounter();
  }

  // Menyamarkan alamat email untuk melindungi privasi pengunjung di kontak publik
  function maskEmail(email) {
    if (!email || !email.includes("@")) return "anonymized";
    const parts = email.split("@");
    return parts[0].charAt(0) + "***@" + parts[1];
  }

  // Mencegah kerentanan XSS saat merender input pengguna ke DOM
  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function sanitizeUrl(url, allowRelativeAsset = false) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    if (allowRelativeAsset && trimmed.startsWith("assets/")) return trimmed;
    if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
      return trimmed;
    }
    return null;
  }

  function sanitizeActionUrl(url) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    if (/^#[a-zA-Z0-9_-]+$/.test(trimmed)) return trimmed;
    if (
      /^capylingo\/[a-zA-Z0-9_./-]+$/.test(trimmed) &&
      !trimmed.includes("..")
    ) {
      return trimmed;
    }
    if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
      return trimmed;
    }
    return null;
  }

  function setTextById(id, value) {
    const el = document.getElementById(id);
    if (el && value) {
      el.textContent = value;
    }
  }

  function formatDate(isoString) {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return "Baru saja";
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Agu",
      "Sep",
      "Okt",
      "Nov",
      "Des",
    ];
    const pad = (n) => String(n).padStart(2, "0"); // taste-skill-ignore
    return `${pad(d.getDate())} ${months[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderProfile(profile) {
    const fullName = profile.full_name || DEFAULT_PROFILE_DATA.full_name;
    document.title = `Portfolio ${fullName}`;

    setTextById("nav-brand", fullName);
    setTextById("hero-headline", profile.headline);
    setTextById("hero-subtitle", profile.hero_subtitle);
    setTextById("study-program", profile.study_program);
    setTextById("study-focus", profile.study_focus);
    setTextById("program-name", profile.program_name);
    setTextById("footer-name", fullName);
    setTextById(
      "footer-program",
      `Program ${profile.program_name || DEFAULT_PROFILE_DATA.program_name}`,
    );

    const avatarImg = document.getElementById("profile-avatar");
    if (avatarImg) {
      const fallbackAvatar = DEFAULT_PROFILE_DATA.avatar_url;
      const safeAvatar =
        sanitizeUrl(profile.avatar_url, true) || fallbackAvatar;
      avatarImg.onerror = () => {
        avatarImg.onerror = null;
        avatarImg.setAttribute("src", fallbackAvatar);
      };
      avatarImg.setAttribute("src", safeAvatar);
      avatarImg.setAttribute("alt", `Foto Profil ${fullName}`);
    }

    const aboutContainer = document.getElementById("about-paragraphs");
    if (aboutContainer && Array.isArray(profile.about_paragraphs)) {
      aboutContainer.innerHTML = profile.about_paragraphs
        .map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`)
        .join("");
    }

    const skillsContainer = document.getElementById("skills-list");
    if (skillsContainer && Array.isArray(profile.skills)) {
      skillsContainer.innerHTML = profile.skills
        .map(
          (skill, idx) => `
          <div class="skill-row"${idx === profile.skills.length - 1 ? ' style="margin-bottom:0;"' : ""}>
            <strong>${escapeHTML(skill.category)}</strong>
            <span>${escapeHTML(skill.description)}</span>
          </div>
        `,
        )
        .join("");
    }

    const projectsContainer = document.getElementById("projects-list");
    if (projectsContainer && Array.isArray(profile.projects)) {
      projectsContainer.innerHTML = profile.projects
        .map((rawProject) => {
          const fallback = getProjectMediaFallback(rawProject.title);
          const project = { ...fallback, ...rawProject };
          const tags = Array.isArray(project.tech_tags)
            ? project.tech_tags
                .map(
                  (tag) => `<span class="tech-tag">${escapeHTML(tag)}</span>`,
                )
                .join("")
            : "";

          const thumbUrl = sanitizeUrl(project.image_url, true);
          const liveUrl = sanitizeActionUrl(project.live_url);
          const repoUrl = sanitizeUrl(project.repo_url);
          const imageAlt =
            project.image_alt || `Preview ${project.title || "Project"}`;
          const isExternalLive = liveUrl && liveUrl.startsWith("http");

          const thumbHtml = thumbUrl
            ? liveUrl
              ? `<a href="${escapeHTML(liveUrl)}"${isExternalLive ? ' target="_blank" rel="noopener noreferrer"' : ""} class="project-thumb" aria-label="Buka ${escapeHTML(project.title)}">
                   <img src="${escapeHTML(thumbUrl)}" alt="${escapeHTML(imageAlt)}" width="960" height="600" loading="lazy">
                 </a>`
              : `<div class="project-thumb">
                   <img src="${escapeHTML(thumbUrl)}" alt="${escapeHTML(imageAlt)}" width="960" height="600" loading="lazy">
                 </div>`
            : "";

          const titleHtml = liveUrl
            ? `<a href="${escapeHTML(liveUrl)}"${isExternalLive ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHTML(project.title)}</a>`
            : escapeHTML(project.title);

          const actions = [];
          if (liveUrl) {
            actions.push(
              `<a href="${escapeHTML(liveUrl)}"${isExternalLive ? ' target="_blank" rel="noopener noreferrer"' : ""} class="btn btn-sm">${escapeHTML(project.live_label || "Lihat Project →")}</a>`,
            );
          }
          if (repoUrl) {
            actions.push(
              `<a href="${escapeHTML(repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link btn-sm"><i class="fa-brands fa-github" aria-hidden="true"></i><span>GitHub</span></a>`,
            );
          }

          const actionsHtml =
            actions.length > 0
              ? `<div class="project-actions">${actions.join("")}</div>`
              : "";

          return `
          <article class="card project-card">
            ${thumbHtml}
            <div class="project-body">
              <div class="project-header">
                <h3>${titleHtml}</h3>
                <span class="project-badge">${escapeHTML(project.badge)}</span>
              </div>
              <p>${escapeHTML(project.description)}</p>
              <div class="project-tags">${tags}</div>
              ${actionsHtml}
            </div>
          </article>
        `;
        })
        .join("");
    }

    const footerLinks = document.getElementById("footer-links");
    if (footerLinks) {
      const socialSpecs = [
        {
          url: sanitizeUrl(profile.whatsapp_url),
          title: "WhatsApp",
          icon: "fa-brands fa-whatsapp",
        },
        {
          url: sanitizeUrl(profile.instagram_url),
          title: "Instagram",
          icon: "fa-brands fa-instagram",
        },
        {
          url: sanitizeUrl(profile.github_url),
          title: "GitHub",
          icon: "fa-brands fa-github",
        },
      ].filter((item) => item.url);

      const socialHtml = socialSpecs
        .map(
          (item) =>
            `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" title="${item.title}" aria-label="${item.title}"><i class="${item.icon}"></i></a>`,
        )
        .join("");

      footerLinks.innerHTML = `${socialHtml}<a href="#hero" style="text-decoration: underline;">Kembali ke Atas</a>`;
    }
  }

  async function loadPortfolioData() {
    if (!supabaseClient) {
      renderProfile(DEFAULT_PROFILE_DATA);
      return;
    }

    try {
      const { data, error } = await supabaseClient
        .from("profiles")
        .select(
          `
          id,
          slug,
          full_name,
          headline,
          hero_subtitle,
          avatar_url,
          about_paragraphs,
          study_program,
          study_focus,
          program_name,
          whatsapp_url,
          instagram_url,
          github_url,
          skills ( id, category, description, sort_order ),
          projects ( * )
        `,
        )
        .eq("slug", PROFILE_SLUG)
        .order("sort_order", { referencedTable: "skills", ascending: true })
        .order("id", { referencedTable: "skills", ascending: true })
        .order("sort_order", { referencedTable: "projects", ascending: true })
        .order("id", { referencedTable: "projects", ascending: true })
        .maybeSingle();

      if (error) throw error;
      if (!data) {
        renderProfile(DEFAULT_PROFILE_DATA);
        return;
      }

      renderProfile({
        ...DEFAULT_PROFILE_DATA,
        ...data,
        about_paragraphs:
          Array.isArray(data.about_paragraphs) &&
          data.about_paragraphs.length > 0
            ? data.about_paragraphs
            : DEFAULT_PROFILE_DATA.about_paragraphs,
        skills:
          Array.isArray(data.skills) && data.skills.length > 0
            ? data.skills
            : DEFAULT_PROFILE_DATA.skills,
        projects:
          Array.isArray(data.projects) && data.projects.length > 0
            ? data.projects
            : DEFAULT_PROFILE_DATA.projects,
      });
    } catch (err) {
      console.warn(
        "Gagal memuat data portofolio dari Supabase, menggunakan data lokal:",
        err,
      );
      renderProfile(DEFAULT_PROFILE_DATA);
    }
  }

  const messageListContainer = document.getElementById("message-list");

  function renderMessages(items) {
    if (!messageListContainer) return;

    if (!items || items.length === 0) {
      messageListContainer.innerHTML =
        '<p style="font-style:italic; color:var(--muted);">Belum ada pesan tersimpan.</p>';
      return;
    }

    messageListContainer.innerHTML = items
      .map(
        (msg) => `
      <div class="card" style="padding:1.2rem;">
        <div style="display:flex; justify-content:space-between; font-size:0.85rem; color:var(--muted); margin-bottom:0.35rem;">
          <strong style="color:var(--text);">
            ${escapeHTML(msg.name)} 
            <span style="font-weight:normal;">(${escapeHTML(maskEmail(msg.email))})</span>
          </strong>
          <span>${formatDate(msg.created_at)}</span>
        </div>
        <div style="font-size:0.95rem; color:var(--muted);">
          ${escapeHTML(msg.message).replace(/\n/g, "<br>")}
        </div>
      </div>
    `,
      )
      .join("");
  }

  async function loadMessages() {
    if (supabaseClient) {
      try {
        const { data, error } = await supabaseClient
          .from("messages")
          .select("id, name, email, message, created_at")
          .order("id", { ascending: false })
          .limit(5);

        if (error) throw error;
        renderMessages(data);
        return;
      } catch (err) {
        console.warn(
          "Gagal memuat pesan dari Supabase, beralih ke data lokal:",
          err,
        );
      }
    }
    renderMessages(localMessages);
  }

  Promise.all([loadPortfolioData(), loadMessages()]);

  const contactForm = document.getElementById("contact-form");
  const alertBox = document.getElementById("contact-alert");
  const alertText = document.getElementById("contact-alert-text");
  const closeAlertBtn = document.getElementById("close-alert");
  const submitBtn = document.getElementById("submit-btn");

  function showAlert(message, type = "success") {
    if (!alertBox || !alertText) return;
    alertText.textContent = message;
    alertBox.style.display = "flex";
    if (type === "error") {
      alertBox.style.background = "#fef2f2";
      alertBox.style.color = "#991b1b";
    } else {
      alertBox.style.background = "var(--surface)";
      alertBox.style.color = "var(--text)";
    }

    setTimeout(() => {
      alertBox.style.display = "none";
    }, 6000);
  }

  if (closeAlertBtn && alertBox) {
    closeAlertBtn.addEventListener("click", () => {
      alertBox.style.display = "none";
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const msgInput = document.getElementById("message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const message = msgInput ? msgInput.value.trim() : "";

      if (!name || name.length < 2) {
        showAlert("Silakan isi nama lengkap minimal 2 karakter.", "error");
        if (nameInput) nameInput.focus();
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        showAlert(
          "Format email tidak valid (contoh: nama@domain.com).",
          "error",
        );
        if (emailInput) emailInput.focus();
        return;
      }

      if (!message || message.length < 5) {
        showAlert(
          "Pesan terlalu pendek, mohon ketik minimal 5 karakter.",
          "error",
        );
        if (msgInput) msgInput.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Mengirim Pesan...";
      }

      try {
        if (supabaseClient) {
          const { error } = await supabaseClient
            .from("messages")
            .insert([{ name, email, message }]);

          if (error) throw error;
        } else {
          const newMsg = {
            id: Date.now(),
            name,
            email,
            message,
            created_at: new Date().toISOString(),
          };
          localMessages.unshift(newMsg);
          localMessages = localMessages.slice(0, 5);
        }

        showAlert(`Terima kasih, ${name}! Pesanmu berhasil terkirim.`);
        contactForm.reset();
        if (charCounter) charCounter.textContent = "0 / 1000";
        await loadMessages();
      } catch (err) {
        console.error("Error pengiriman pesan:", err);
        showAlert(
          "Gagal mengirim pesan ke database. Silakan coba lagi.",
          "error",
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Kirim Pesan";
        }
      }
    });
  }
});
