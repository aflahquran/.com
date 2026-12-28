
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = t => String(t || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const photo = (src, name, fallback = "male.svg") => `<div class="frame"><img src="${esc(src || fallback)}" alt="${esc(name)}" onerror="this.onerror=null;this.src='${fallback}'"></div>`;

const teachers = [
  ["Mufti Abdul Hameed", "m.webp", 15, "Senior Islamic Scholar and Teacher", "With 15 years of experience, Mufti Abdul Hameed is devoted to Quranic education and Islamic scholarship. His teaching gives careful attention to correct Tajweed, so that students recite with accuracy and confidence. Beyond recitation, he guides learners to understand Islamic values and to grow in character, discipline and love for the Quran."],
  ["Mufti Umar Mujahid", "t1.webp", 17, "Islamic Scholar and Teacher", "Mufti Umar Mujahid brings 17 years of experience to the classroom. As a Hafiz, Qari, Aalim and Mufti, he combines knowledge of the Quran with Islamic studies. He is committed to educating students patiently and helping each learner progress with understanding and good manners."]];

$("#teachers").innerHTML = teachers.map(([n, img, y, role, bio]) => `<article class="card">${photo(img, n)}<h3>${n}</h3><strong>${role}</strong><p>Hafiz-e-Quran, Qari, Aalim, Mufti, Islamic Studies Specialist<br>${y} Years of Experience</p><p>${bio}</p></article>`).join("");

const courses = [
  ["Quran Reading", "book-open", "Suited to beginners. Start with the Arabic letters and their sounds, then join them into words and verses."],
  ["Quran with Tajweed", "microphone-lines", "Practise makharij and the rules of recitation with a teacher who listens and corrects."],
  ["Hifz-ul-Quran", "book-quran", "A committed programme for memorizing the whole Quran, with new lessons and regular revision."],
  ["Quran Memorization", "brain", "For learners who want to memorize chosen surahs for prayer and daily life."],
  ["Basic Islamic Education", "mosque", "Learn the basic beliefs, wudu, salah, daily duas and Islamic manners."],
  ["Islamic Studies", "scroll", "Explore Islamic belief, worship, the life of the Prophet ﷺ and everyday conduct."],
  ["Arabic and Quranic Understanding", "language", "Build Quranic vocabulary and basic grammar to follow the meaning of the verses."],
  ["Wafaq-ul-Madaris Exam Preparation", "graduation-cap", "Study support, revision and practice for students preparing for examinations."]];

$("#courseList").innerHTML = courses.map(([n, i, d]) => `<article class="card"><i class="fa-solid fa-${i}"></i><h3>${n}</h3><p>${d}</p><details><summary>Learn More</summary><p>Message us on WhatsApp for class timings and details of ${n}.</p></details><button type="button" class="btn" data-enroll="${n}">Enroll Now</button></article>`).join("");

$("#courseSelect").innerHTML += courses.map(c => `<option>${c[0]}</option>`).join("");

const cards = (id, list, title, empty) => $(id).innerHTML = list.length ? list.map((x, i) => `<article class="card">${title === "name" ? photo(`${id === "#female" ? "f" : "m"}${i + 1}.webp`, x.name, id === "#female" ? "female.svg" : "male.svg") : `<h3>${esc(x[title])}</h3><p>${esc(x.detail)}</p>`}</article>`).join("") : (empty.startsWith("<") ? empty : `<p>${empty}</p>`);

cards("#results", CONFIG.results, "title", ["Examination Results", "Position Holders", "Hifz Achievements"].map(t => `<article class="card slot"><i class="fa-solid fa-award"></i><h3>${t}</h3><p>Verified details will be added by the academy.</p></article>`).join(""));

cards("#male", CONFIG.male, "name", "Student profiles will be added with permission.");
cards("#female", CONFIG.female, "name", "Student profiles will be added with permission.");

$$(".social").forEach(box => box.innerHTML = Object.entries(CONFIG.social).map(([k, url]) => `<a ${url ? `href="${esc(url)}" target="_blank" rel="noopener"` : 'title="Link coming soon"'} aria-label="${k}"><i class="fa-brands fa-${k}"></i></a>`).join(""));

if (CONFIG.downloadUrl) {
  $("#download").href = CONFIG.downloadUrl;
  $("#download").target = "_blank";
} else {
  $("#download").onclick = () => alert("Download link coming soon.");
}

const menu = $("#menu"), menuBtn = $("#menuBtn");
const setMenu = open => {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
};

menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));

document.addEventListener("click", e => {
  const t = e.target;

  if (t.closest("#menu a, #menu [data-enroll]")) setMenu(false);

  const en = t.closest("[data-enroll]");

  if (en) {
    $("#courseSelect").value = en.dataset.enroll;
    $("#enroll").showModal();
  }

  if (t.closest("[data-open]")) $("#" + t.closest("[data-open]").dataset.open).showModal();

  if (t.closest("[data-close]")) t.closest("dialog").close();
});

const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$("nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id))), { rootMargin: "-40% 0px -55%" });

$$("main section").forEach(s => io.observe(s));

$("#year").textContent = new Date().getFullYear();

const topBtn = $(".top");

addEventListener("scroll", () => topBtn.hidden = scrollY < 600, { passive: true });

topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add("in");
    reveal.unobserve(e.target);
  }
}));

$$("main section:not(.hero) > h2").forEach(h => reveal.observe(h));
