/* =========================================================
   ✏️  EDIT DI SINI — semua teks & foto diatur dari CONFIG
   ========================================================= */
const CONFIG = {
  name: "Alya",
  company: "DBT Telkom",           // ganti kalau nama kantor/unitnya beda
  role: "Intern",                  // mis. "Intern UI/UX"
  world: "PKL-1",                  // tulisan di HUD atas
  lastDay: "11.12.26",             // hari terakhir magang (HUD atas)
  durationLong: "Waktu",           // stiker: "... yang singkat, tapi penuh makna"
  message:
    "Sampai hari terakhir di 11 Desember 2026, dari rapat, makan siang bareng, sampai pulang naik bus bareng, semuanya jadi lebih seru karena ada kamu. Pintu kami selalu terbuka, jangan lupa mampir ya!",

  // Foto utama Alya (bagian Farewell)
  alyaPhoto: "photos/alya.jpg",

  // Foto kenangan. wide: true = foto lebar (2 kolom) di papan gabus, cocok untuk foto landscape.
  photos: [
    { src: "photos/foto-1.jpg",  caption: "Pose W andalan tim" },
    { src: "photos/foto-2.jpg",  caption: "Girls squad, gaya tunjuk-tunjuk", wide: true },
    { src: "photos/foto-3.jpg",  caption: "Kompak walau gayanya beda-beda", wide: true },
    { src: "photos/foto-4.jpg",  caption: "Rame-rame satu lantai" },
    { src: "photos/foto-5.jpg",  caption: "Salam lima jari 🖐️" },
    { src: "photos/foto-6.jpg",  caption: "Kamera seadanya, gaya maksimal", wide: true },
    { src: "photos/foto-7.jpg",  caption: "Pulang bareng naik bus" },
    { src: "photos/foto-8.jpg",  caption: "Pose imut tanpa aba-aba" },
    { src: "photos/foto-9.jpg",  caption: "Selfie wajib sebelum pulang", wide: true },
    { src: "photos/foto-10.jpg", caption: "Gaya model dadakan" },
    { src: "photos/foto-11.jpg", caption: "Trio di hari terakhir" },
    { src: "photos/foto-12.jpg", caption: "Peace dulu sebelum pamit ✌️" },
    { src: "photos/foto-13.jpg", caption: "Ditunjuk-tunjuk, tanda disayang" },
    { src: "photos/foto-14.jpg", caption: "Foto bareng di hari terakhir 🥹" },
  ],

  // Link opsional di bagian penutup (kosongkan kalau tidak perlu)
  links: [
    // { label: "instagram.com/alya", url: "https://instagram.com/alya" },
  ],
};
/* ========================================================= */

const API = "/api/comments";
const LOCAL_KEY = "alya-guestbook-demo";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Isi teks dari CONFIG ---------- */
CONFIG.nameUpper = CONFIG.name.toUpperCase();
$$("[data-cfg]").forEach((el) => {
  const v = CONFIG[el.dataset.cfg];
  if (v != null) el.textContent = v;
});
document.title = `Stage Clear, ${CONFIG.name}!`;
$("#badgeText").textContent = `${CONFIG.role.toUpperCase()} ✦ STAGE CLEAR ✦ ${CONFIG.nameUpper} ✦ `;

