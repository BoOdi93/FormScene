/* =====================================================================
   FormaWorkbench — Logique applicative (SPA sans dépendance)
   ===================================================================== */

const STORE_KEY = "formaworkbench-progress-v1";

let state = {
  view: "home",
  moduleId: null,
  lessonIndex: 0,
  quizIndex: 0,
  quizScore: 0,
  quizAnswers: [],
  lastResult: null,
  term: null,
  quizExplIndex: null
};

/* ------------------------- Progression ------------------------- */

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* stockage indisponible */ }
  return { completedLessons: {}, quizResults: {} };
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(progress));
  } catch (e) { /* ignorer */ }
}

function lessonKey(moduleId, index) {
  return moduleId + "#" + index;
}

function moduleCompletedLessons(mod) {
  return mod.lessons.filter((_, i) => progress.completedLessons[lessonKey(mod.id, i)]).length;
}

function moduleScore(mod) {
  const r = progress.quizResults[mod.id];
  return r ? Math.round((r.score / r.total) * 100) : null;
}

function moduleProgress(mod) {
  const lessons = moduleCompletedLessons(mod);
  const quiz = progress.quizResults[mod.id];
  const lessonPart = lessons / mod.lessons.length;
  const quizPart = quiz ? 1 : 0;
  return Math.round(((lessonPart + quizPart) / 2) * 100);
}

function globalProgress() {
  const total = MODULES.reduce((s, m) => s + moduleProgress(m), 0);
  return Math.round(total / MODULES.length);
}

/* ------------------------- Navigation ------------------------- */

function go(view, moduleId, index) {
  state.view = view;
  state.moduleId = moduleId || null;
  state.term = null;
  state.quizExplIndex = null;
  if (view === "lesson") state.lessonIndex = index || 0;
  if (view === "quiz") {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswers = [];
    state.lastResult = null;
  }
  render();
  window.scrollTo({ top: 0 });
}

/* ------------------------- Rendu ------------------------- */

function render() {
  const app = document.getElementById("app");
  let html = "";
  if (state.view === "home") html = renderHome();
  else if (state.view === "module") html = renderModule(getModule());
  else if (state.view === "lesson") html = renderLesson(getModule());
  else if (state.view === "quiz") html = renderQuiz(getModule());
  else if (state.view === "result") html = renderResult(getModule());
  if (state.term) html += renderTermModal();
  if (state.quizExplIndex !== null) html += renderExplModal();
  app.innerHTML = html;
  bindEvents();
}

function getModule() {
  return MODULES.find(m => m.id === state.moduleId);
}

function isWordChar(c) {
  return /[a-zà-öø-ÿ0-9]/i.test(c);
}

function renderTerms(text, moduleId) {
  if (typeof GLOSSAIRE === "undefined" || !text) return text;
  const terms = GLOSSAIRE
    .filter(t => t.scope.includes(moduleId))
    .flatMap(t => [t.label, ...(t.aliases || [])].map(label => ({ id: t.id, label })))
    .sort((a, b) => b.label.length - a.label.length);
  if (!terms.length) return text;

  const used = [];
  let out = "";
  let i = 0;
  while (i < text.length) {
    let matched = null;
    for (const t of terms) {
      if (used.some(u => i < u.end && i + t.label.length > u.start)) continue;
      if (text.slice(i, i + t.label.length).toLowerCase() !== t.label.toLowerCase()) continue;
      const before = i > 0 ? text[i - 1] : "";
      const after = text[i + t.label.length] || "";
      if (isWordChar(before) || isWordChar(after)) continue;
      matched = t;
      break;
    }
    if (matched) {
      used.push({ start: i, end: i + matched.label.length });
      out += `<button class="term-link" data-action="open-term" data-term="${matched.id}">${matched.label}</button>`;
      i += matched.label.length;
    } else {
      out += text[i];
      i++;
    }
  }
  return out;
}

function renderTermModal() {
  const t = GLOSSAIRE.find(g => g.id === state.term);
  if (!t) return "";
  const mod = getModule();
  const accent = mod ? mod.color : "#f59e0b";
  return `
    <div class="term-overlay">
      <div class="term-modal" role="dialog" aria-modal="true" style="--accent:${accent}">
        <button class="back-btn" data-action="close-term">← Retour à la fiche</button>
        <header class="lesson-header" style="--accent:${accent}">
          <span class="lesson-counter">Sous-fiche</span>
          <h2>${t.title}</h2>
        </header>
        <div class="lesson-figure" style="--accent:${accent}">
          ${renderFigure(t.figure)}
        </div>
        <div class="lesson-body">
          ${t.body.map(p => `<p>${p}</p>`).join("")}
        </div>
        <button class="btn primary" data-action="close-term">← Retour à la fiche</button>
      </div>
    </div>
  `;
}

