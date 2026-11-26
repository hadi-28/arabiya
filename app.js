(() => {
  "use strict";
  const data = window.ARABIYA_DATA;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const safeRead = (key, fallback) => {
    try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
    catch { return fallback; }
  };
  const safeWrite = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  };
  const toast = (message) => {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => node.classList.remove("show"), 2300);
  };
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);

  let activeClass = "X";
  let currentLesson = null;
  let completedLessons = safeRead("arabiyaV2Completed", []);
  let totalScore = Number(localStorage.getItem("arabiyaV2Score") || 0);
  $("#year").textContent = new Date().getFullYear();
  $("#lessonTotal").textContent = Object.values(data.classes).reduce((sum, items) => sum + items.length, 0);
  $("#vocabTotal").textContent = `${data.vocabulary.length}+`;

  // Navigation
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.textContent = opened ? "×" : "☰";
  });
  $$(".nav-link").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
  const navLinks = $$(".nav-link:not(.nav-cta)");
  const observedSections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, {rootMargin:"-35% 0px -55% 0px"});
    observedSections.forEach(section => observer.observe(section));
  }

  // Class courses and lesson modal
  const courseGrid = $("#courseGrid");
  function renderCourses(className) {
    activeClass = className;
    const info = data.classInfo[className];
    $("#classHeading").textContent = info.title;
    $("#classSubheading").textContent = info.subtitle;
    $("#courseCount").textContent = `${data.classes[className].length} topik`;
    courseGrid.innerHTML = data.classes[className].map((course, index) => {
      const done = completedLessons.includes(course.id);
      return `<article class="course-card ${index === 0 ? "course-featured" : ""} ${done ? "is-complete" : ""}">
        <div class="course-card-top"><div class="course-icon icon-${course.tone}">${escapeHTML(course.icon)}</div><span class="course-status">${done ? "✓ Selesai" : escapeHTML(course.duration)}</span></div>
        <div class="course-meta"><span class="tag ${course.tone === "gold" ? "tag-gold" : course.tone === "lilac" ? "tag-lilac" : ""}">${escapeHTML(course.tag)}</span><span>0${index + 1}</span></div>
        <h3>${escapeHTML(course.title)}</h3><p>${escapeHTML(course.desc)}</p>
        <div class="course-bottom"><span>${done ? "Materi telah dipelajari" : `${course.objectives.length} tujuan belajar`}</span><button class="course-open" data-lesson="${escapeHTML(course.id)}" aria-label="Buka materi ${escapeHTML(course.title)}">Pelajari →</button></div>
      </article>`;
    }).join("");
    $$(".course-open").forEach(button => button.addEventListener("click", () => openLesson(button.dataset.lesson)));
    updateProgress();
  }
  $$(".class-tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".class-tab").forEach(item => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", String(item === tab));
    });
    renderCourses(tab.dataset.class);
  }));

  const lessonDialog = $("#lessonDialog");
  function openLesson(id) {
    const course = Object.values(data.classes).flat().find(item => item.id === id);
    if (!course) return;
    currentLesson = course;
    $("#dialogTag").textContent = `${course.tag} • ${course.duration}`;
    $("#dialogTitle").textContent = course.title;
    $("#dialogContent").innerHTML = `
      <section class="lesson-block"><h3>Tujuan pembelajaran</h3><ul>${course.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></section>
      <section class="lesson-block"><h3>Materi inti</h3><p>${escapeHTML(course.concept)}</p></section>
      <section class="lesson-block"><h3>Contoh dan makna</h3><div class="lesson-examples">${course.examples.map(item => `<div class="lesson-example"><div class="lesson-arabic" lang="ar" dir="rtl">${escapeHTML(item.ar)}</div><small>${escapeHTML(item.latin)}</small><p>${escapeHTML(item.meaning)}</p><button class="mini-sound" data-speak="${escapeHTML(item.ar)}">🔊 Dengarkan</button></div>`).join("")}</div></section>
      <section class="lesson-block"><h3>Aktivitas belajar</h3><ol>${course.activity.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ol></section>
      <section class="reflection-box"><strong>Refleksi</strong><p>${escapeHTML(course.reflection)}</p></section>`;
    const done = completedLessons.includes(course.id);
    $("#dialogStatus").textContent = done ? "Materi sudah ditandai selesai" : "Belum ditandai selesai";
    $("#completeLesson").textContent = done ? "Batalkan status selesai" : "Tandai selesai ✓";
    if (typeof lessonDialog.showModal === "function") lessonDialog.showModal();
    else lessonDialog.setAttribute("open", "");
  }
  $("#closeDialog").addEventListener("click", () => lessonDialog.close ? lessonDialog.close() : lessonDialog.removeAttribute("open"));
  lessonDialog.addEventListener("click", event => {
    if (event.target === lessonDialog) lessonDialog.close();
  });
  $("#completeLesson").addEventListener("click", () => {
    if (!currentLesson) return;
    if (completedLessons.includes(currentLesson.id)) {
      completedLessons = completedLessons.filter(id => id !== currentLesson.id);
      toast("Status materi diperbarui.");
    } else {
      completedLessons.push(currentLesson.id);
      toast("Bagus! Progres belajarmu tersimpan.");
    }
    safeWrite("arabiyaV2Completed", completedLessons);
    $("#dialogStatus").textContent = completedLessons.includes(currentLesson.id) ? "Materi sudah ditandai selesai" : "Belum ditandai selesai";
    $("#completeLesson").textContent = completedLessons.includes(currentLesson.id) ? "Batalkan status selesai" : "Tandai selesai ✓";
    renderCourses(activeClass);
  });

  function updateProgress() {
    const allLessons = Object.values(data.classes).flat();
    const total = allLessons.length;
    const done = completedLessons.length;
    const percent = Math.round((done / total) * 100);
    $("#progressPercent").textContent = `${percent}%`;
    $("#progressRing").style.setProperty("--progress", `${percent * 3.6}deg`);
    $("#progressBar").style.width = `${percent}%`;
    $("#completedCount").textContent = done;
    $("#savedScore").textContent = totalScore;
    $("#scoreValue").textContent = totalScore;
    $("#progressTitle").textContent = done === 0 ? "Ayo mulai belajar!" : done === total ? "Luar biasa, semua materi selesai!" : "Kamu sedang berkembang!";
    $("#progressDescription").textContent = done === 0 ? "Selesaikan materi untuk melihat perkembangan belajarmu di sini." : `Kamu sudah menyelesaikan ${done} dari ${total} topik. Teruskan langkah baikmu.`;
  }

  // Vocabulary flashcards
  let filteredVocabulary = [...data.vocabulary];
  let cardIndex = 0;
  let showingMeaning = false;
  let activeCategory = "Semua";
  const flashcard = $("#flashcard");
  function renderCategories() {
    const categories = ["Semua", ...new Set(data.vocabulary.map(word => word.category))];
    $("#vocabCategories").innerHTML = categories.map(category => `<button class="category-chip ${activeCategory === category ? "active" : ""}" data-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("");
    $$(".category-chip").forEach(button => button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      applyVocabularyFilter();
    }));
  }
  function renderFlashcard() {
    $("#vocabCount").textContent = filteredVocabulary.length;
    if (!filteredVocabulary.length) {
      $("#flashArabic").textContent = "—";
      $("#flashTranslit").textContent = "";
      $("#flashMeaning").textContent = "Kosakata tidak ditemukan";
      $("#flashHint").textContent = "Coba kata atau tema lain";
      $("#flashIndex").textContent = "00 / 00";
      $("#flashSound").dataset.speak = "";
      $("#vocabResults").innerHTML = "";
      return;
    }
    cardIndex = (cardIndex + filteredVocabulary.length) % filteredVocabulary.length;
    const word = filteredVocabulary[cardIndex];
    $("#flashArabic").textContent = word.arabic;
    $("#flashTranslit").textContent = word.translit;
    $("#flashMeaning").textContent = showingMeaning ? word.meaning : "•••";
    $("#flashHint").textContent = showingMeaning ? `${word.category} • Arti Bahasa Indonesia` : `${word.category} • Bahasa Arab`;
    $("#flashIndex").textContent = `${String(cardIndex + 1).padStart(2,"0")} / ${String(filteredVocabulary.length).padStart(2,"0")}`;
    $("#flashSound").dataset.speak = word.arabic;
    $("#vocabResults").innerHTML = filteredVocabulary.map((item, index) => `<button class="vocab-chip ${index === cardIndex ? "active" : ""}" data-index="${index}" lang="ar">${escapeHTML(item.arabic)}</button>`).join("");
    $$(".vocab-chip").forEach(chip => chip.addEventListener("click", () => {
      cardIndex = Number(chip.dataset.index); showingMeaning = false; renderFlashcard();
    }));
  }
  function applyVocabularyFilter() {
    const query = $("#vocabSearch").value.trim().toLowerCase();
    filteredVocabulary = data.vocabulary.filter(word => {
      const matchesCategory = activeCategory === "Semua" || word.category === activeCategory;
      const searchable = `${word.arabic} ${word.translit} ${word.meaning} ${word.category}`.toLowerCase();
      return matchesCategory && searchable.includes(query);
    });
    cardIndex = 0; showingMeaning = false; renderCategories(); renderFlashcard();
  }
  function flipCard() { if (!filteredVocabulary.length) return; showingMeaning = !showingMeaning; renderFlashcard(); }
  $("#vocabSearch").addEventListener("input", applyVocabularyFilter);
  $("#prevCard").addEventListener("click", () => { cardIndex--; showingMeaning = false; renderFlashcard(); });
  $("#nextCard").addEventListener("click", () => { cardIndex++; showingMeaning = false; renderFlashcard(); });
  $("#flipCard").addEventListener("click", flipCard);
  flashcard.addEventListener("click", flipCard);
  flashcard.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); flipCard(); } });
  renderCategories(); renderFlashcard();

  // Qawaid class selector
  function renderGrammar(className) {
    $("#grammarGrid").innerHTML = data.grammar[className].map((item, index) => `
      <article class="grammar-card ${index === 1 ? "grammar-card-active" : ""}">
        <span class="grammar-number">0${index + 1}</span><span class="grammar-type">${escapeHTML(item.type)}</span>
        <h3 lang="ar" dir="rtl">${escapeHTML(item.arabic)}</h3><h4>${escapeHTML(item.title)}</h4>
        <p>${escapeHTML(item.desc)}</p><div class="grammar-example" lang="ar" dir="rtl">${escapeHTML(item.example)}</div><small>${escapeHTML(item.meaning)}</small>
      </article>`).join("");
  }
  $$(".grammar-tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".grammar-tab").forEach(item => item.classList.toggle("active", item === tab));
    renderGrammar(tab.dataset.grammarClass);
  }));
  renderGrammar("X");

  // Reading corner
  const readingSelect = $("#readingSelect");
  readingSelect.innerHTML = data.readings.map((item, index) => `<option value="${index}">${item.level} — ${escapeHTML(item.title)}</option>`).join("");
  function renderReading(index) {
    const item = data.readings[index];
    $("#readingLevel").textContent = item.level;
    $("#readingTitle").textContent = item.title;
    $("#readingArabic").textContent = item.arabic;
    $("#translationContent").textContent = item.translation;
    $("#translationContent").hidden = true;
    $("#translationToggle").innerHTML = 'Tampilkan terjemahan <span>＋</span>';
    $("#translationToggle").setAttribute("aria-expanded", "false");
    $("#readingSound").dataset.speak = item.arabic;
  }
  readingSelect.addEventListener("change", () => renderReading(Number(readingSelect.value)));
  renderReading(0);
  $("#translationToggle").addEventListener("click", () => {
    const content = $("#translationContent");
    const show = content.hidden;
    content.hidden = !show;
    $("#translationToggle").innerHTML = show ? 'Sembunyikan terjemahan <span>−</span>' : 'Tampilkan terjemahan <span>＋</span>';
    $("#translationToggle").setAttribute("aria-expanded", String(show));
  });

  // Speech synthesis
  function speakArabic(text) {
    if (!text) return;
    if (!("speechSynthesis" in window)) { toast("Audio belum didukung browser ini."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar-SA";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-speak]");
    if (button) { event.preventDefault(); speakArabic(button.dataset.speak); }
  });

  // Quiz
  let quizClass = "X";
  let questionIndex = 0;
  let selectedAnswer = null;
  let answered = false;
  let quizCorrect = 0;
  let quizFinished = false;
  const quizOptions = $("#quizOptions");
  function updateQuizProgress() {
    const total = data.quiz[quizClass].length;
    $("#quizProgressText").textContent = `${questionIndex + (answered ? 1 : 0)} / ${total}`;
    $("#quizProgressBar").style.width = `${((questionIndex + (answered ? 1 : 0)) / total) * 100}%`;
  }
  function renderQuestion() {
    const question = data.quiz[quizClass][questionIndex];
    selectedAnswer = null; answered = false; quizFinished = false;
    $("#questionNumber").textContent = `PERTANYAAN ${String(questionIndex + 1).padStart(2,"0")}`;
    $("#quizQuestion").textContent = question.question;
    $("#quizInstruction").textContent = question.instruction;
    $("#quizFeedback").textContent = "";
    $("#quizFeedback").className = "quiz-feedback";
    $("#quizHint").textContent = "Pilih satu jawaban untuk melanjutkan.";
    $("#checkAnswer").textContent = "Periksa jawaban";
    $("#checkAnswer").disabled = true;
    quizOptions.innerHTML = question.options.map((option, index) => `<button class="quiz-option" data-index="${index}"><span>${String.fromCharCode(65 + index)}</span>${escapeHTML(option)}</button>`).join("");
    $$(".quiz-option", quizOptions).forEach(option => option.addEventListener("click", () => {
      if (answered) return;
      selectedAnswer = Number(option.dataset.index);
      $$(".quiz-option", quizOptions).forEach(item => item.classList.toggle("selected", item === option));
      $("#checkAnswer").disabled = false;
    }));
    updateQuizProgress();
  }
  function finishQuiz() {
    quizFinished = true;
    $("#questionNumber").textContent = "HASIL LATIHAN";
    $("#quizQuestion").textContent = `${quizCorrect} / ${data.quiz[quizClass].length}`;
    $("#quizInstruction").textContent = "Jawaban benar pada paket latihan ini.";
    quizOptions.innerHTML = `<div class="quiz-result"><strong>${Math.round(quizCorrect / data.quiz[quizClass].length * 100)}%</strong><span>${quizCorrect >= 4 ? "Bagus sekali! Pertahankan." : "Terus berlatih. Kamu pasti bisa!"}</span></div>`;
    $("#quizFeedback").textContent = "Paket latihan selesai. Kamu dapat mengulang untuk memperkuat pemahaman.";
    $("#quizHint").textContent = "Latihan selesai.";
    $("#checkAnswer").textContent = "Ulangi latihan";
    $("#checkAnswer").disabled = false;
    $("#quizProgressText").textContent = `${data.quiz[quizClass].length} / ${data.quiz[quizClass].length}`;
    $("#quizProgressBar").style.width = "100%";
  }
  $("#checkAnswer").addEventListener("click", () => {
    if (quizFinished) { questionIndex = 0; quizCorrect = 0; renderQuestion(); return; }
    if (selectedAnswer === null) return;
    if (!answered) {
      answered = true;
      const question = data.quiz[quizClass][questionIndex];
      $$(".quiz-option", quizOptions).forEach((option, index) => {
        option.disabled = true;
        if (index === question.answer) option.classList.add("correct");
        if (index === selectedAnswer && index !== question.answer) option.classList.add("wrong");
      });
      if (selectedAnswer === question.answer) {
        quizCorrect++;
        totalScore += 10;
        localStorage.setItem("arabiyaV2Score", String(totalScore));
        $("#quizFeedback").textContent = `✓ Tepat! ${question.explanation}`;
        $("#quizFeedback").classList.remove("error");
      } else {
        $("#quizFeedback").textContent = `Belum tepat. ${question.explanation}`;
        $("#quizFeedback").classList.add("error");
      }
      $("#quizHint").textContent = questionIndex === data.quiz[quizClass].length - 1 ? "Paket latihan selesai setelah jawaban ini." : "Lanjutkan ke pertanyaan berikutnya.";
      $("#checkAnswer").textContent = questionIndex === data.quiz[quizClass].length - 1 ? "Lihat hasil" : "Pertanyaan berikutnya →";
      updateProgress();
      updateQuizProgress();
    } else if (questionIndex === data.quiz[quizClass].length - 1) {
      finishQuiz();
    } else {
      questionIndex++;
      renderQuestion();
    }
  });
  $("#quizClass").addEventListener("change", event => {
    quizClass = event.target.value; questionIndex = 0; quizCorrect = 0; renderQuestion();
  });
  renderQuestion();
  updateProgress();
})();