/* ---------- Pixel art (SVG) ---------- */
function pixelSVG(map, pal, s = 4) {
  const h = map.length, w = map[0].length;
  let rects = "";
  map.forEach((row, y) => [...row].forEach((ch, x) => {
    if (pal[ch]) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[ch]}"/>`;
  }));
  return `<svg class="px" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * s}" height="${h * s}" shape-rendering="crispEdges">${rects}</svg>`;
}
const CLOUD = [
  "......XXXX..........",
  ".....XWWWWX..XXX....",
  "...XXWWWWWWXXWWWX...",
  "..XWWWWWWWWWWWWWWX..",
  ".XWWWWWWWWWWWWWWWWX.",
  "XWWWWWWWWWWWWWWWWWWX",
  "XWWSWWWWWWWWWWWSWWWX",
  ".XSSSWWWWSSWWWSSSSX.",
  "..XXXXXXXXXXXXXXXX..",
];
const HEART = [
  ".XX.XX.",
  "XRRXPRX",
  "XRRRRRX",
  ".XRRRX.",
  "..XRX..",
  "...X...",
];
const STAR = [
  "....X....",
  "...XYX...",
  "XXXXYXXXX",
  "XYYYYYYYX",
  ".XYYYYYX.",
  "..XYYYX..",
  ".XYYXYYX.",
  "XYYX.XYYX",
  "XXX...XXX",
];
function hillMap(h) {
  const w = h * 4 + 2, rows = [];
  for (let y = 0; y < h; y++) {
    const half = Math.min(w / 2, 2 + y * 2), c = w / 2;
    let row = "";
    for (let x = 0; x < w; x++) {
      const d = Math.abs(x + 0.5 - c);
      row += d < half - 1 ? ((x * 7 + y * 3) % 11 === 0 && y > 1 ? "D" : "G") : d < half ? "X" : ".";
    }
    rows.push(y === 0 ? row.replace(/G/g, "X") : row);
  }
  return rows;
}
const PAL_CLOUD = { X: "#1b1b3a", W: "#ffffff", S: "#c9dcff" };
const PAL_HEART = { X: "#1b1b3a", R: "#ff4f7b", P: "#ffd0dc" };
const PAL_STAR = { X: "#1b1b3a", Y: "#ffd94a" };
const PAL_HILL = { X: "#1b1b3a", G: "#43b047", D: "#1d6b22" };

/* ---------- Placeholder foto ---------- */
const PAL_PH = [["#ffd6e7", "#ff8fb8"], ["#cfe8ff", "#6aa8ff"], ["#fff1a6", "#ffc94a"], ["#d6f5c9", "#68c15a"], ["#e6dcff", "#9b7bff"], ["#ffe0c7", "#ff9b5a"]];
function placeholder(i, label) {
  const [a, b] = PAL_PH[i % PAL_PH.length];
  let heart = "";
  HEART.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== ".") heart += `<rect x="${x * 12}" y="${y * 12}" width="12.5" height="12.5" fill="#ffffff" opacity="${ch === "X" ? 0.55 : 0.95}"/>`;
  }));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="320" fill="url(#g)"/><g transform="translate(158 104)" shape-rendering="crispEdges">${heart}</g><text x="200" y="232" text-anchor="middle" font-family="monospace" font-size="16" fill="#ffffff" opacity=".95">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function setImg(img, src, i, alt) {
  img.alt = alt || "";
  img.loading = "lazy";
  img.decoding = "async";
  img.onerror = () => { img.onerror = null; img.src = placeholder(i, src.split("/").pop()); };
  img.src = src;
}

/* ---------- HERO: langit, awan, foto melayang ---------- */
(function hero() {
  const sky = $("#sky");
  [[12, 2.6, 70, 0], [30, 1.8, 95, -40], [8, 2, 120, -80], [42, 1.4, 85, -20]].forEach(([top, s, dur, delay]) => {
    const c = document.createElement("div");
    c.className = "cloud";
    c.style.cssText = `top:${top}%;--s:${s};animation-duration:${dur}s;animation-delay:${delay}s`;
    c.innerHTML = pixelSVG(CLOUD, PAL_CLOUD, 4 * s);
    sky.appendChild(c);
  });
  [[30, 30], [68, 24], [50, 14], [16, 44], [86, 50]].forEach(([x, y], i) => {
    const t = document.createElement("div");
    t.className = "twinkle";
    t.style.cssText = `left:${x}%;top:${y}%;animation-delay:${i * 0.45}s`;
    t.innerHTML = i % 2 ? pixelSVG(HEART, PAL_HEART, 3) : pixelSVG(STAR, PAL_STAR, 3);
    sky.appendChild(t);
  });

  const SPOTS = [
    { x: 10, y: 27, w: 150, r: -8 }, { x: 26, y: 15, w: 112, r: 6 },
    { x: 75, y: 15, w: 124, r: -5 }, { x: 90, y: 31, w: 150, r: 8 },
    { x: 7, y: 60, w: 128, r: 5 },   { x: 92, y: 62, w: 120, r: -6 },
    { x: 20, y: 78, w: 116, r: -6 }, { x: 79, y: 78, w: 138, r: -7 },
    { x: 34, y: 86, w: 90, r: 4 },   { x: 64, y: 87, w: 96, r: -4 },
  ];
  const cloud = $("#photoCloud");
  CONFIG.photos.slice(0, SPOTS.length).forEach((p, i) => {
    const s = SPOTS[i];
    const b = document.createElement("button");
    b.className = "float-card";
    b.setAttribute("aria-label", `Lihat foto: ${p.caption}`);
    b.style.cssText = `--x:${s.x}%;--y:${s.y}%;--w:${s.w}px;--r:${s.r}deg;--d:${5 + (i % 4)}s;z-index:${i % 3}`;
    b.dataset.depth = (0.4 + (i % 4) * 0.35).toFixed(2);
    const inner = document.createElement("div");
    inner.className = "inner";
    inner.style.animationDelay = `${-i * 0.7}s`;
    const img = document.createElement("img");
    setImg(img, p.src, i, p.caption);
    inner.appendChild(img);
    b.appendChild(inner);
    b.addEventListener("click", () => openLightbox(i));
    cloud.appendChild(b);
  });

  if (!reduceMotion && matchMedia("(pointer:fine)").matches) {
    const cards = $$(".float-card");
    $(".hero").addEventListener("pointermove", (e) => {
      const mx = e.clientX / innerWidth - 0.5, my = e.clientY / innerHeight - 0.5;
      cards.forEach((c) => {
        const d = +c.dataset.depth;
        c.style.setProperty("--px", `${-mx * 40 * d}px`);
        c.style.setProperty("--py", `${-my * 30 * d}px`);
      });
    });
  }

  const addHills = (el) => {
    [[6, 7], [58, 5], [84, 4]].forEach(([left, h]) => {
      const w = document.createElement("div");
      w.innerHTML = pixelSVG(hillMap(h), PAL_HILL, 10);
      const svg = w.firstChild;
      svg.style.left = `${left}%`;
      el.appendChild(svg);
    });
  };
  addHills($("#hills"));
  addHills($("#hills2"));
})();