function renderExplModal() {
  const mod = getModule();
  if (!mod) return "";
  const q = mod.quiz[state.quizExplIndex];
  if (!q || !q.expl) return "";
  return `
    <div class="term-overlay">
      <div class="term-modal" role="dialog" aria-modal="true" style="--accent:${mod.color}">
        <button class="back-btn" data-action="close-expl">← Retour au récapitulatif</button>
        <header class="lesson-header" style="--accent:${mod.color}">
          <span class="lesson-counter">Corrigé</span>
          <h2>${q.q}</h2>
        </header>
        <div class="lesson-body">
          <p class="expl-answer">✅ Bonne réponse : <b>${q.choices[q.answer]}</b></p>
          <p>${q.expl}</p>
          <p class="expl-hint">💡 Fermez cette fenêtre puis cliquez une autre réponse ✘ du récapitulatif pour voir son corrigé.</p>
        </div>
        <button class="btn primary" data-action="close-expl">← Retour au récapitulatif</button>
      </div>
    </div>
  `;
}

function renderFigure(figureId) {
  const d = typeof DIAGRAMS !== "undefined" ? DIAGRAMS[figureId] : null;
  if (!d) return "";
  let svg = d.svg;
  let hits = 0;
  if (typeof HOTSPOTS !== "undefined" && HOTSPOTS[figureId]) {
    const spots = HOTSPOTS[figureId];
    svg = svg.replace(/<text([^>]*)>([\s\S]*?)<\/text>/g, (m, attrs, content) => {
      if (/data-action/.test(attrs)) return m;
      const plain = content.replace(/<[^>]+>/g, "").trim().toLowerCase();
      for (const s of spots) {
        const l = s.label.toLowerCase();
        if (plain === l || (l.length >= 4 && plain.includes(l))) {
          hits++;
          return `<text${attrs} class="hotspot" data-action="open-term" data-term="${s.term}">${content}</text>`;
        }
      }
      return m;
    });
  }
  const hint = hits ? `<div class="figure-hint">💡 Cliquez sur les éléments du schéma pour ouvrir une sous-fiche explicative</div>` : "";
  return svg + `<figcaption>${d.caption}</figcaption>${hint}`;
}

function renderHome() {
  const pct = globalProgress();
  const cards = MODULES.map(m => {
    const p = moduleProgress(m);
    const done = moduleCompletedLessons(m);
    const score = moduleScore(m);
    return `
      <article class="module-card" style="--accent:${m.color}" data-action="open-module" data-module="${m.id}">
        <div class="module-icon">${m.icon}</div>
        <h2>${m.title}</h2>
        <p class="module-subtitle">${m.subtitle}</p>
        <div class="module-stats">
          <span>📄 ${m.lessons.length} fiches</span>
          <span>✅ ${done}/${m.lessons.length} terminées</span>
          ${score !== null ? `<span>🎯 Quiz : ${score}%</span>` : `<span>🎯 Quiz : à faire</span>`}
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
      </article>
    `;
  }).join("");

  return `
    <section class="hero">
      <h1>FormaWorkbench 📡</h1>
      <p class="hero-tagline">Maîtriser Wireless Workbench (Shure) : inventaire, scan RF, coordination des fréquences, monitoring</p>
      <div class="hero-progress">
        <div class="progress-track large"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="hero-progress-label">Progression globale : <b>${pct}%</b></span>
      </div>
    </section>
    <section class="module-grid">${cards}</section>
    <a class="cross-link" href="../#son" style="--cross-accent:#f59e0b">
      <span class="cross-link-icon">🎧</span>
      <span class="cross-link-body">
        <b>Formascène — module Son</b>
        <span class="cross-link-sub">Retour aux fiches Son : HF, fréquences, Dante &amp; Wireless Workbench</span>
      </span>
      <span class="cross-link-arrow">→</span>
    </a>
    <a class="cross-link" href="../" style="--cross-accent:#f59e0b">
      <span class="cross-link-icon">🎭</span>
      <span class="cross-link-body">
        <b>Formascène</b>
        <span class="cross-link-sub">Formation des techniciens de scène — électricité, son, lumière, vidéo</span>
      </span>
      <span class="cross-link-arrow">→</span>
    </a>
    <section class="safety-note">
      📡 <b>Support indépendant :</b> Wireless Workbench est un logiciel <b>gratuit</b> édité par Shure.
      Ce site est un support pédagogique — pour les téléchargements et la documentation officielle : <b>shure.com</b> (rubrique Wireless Workbench).
      <b>Shure</b>, <b>Wireless Workbench</b>, <b>Axient</b>, <b>SLX-D</b>, <b>QLX-D</b>, <b>ULX-D</b> et <b>PSM</b> sont des marques ou marques déposées de <b>Shure Incorporated</b>, citées à titre de référence uniquement. Ce site est indépendant et n'est pas affilié, approuvé ni sponsorisé par Shure Incorporated — aucune capture d'interface n'est utilisée à ce jour.
    </section>
  `;
}

