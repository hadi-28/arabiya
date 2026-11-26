(() => {
  const data = window.ARABIYA_DATA;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const toast = (message) => {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => node.classList.remove("show"), 2200);
  };

  // Footer year
  $("#year").textContent = new Date().getFullYear();

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  $$(".nav-link").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  // Active navigation state
  const navLinks = $$(".nav-link:not(.nav-cta)");
  const sections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }

  // Class selector
  const courseGrid = $("#courseGrid");
  function renderCourses(className) {
    courseGrid.innerHTML = data.classes[className].map((course, index) => `
      <article class="course-card ${index === 0 ? "course-featured" : ""}">
        <div class="course-icon icon-${course.tone}">${course.icon}</div>
        <div class="course-meta"><span class="tag ${course.tone === "gold" ? "tag-gold" : course.tone === "lilac" ? "tag-lilac" : ""}">${course.tag}</span><span>0${index + 1}</span></div>
        <h3>${course.title}</h3><p>${course.desc}</p>
        <div class="course-bottom"><span>${course.meta}</span><a href="#${course.target}" aria-label="Pelajari ${course.title}">→</a></div>
      </article>`).join("");
  }
  $$(".class-tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".class-tab").forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderCourses(tab.dataset.class);
  }));

  // Flashcards
  let cardIndex = 0;
  let showingMeaning = false;
  let filteredVocabulary = [...data.vocabulary];
  const flashcard = $("#flashcard");
  function renderFlashcard() {
    if (!filteredVocabulary.length) {
      $("#flashArabic").textContent = "—";
      $("#flashTranslit").textContent = "";
      $("#flashMeaning").textContent = "Kosakata tidak ditemukan";
      $("#flashHint").textContent = "Coba kata lain";
      $("#flashIndex").textContent = "00 / 00";
      $("#vocabCount").textContent = "0";
      return;
    }
    cardIndex = (cardIndex + filteredVocabulary.length) % filteredVocabulary.length;
    const word = filteredVocabulary[cardIndex];
    $("#flashArabic").textContent = word.arabic;
    $("#flashTranslit").textContent = word.translit;
    $("#flashMeaning").textContent = showingMeaning ? word.meaning : "•••";
    $("#flashHint").textContent = showingMeaning ? "Arti dalam Bahasa Indonesia" : "Bahasa Arab";
    $("#flashIndex").textContent = `${String(cardIndex + 1).padStart(2, "0")} / ${String(filteredVocabulary.length).padStart(2, "0")}`;
    $("#flashSound").dataset.speak = word.arabic;
    $("#vocabCount").textContent = filteredVocabulary.length;
    $("#vocabResults").innerHTML = filteredVocabulary.map((item, index) =>
      `<button class="vocab-chip ${index === cardIndex ? "active" : ""}" data-index="${index}" lang="ar">${item.arabic}</button>`
    ).join("");
    $$(".vocab-chip").forEach(chip => chip.addEventListener("click", () => {
      cardIndex = Number(chip.dataset.index);
      showingMeaning = false;
      renderFlashcard();
    }));
  }
  function flipCard() {
    showingMeaning = !showingMeaning;
    renderFlashcard();
  }
  $("#prevCard").addEventListener("click", () => { cardIndex--; showingMeaning = false; renderFlashcard(); });
  $("#nextCard").addEventListener("click", () => { cardIndex++; showingMeaning = false; renderFlashcard(); });
  $("#flipCard").addEventListener("click", flipCard);
  flashcard.addEventListener("click", flipCard);
  flashcard.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); flipCard(); }
  });
  $("#vocabSearch").addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();
    filteredVocabulary = data.vocabulary.filter(word =>
      word.arabic.includes(query) || word.translit.toLowerCase().includes(query) ||
      word.meaning.toLowerCase().includes(query) || word.category.toLowerCase().includes(query)
    );
    cardIndex = 0;
    showingMeaning = false;
    renderFlashcard();
  });
  renderFlashcard();

  // Speech synthesis for Arabic text (browser/device support may vary)
  function speakArabic(text) {
    if (!("speechSynthesis" in window)) {
      toast("Fitur audio belum didukung oleh browser ini.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar-SA";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-speak]");
    if (button) {
      event.preventDefault();
      speakArabic(button.dataset.speak);
    }
  });

  // Quiz engine
  let questionIndex = 0;
  let selectedAnswer = null;
  let answered = false;
  let score = Number(localStorage.getItem("arabiyaScore") || 0);
  $("#scoreValue").textContent = score;
  const quizOptions = $("#quizOptions");

  function updateQuizProgress() {
    $("#quizProgressText").textContent = `${questionIndex} / ${data.quiz.length}`;
    $("#quizProgressBar").style.width = `${(questionIndex / data.quiz.length) * 100}%`;
  }
  function renderQuestion() {
    const question = data.quiz[questionIndex];
    selectedAnswer = null;
    answered = false;
    $("#questionNumber").textContent = `PERTANYAAN ${String(questionIndex + 1).padStart(2, "0")}`;
    $("#quizQuestion").textContent = question.question;
    $("#quizInstruction").textContent = question.instruction;
    $("#quizFeedback").textContent = "";
    $("#quizFeedback").className = "quiz-feedback";
    $("#quizHint").textContent = "Pilih satu jawaban untuk melanjutkan.";
    $("#checkAnswer").textContent = "Periksa jawaban";
    $("#checkAnswer").disabled = true;
    quizOptions.innerHTML = question.options.map((option, index) => `
      <button class="quiz-option" data-index="${index}"><span>${String.fromCharCode(65 + index)}</span>${option}</button>
    `).join("");
    $$(".quiz-option", quizOptions).forEach(option => option.addEventListener("click", () => {
      if (answered) return;
      selectedAnswer = Number(option.dataset.index);
      $$(".quiz-option", quizOptions).forEach(item => item.classList.toggle("selected", item === option));
      $("#checkAnswer").disabled = false;
    }));
    updateQuizProgress();
  }

  $("#checkAnswer").addEventListener("click", () => {
    if (selectedAnswer === null) return;
    if (!answered) {
      answered = true;
      const question = data.quiz[questionIndex];
      const options = $$(".quiz-option", quizOptions);
      options.forEach((option, index) => {
        option.disabled = true;
        if (index === question.answer) option.classList.add("correct");
        if (index === selectedAnswer && index !== question.answer) option.classList.add("wrong");
      });
      if (selectedAnswer === question.answer) {
        score += 10;
        localStorage.setItem("arabiyaScore", String(score));
        $("#scoreValue").textContent = score;
        $("#quizFeedback").textContent = `✓ Tepat! ${question.explanation}`;
        $("#quizFeedback").classList.remove("error");
      } else {
        $("#quizFeedback").textContent = `Belum tepat. ${question.explanation}`;
        $("#quizFeedback").classList.add("error");
      }
      $("#quizHint").textContent = questionIndex === data.quiz.length - 1 ? "Kamu telah menyelesaikan latihan." : "Lanjutkan ke pertanyaan berikutnya.";
      $("#checkAnswer").textContent = questionIndex === data.quiz.length - 1 ? "Ulangi kuis" : "Pertanyaan berikutnya →";
    } else {
      if (questionIndex === data.quiz.length - 1) {
        questionIndex = 0;
        score = 0;
        localStorage.setItem("arabiyaScore", "0");
        $("#scoreValue").textContent = "0";
        toast("Kuis dimulai kembali. Semangat!");
      } else {
        questionIndex++;
      }
      renderQuestion();
    }
  });
  renderQuestion();

  // Reading translation toggle
  $("#translationToggle").addEventListener("click", () => {
    const content = $("#translationContent");
    const willShow = content.hidden;
    content.hidden = !willShow;
    $("#translationToggle").innerHTML = willShow
      ? 'Sembunyikan terjemahan <span>−</span>'
      : 'Tampilkan terjemahan <span>＋</span>';
  });
})();