/* ---------- FAREWELL photo ---------- */
setImg($("#alyaPhoto"), CONFIG.alyaPhoto, 1, `Foto ${CONFIG.name}`);
$("#alyaPhoto").loading = "eager";

/* ---------- JOURNEY corkboard ---------- */
(function cork() {
  const cork = $("#cork");
  const ROT = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2, -3.5, 1, -1, 3.5];
  const PINS = ["#e8425a", "#3b7bff", "#ffb020", "#2fae5a"];
  CONFIG.photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = `polaroid ${i % 3 === 1 ? "pin" : "tape"}${p.wide ? " wide" : ""}`;
    fig.style.setProperty("--r", `${ROT[i % ROT.length]}deg`);
    fig.style.setProperty("--pc", PINS[i % PINS.length]);
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `Lihat foto: ${p.caption}`);
    const img = document.createElement("img");
    setImg(img, p.src, i, p.caption);
    const cap = document.createElement("figcaption");
    cap.textContent = p.caption;
    fig.append(img, cap);
    fig.addEventListener("click", () => openLightbox(i));
    fig.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); } });
    cork.appendChild(fig);
  });
})();

/* ---------- MEMORY LANE (galeri melengkung) ---------- */
(function lane() {
  const ring = $("#ring"), stage = $("#ringStage"), bar = $("#ringProgress");
  const N = CONFIG.photos.length;
  let cur = 0, timer = null;

  const cards = CONFIG.photos.map((p, i) => {
    const b = document.createElement("button");
    b.className = "lane-card";
    b.setAttribute("aria-label", `Lihat foto: ${p.caption}`);
    const img = document.createElement("img");
    setImg(img, p.src, i, p.caption);
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `Memori #${i + 1}`;
    const cap = document.createElement("span");
    cap.className = "cap";
    cap.textContent = p.caption;
    b.append(img, tag, cap);
    b.addEventListener("click", () => {
      if (moved) return;
      const rel = relOf(i);
      rel === 0 ? openLightbox(i) : go(cur + rel);
    });
    ring.appendChild(b);
    return b;
  });
  bar.style.width = `${100 / N}%`;

  function relOf(i) {
    let rel = (((i - cur) % N) + N) % N;
    if (rel > N / 2) rel -= N;
    return rel;
  }
  function layout() {
    const cw = cards[0].offsetWidth || 200;
    cards.forEach((c, i) => {
      const rel = relOf(i), a = Math.abs(rel);
      c.style.transform = `translateX(${rel * cw * 1.04}px) translateZ(${a * a * 30}px) rotateY(${-rel * 17}deg)`;
      c.style.opacity = a > 3 ? 0 : 1;
      c.style.pointerEvents = a > 3 ? "none" : "auto";
      c.style.filter = a === 0 ? "none" : `brightness(${1 - a * 0.12})`;
      c.tabIndex = a === 0 ? 0 : -1;
    });
    bar.style.left = `${(((cur % N) + N) % N) / N * 100}%`;
  }
  function go(n) { cur = ((n % N) + N) % N; layout(); }
  function play() { if (!reduceMotion) { stop(); timer = setInterval(() => go(cur + 1), 3400); } }
  function stop() { clearInterval(timer); }

  $("#prev").addEventListener("click", () => { go(cur - 1); play(); });
  $("#next").addEventListener("click", () => { go(cur + 1); play(); });
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { go(cur - 1); play(); }
    if (e.key === "ArrowRight") { go(cur + 1); play(); }
  });
  stage.addEventListener("mouseenter", stop);
  stage.addEventListener("mouseleave", play);

  let sx = null, moved = false;
  stage.addEventListener("pointerdown", (e) => { sx = e.clientX; moved = false; });
  stage.addEventListener("pointerup", (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 40) { moved = true; go(cur + (dx < 0 ? 1 : -1)); play(); setTimeout(() => (moved = false), 50); }
    sx = null;
  });

  addEventListener("resize", layout);
  layout();
  play();
})();