function renderModule(mod) {
  const lessons = mod.lessons.map((l, i) => {
    const done = !!progress.completedLessons[lessonKey(mod.id, i)];
    return `
      <li class="lesson-item ${done ? "done" : ""}" data-action="open-lesson" data-module="${mod.id}" data-index="${i}">
        <span class="lesson-check">${done ? "✔" : i + 1}</span>
        <span class="lesson-title">${l.title}</span>
        <span class="lesson-arrow">→</span>
      </li>
    `;
  }).join("");

  const score = moduleScore(mod);
  return `
    <button class="back-btn" data-action="home">← Accueil</button>
    <header class="module-header" style="--accent:${mod.color}">
      <span class="module-icon small">${mod.icon}</span>
      <div>
        <h1>${mod.title}</h1>
        <p>${mod.subtitle}</p>
      </div>
    </header>
    <ol class="lesson-list">${lessons}</ol>
    ${mod.cross ? `
    <a class="cross-link" href="${mod.cross.href}" style="--cross-accent:${mod.cross.color}">
      <span class="cross-link-icon">${mod.cross.icon}</span>
      <span class="cross-link-body">
        <b>${mod.cross.title}</b>
        <span class="cross-link-sub">${mod.cross.sub}</span>
      </span>
      <span class="cross-link-arrow">→</span>
    </a>` : ""}
    <div class="quiz-cta">
      <h3>Quiz de validation</h3>
      <p>${mod.quiz.length} questions. Score minimum conseillé : 75 %.</p>
      ${score !== null ? `<p class="quiz-score-last">Dernier score : <b>${score}%</b> (${progress.quizResults[mod.id].score}/${progress.quizResults[mod.id].total})</p>` : ""}
      <button class="btn primary" data-action="start-quiz" data-module="${mod.id}">Lancer le quiz</button>
    </div>
  `;
}

function renderLesson(mod) {
  const i = state.lessonIndex;
  const lesson = mod.lessons[i];
  const total = mod.lessons.length;
  const isLast = i === total - 1;

  return `
    <button class="back-btn" data-action="open-module" data-module="${mod.id}">← ${mod.title}</button>
    <header class="lesson-header" style="--accent:${mod.color}">
      <span class="lesson-counter">Fiche ${i + 1} / ${total}</span>
      <h1>${lesson.title}</h1>
    </header>
    <div class="lesson-figure" style="--accent:${mod.color}">
      ${renderFigure(lesson.figure)}
    </div>
    <div class="lesson-body">
      ${lesson.body.map(p => `<p>${renderTerms(p, mod.id)}</p>`).join("")}
    </div>
    <div class="lesson-nav">
      ${i > 0 ? `<button class="btn" data-action="prev-lesson">← Fiche précédente</button>` : "<span></span>"}
      ${!isLast
        ? `<button class="btn primary" data-action="next-lesson">Fiche suivante →</button>`
        : `<button class="btn primary" data-action="start-quiz">Quiz du module →</button>`}
    </div>
  `;
}

function renderQuiz(mod) {
  const q = mod.quiz[state.quizIndex];
  const total = mod.quiz.length;
  const chosen = state.quizAnswers[state.quizIndex];

  return `
    <button class="back-btn" data-action="open-module" data-module="${mod.id}">← Quitter le quiz</button>
    <header class="quiz-header" style="--accent:${mod.color}">
      <span class="lesson-counter">Question ${state.quizIndex + 1} / ${total}</span>
      <div class="progress-track"><div class="progress-fill" style="width:${(state.quizIndex / total) * 100}%"></div></div>
    </header>
    <div class="quiz-question">
      <h2>${q.q}</h2>
      <div class="quiz-choices">
        ${q.choices.map((c, ci) => {
          const cls = chosen === ci ? "selected" : "";
          return `<button class="choice ${cls}" data-action="answer" data-choice="${ci}">${c}</button>`;
        }).join("")}
      </div>
    </div>
    ${chosen !== undefined ? `
      <div class="quiz-footer">
        <button class="btn primary" data-action="next-question">
          ${state.quizIndex === total - 1 ? "Voir mon résultat" : "Question suivante →"}
        </button>
      </div>
    ` : ""}
  `;
}