/* ---------- LIGHTBOX ---------- */
const lb = $("#lightbox");
let lbIndex = 0;
function openLightbox(i) {
  lbIndex = (i + CONFIG.photos.length) % CONFIG.photos.length;
  const p = CONFIG.photos[lbIndex];
  setImg($("#lbImg"), p.src, lbIndex, p.caption);
  $("#lbImg").loading = "eager";
  $("#lbCap").textContent = p.caption;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  $("#lbClose").focus();
}
function closeLightbox() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => openLightbox(lbIndex - 1));
$("#lbNext").addEventListener("click", () => openLightbox(lbIndex + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
  if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
});

/* ---------- FOOTER links ---------- */
const linksEl = $("#links");
CONFIG.links.forEach((l) => {
  const a = document.createElement("a");
  a.href = l.url; a.target = "_blank"; a.rel = "noopener";
  a.textContent = l.label;
  linksEl.appendChild(a);
});

/* ---------- GUESTBOOK / KOMENTAR ---------- */
(function guestbook() {
  const form = $("#commentForm"), notesEl = $("#notes"), statusEl = $("#formStatus");
  const countEl = $("#count"), btn = $("#submitBtn"), demoNote = $("#demoNote");
  const COLORS = { yellow: "#fff1a6", pink: "#ffd3e2", blue: "#cfe8ff", green: "#d6f5c9" };
  const adminKey = new URLSearchParams(location.search).get("admin");
  let comments = [];
  let demo = false;

  const BULAN = ["JANUARI", "FEBRUARI", "MARET", "APRIL", "MEI", "JUNI", "JULI", "AGUSTUS", "SEPTEMBER", "OKTOBER", "NOVEMBER", "DESEMBER"];
  const now = new Date();
  $("#pageDate").textContent = `${BULAN[now.getMonth()]} '${String(now.getFullYear()).slice(2)} | UNTUK ${CONFIG.nameUpper}`;

  const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);
  function timeAgo(t) {
    const s = Math.floor((Date.now() - t) / 1000);
    if (s < 60) return "baru saja";
    if (s < 3600) return `${Math.floor(s / 60)} menit lalu`;
    if (s < 86400) return `${Math.floor(s / 3600)} jam lalu`;
    if (s < 86400 * 7) return `${Math.floor(s / 86400)} hari lalu`;
    return new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  }

  function noteEl(c, isNew) {
    const n = document.createElement("article");
    n.className = "note" + (isNew ? " new" : "");
    n.style.setProperty("--nc", COLORS[c.color] || COLORS.yellow);
    n.style.setProperty("--r", `${(Math.abs(hash(c.id)) % 7) - 3}deg`);
    const msg = document.createElement("p");
    msg.className = "msg";
    msg.textContent = c.message;
    const by = document.createElement("p");
    by.className = "by";
    by.textContent = `— ${c.name}`;
    const sm = document.createElement("small");
    sm.textContent = [c.role, timeAgo(c.createdAt)].filter(Boolean).join(" · ");
    by.appendChild(sm);
    n.append(msg, by);
    if (adminKey && !demo) {
      const del = document.createElement("button");
      del.className = "del";
      del.textContent = "×";
      del.title = "Hapus pesan";
      del.addEventListener("click", () => removeComment(c.id));
      n.appendChild(del);
    }
    return n;
  }

  function render(newId) {
    notesEl.innerHTML = "";
    if (!comments.length) {
      const e = document.createElement("p");
      e.className = "empty";
      e.textContent = "Belum ada pesan. Jadilah yang pertama! ✍️";
      notesEl.appendChild(e);
    }
    comments.forEach((c) => notesEl.appendChild(noteEl(c, c.id === newId)));
    $("#commentCount").textContent = `${comments.length} pesan`;
  }

  const loadLocal = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY)) || []; } catch { return []; } };
  const saveLocal = () => { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(comments.slice(0, 200))); } catch {} };

  function enterDemo(reason) {
    demo = true;
    demoNote.hidden = false;
    demoNote.textContent = reason === 503
      ? "Mode demo: database komentar belum terhubung di Vercel, jadi pesan cuma tersimpan di browser ini. Lihat README langkah 4."
      : "Mode demo (dibuka tanpa server): pesan cuma tersimpan di browser ini. Setelah di-deploy ke Vercel + database terhubung, semua orang bisa lihat pesannya.";
    comments = loadLocal();
  }

  async function load() {
    try {
      const r = await fetch(API, { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!r.ok) throw r.status;
      const data = await r.json();
      if (!Array.isArray(data)) throw 0;
      comments = data;
    } catch (code) {
      enterDemo(code);
    }
    render();
  }

  async function removeComment(id) {
    if (!confirm("Hapus pesan ini?")) return;
    const r = await fetch(`${API}?id=${encodeURIComponent(id)}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    if (r.ok) { comments = comments.filter((c) => c.id !== id); render(); }
    else alert("Gagal menghapus (cek admin key).");
  }

  const msgField = form.elements.message;
  msgField.addEventListener("input", () => { countEl.textContent = `${msgField.value.length}/500`; });

  function setStatus(text, type) { statusEl.textContent = text; statusEl.className = `form-status ${type || ""}`; }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = form.elements;
    const payload = {
      name: f.name.value.trim(),
      role: f.role.value.trim(),
      message: f.message.value.trim(),
      color: form.querySelector('input[name="color"]:checked')?.value || "yellow",
      website: f.website.value,
    };
    if (!payload.name) { setStatus("Namanya diisi dulu ya 🙂", "err"); f.name.focus(); return; }
    if (payload.message.length < 2) { setStatus("Pesannya masih kosong nih.", "err"); f.message.focus(); return; }

    btn.disabled = true;
    setStatus("Lagi nempel kertasnya…");
    try {
      let c;
      if (demo) {
        c = { id: String(Date.now()) + Math.random().toString(36).slice(2, 6), name: payload.name.slice(0, 40), role: payload.role.slice(0, 40), message: payload.message.slice(0, 500), color: payload.color, createdAt: Date.now() };
        comments.unshift(c);
        saveLocal();
      } else {
        const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const data = await r.json().catch(() => ({}));
        if (r.status === 429) throw new Error("Pelan-pelan ya, tunggu sebentar lalu coba lagi.");
        if (!r.ok) throw new Error(data.error || "Gagal mengirim. Coba lagi ya.");
        c = data;
        comments.unshift(c);
      }
      render(c.id);
      form.reset();
      countEl.textContent = "0/500";
      setStatus(`Makasih! Pesanmu sudah ditempel buat ${CONFIG.name} ♥`, "ok");
      notesEl.scrollTo({ top: 0, behavior: "smooth" });
      if (innerWidth < 900) notesEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setStatus(err.message || "Gagal mengirim. Coba lagi ya.", "err");
    } finally {
      btn.disabled = false;
    }
  });

  load();
  // segarkan pesan baru tiap 30 detik
  setInterval(async () => {
    if (demo || document.hidden) return;
    try {
      const r = await fetch(API, { cache: "no-store" });
      if (r.ok) { const d = await r.json(); if (Array.isArray(d) && d.length !== comments.length) { comments = d; render(); } }
    } catch {}
  }, 30000);
})();

/* ---------- Animasi muncul & nav aktif ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

const navLinks = $$(".dock a");
const navIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["top", "farewell", "journey", "lane", "guestbook"].forEach((id) => navIO.observe(document.getElementById(id)));