function renderResult(mod) {
  const r = state.lastResult;
  const pct = Math.round((r.score / r.total) * 100);
  const passed = pct >= 75;

  return `
    <button class="back-btn" data-action="open-module" data-module="${mod.id}">← ${mod.title}</button>
    <div class="result-card ${passed ? "pass" : "fail"}" style="--accent:${mod.color}">
      <div class="result-emoji">${passed ? "🎉" : "📚"}</div>
      <h1>${passed ? "Module validé !" : "À retravailler"}</h1>
      <p class="result-score">Score : <b>${r.score} / ${r.total}</b> (${pct} %)</p>
      <p class="result-msg">${passed
        ? "Vous maîtrisez les fondamentaux de ce module. Passez au suivant !"
        : "Relisez les fiches ci-dessous, puis retentez le quiz."}</p>
      <div class="result-details">
        ${r.detail.map((d, i) => `
          <button class="result-line ${d.ok ? "ok" : "ko"}" data-action="open-expl" data-index="${i}">
            <span class="result-mark">${d.ok ? "✔" : "✘"}</span>
            <span>${mod.quiz[i].q}</span>
          </button>
        `).join("")}
      </div>
      <p class="expl-hint">💡 Cliquez sur une réponse pour voir son corrigé.</p>
      <div class="lesson-nav">
        <button class="btn" data-action="open-module" data-module="${mod.id}">Revoir les fiches</button>
        <button class="btn primary" data-action="retry-quiz" data-module="${mod.id}">Refaire le quiz</button>
      </div>
    </div>
  `;
}

/* ------------------------- Événements ------------------------- */

function bindEvents() {
  document.querySelectorAll("[data-action]").forEach(el => {
    el.addEventListener("click", e => {
      const action = el.dataset.action;

      if (action === "open-term") { state.term = el.dataset.term; render(); return; }
      if (action === "close-expl") { state.quizExplIndex = null; render(); return; }
      if (action === "open-expl") { state.quizExplIndex = parseInt(el.dataset.index, 10); render(); return; }
      if (action === "close-term") { state.term = null; render(); return; }

      if (action === "home") { go("home"); return; }
      if (action === "open-module") { go("module", el.dataset.module || state.moduleId); return; }

      const mod = getModule();

      if (action === "open-lesson") go("lesson", el.dataset.module, parseInt(el.dataset.index, 10));
      else if (action === "prev-lesson") { state.term = null; state.lessonIndex--; render(); window.scrollTo({ top: 0 }); }
      else if (action === "next-lesson") {
        state.term = null;
        markLessonDone();
        state.lessonIndex++;
        render();
        window.scrollTo({ top: 0 });
      }
      else if (action === "start-quiz") {
        if (state.view === "lesson") markLessonDone();
        go("quiz", state.moduleId);
      }
      else if (action === "answer") {
        state.term = null;
        state.quizAnswers[state.quizIndex] = parseInt(el.dataset.choice, 10);
        render();
      }
      else if (action === "next-question") {
        const correct = mod.quiz[state.quizIndex].answer;
        state.term = null;
        state.quizExplIndex = null;
        if (state.quizAnswers[state.quizIndex] === correct) state.quizScore++;
        if (state.quizIndex === mod.quiz.length - 1) finishQuiz(mod);
        else { state.quizIndex++; render(); window.scrollTo({ top: 0 }); }
      }
      else if (action === "retry-quiz") go("quiz", state.moduleId);
    });
  });
}

function markLessonDone() {
  const mod = getModule();
  progress.completedLessons[lessonKey(mod.id, state.lessonIndex)] = true;
  saveProgress();
}

function finishQuiz(mod) {
  const detail = mod.quiz.map((q, i) => ({
    ok: state.quizAnswers[i] === q.answer
  }));
  state.lastResult = { score: state.quizScore, total: mod.quiz.length, detail };
  const previous = progress.quizResults[mod.id];
  if (!previous || state.quizScore > previous.score) {
    progress.quizResults[mod.id] = { score: state.quizScore, total: mod.quiz.length };
    saveProgress();
  }
  state.view = "result";
  render();
  window.scrollTo({ top: 0 });
}

document.addEventListener("DOMContentLoaded", render);
