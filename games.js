/* ARABIYA 3.0 — mini games edukatif. Letakkan setelah app.js. */
(() => {
  'use strict';
  const data = window.ARABIYA_DATA;
  if (!data) return;
  const $ = (s, p = document) => p.querySelector(s);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const shuffle = items => [...items].sort(() => Math.random() - 0.5);
  const storageKey = 'arabiyaV3GamePoints';
  let gamePoints = Number(localStorage.getItem(storageKey) || 0);
  let activeGame = 'meaning';
  let round = 0;
  let roundScore = 0;
  let questions = [];
  let selectedLeft = null;
  let selectedRight = null;
  let matched = new Set();
  let sentenceIndex = 0;
  let sentenceSelected = [];

  const nav = $('#mainNav');
  if (nav && !$('#gameNavLink')) {
    const link = document.createElement('a');
    link.id = 'gameNavLink'; link.className = 'nav-link'; link.href = '#gamezone'; link.textContent = 'Game';
    nav.insertBefore(link, nav.querySelector('.nav-cta'));
  }

  const section = document.createElement('section');
  section.id = 'gamezone'; section.className = 'section game-zone';
  section.innerHTML = `
    <div class="container">
      <div class="game-heading">
        <div><div class="eyebrow">اِلْعَبْ وَتَعَلَّمْ / GAME ARENA</div><h2>Belajar sambil bermain.</h2><p>Asah kosakata, susun kalimat, dan kumpulkan poin melalui tantangan Bahasa Arab.</p></div>
        <div class="game-score-card"><span>POIN GAME</span><strong id="gamePoints">${gamePoints}</strong><small>tersimpan di perangkat ini</small></div>
      </div>
      <div class="game-tabs" role="tablist" aria-label="Pilih permainan">
        <button class="game-tab active" data-game="meaning">🎯 Tebak Makna</button>
        <button class="game-tab" data-game="match">🧩 Pasang Kata</button>
        <button class="game-tab" data-game="sentence">✍️ Susun Kalimat</button>
      </div>
      <div class="game-stage" id="gameStage" aria-live="polite"></div>
      <div class="game-footnote">Permainan dirancang untuk latihan mandiri. Poin tersimpan pada browser/perangkat yang digunakan.</div>
    </div>`;
  const closing = $('.closing-cta');
  if (closing && !$('#gamezone')) closing.before(section);

  const stage = $('#gameStage');
  const pointsNode = $('#gamePoints');
  function award(points) {
    gamePoints += points;
    localStorage.setItem(storageKey, String(gamePoints));
    pointsNode.textContent = gamePoints;
  }
  function setTab(name) {
    activeGame = name;
    document.querySelectorAll('.game-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.game === name));
    if (name === 'meaning') startMeaning();
    if (name === 'match') startMatch();
    if (name === 'sentence') startSentence();
  }
  document.querySelectorAll('.game-tab').forEach(tab => tab.addEventListener('click', () => setTab(tab.dataset.game)));

  function startMeaning() {
    const pool = shuffle(data.vocabulary).slice(0, 5);
    questions = pool.map(word => {
      const wrong = shuffle(data.vocabulary.filter(item => item.meaning !== word.meaning)).slice(0, 3).map(item => item.meaning);
      return { word, options: shuffle([word.meaning, ...wrong]) };
    });
    round = 0; roundScore = 0; stage.dataset.locked = '0'; renderMeaning();
  }
  function renderMeaning() {
    if (round >= questions.length) {
      stage.innerHTML = `<div class="game-result"><div class="game-result-icon">🏆</div><h3>Tantangan selesai!</h3><p>Kamu menjawab benar dan memperoleh <strong>${roundScore}</strong> poin pada sesi ini.</p><button class="game-primary" id="replayGame">Main lagi</button></div>`;
      $('#replayGame').addEventListener('click', startMeaning); return;
    }
    const item = questions[round];
    stage.innerHTML = `<div class="game-progress"><span>SOAL ${round + 1} DARI ${questions.length}</span><span>POIN SESI: ${roundScore}</span></div>
      <div class="meaning-card"><span class="game-kicker">APA ARTI KATA INI?</span><div class="game-arabic" lang="ar" dir="rtl">${escapeHTML(item.word.arabic)}</div><div class="game-latin">${escapeHTML(item.word.translit)}</div>
      <div class="meaning-options">${item.options.map((option, index) => `<button class="meaning-option" data-option="${index}">${String.fromCharCode(65 + index)}. ${escapeHTML(option)}</button>`).join('')}</div><p class="game-feedback" id="gameFeedback"></p></div>`;
    stage.querySelectorAll('.meaning-option').forEach(button => button.addEventListener('click', () => {
      if (stage.dataset.locked === '1') return;
      stage.dataset.locked = '1';
      const chosen = item.options[Number(button.dataset.option)];
      const correct = chosen === item.word.meaning;
      button.classList.add(correct ? 'is-correct' : 'is-wrong');
      stage.querySelectorAll('.meaning-option').forEach(node => { node.disabled = true; if (node.textContent.includes(item.word.meaning)) node.classList.add('is-correct'); });
      const feedback = $('#gameFeedback');
      feedback.textContent = correct ? 'Tepat! +10 poin.' : `Belum tepat. Arti yang benar: ${item.word.meaning}.`;
      if (correct) { roundScore += 10; award(10); }
      const next = document.createElement('button'); next.className = 'game-primary'; next.textContent = round === questions.length - 1 ? 'Lihat hasil' : 'Soal berikutnya →';
      next.addEventListener('click', () => { round++; stage.dataset.locked = '0'; renderMeaning(); });
      feedback.after(next);
    }));
  }

  function startMatch() {
    const pairs = shuffle(data.vocabulary).slice(0, 5);
    selectedLeft = null; selectedRight = null; matched = new Set();
    const left = shuffle(pairs); const right = shuffle(pairs);
    stage.innerHTML = `<div class="game-progress"><span>COCOKKAN 5 PASANG KATA</span><span id="matchCount">0 / 5 PASANG</span></div><p class="match-instruction">Pilih satu kata Arab di kiri, lalu pilih artinya di kanan.</p>
      <div class="match-board"><div class="match-column"><h3>Kata Arab</h3>${left.map(word => `<button class="match-item" data-side="left" data-key="${escapeHTML(word.arabic)}" lang="ar" dir="rtl">${escapeHTML(word.arabic)}</button>`).join('')}</div>
      <div class="match-column"><h3>Arti</h3>${right.map(word => `<button class="match-item" data-side="right" data-key="${escapeHTML(word.arabic)}">${escapeHTML(word.meaning)}</button>`).join('')}</div></div><p class="game-feedback" id="matchFeedback"></p>`;
    stage.querySelectorAll('.match-item').forEach(button => button.addEventListener('click', () => {
      if (button.disabled) return;
      if (button.dataset.side === 'left') {
        selectedLeft = button.dataset.key;
        stage.querySelectorAll('[data-side="left"]').forEach(n => n.classList.toggle('is-selected', n === button));
      } else {
        if (!selectedLeft) { $('#matchFeedback').textContent = 'Pilih kata Arab terlebih dahulu.'; return; }
        selectedRight = button.dataset.key;
        if (selectedLeft === selectedRight) {
          matched.add(selectedLeft);
          stage.querySelectorAll(`[data-key="${CSS.escape(selectedLeft)}"]`).forEach(n => { n.disabled = true; n.classList.add('is-matched'); n.classList.remove('is-selected'); });
          $('#matchFeedback').textContent = 'Pasangan benar!';
          selectedLeft = null; selectedRight = null;
          $('#matchCount').textContent = `${matched.size} / 5 PASANG`;
          if (matched.size === 5) {
            award(50);
            $('#matchFeedback').innerHTML = 'Sempurna! Semua pasangan cocok. <strong>+50 poin!</strong>';
            const replay = document.createElement('button'); replay.className = 'game-primary'; replay.textContent = 'Main lagi'; replay.addEventListener('click', startMatch); $('#matchFeedback').after(replay);
          }
        } else {
          $('#matchFeedback').textContent = 'Belum cocok. Coba pasangan lain.';
          selectedRight = null;
        }
      }
    }));
  }

  const sentences = [
    {parts:['أَنَا','أَدْرُسُ','اللُّغَةَ','الْعَرَبِيَّةَ'],meaning:'Saya belajar Bahasa Arab.'},
    {parts:['يَقْرَأُ','الطَّالِبُ','الْكِتَابَ'],meaning:'Siswa membaca buku.'},
    {parts:['الْمَدْرَسَةُ','كَبِيرَةٌ'],meaning:'Madrasah itu besar.'},
    {parts:['ذَهَبْتُ','إِلَى','الْمَكْتَبَةِ'],meaning:'Saya pergi ke perpustakaan.'},
    {parts:['نَحْنُ','نُحِبُّ','الْعِلْمَ'],meaning:'Kami mencintai ilmu.'}
  ];
  function startSentence() { sentenceIndex = 0; renderSentence(); }
  function renderSentence() {
    if (sentenceIndex >= sentences.length) {
      stage.innerHTML = `<div class="game-result"><div class="game-result-icon">🌟</div><h3>Hebat! Semua kalimat selesai.</h3><p>Kamu telah menyelesaikan tantangan susun kalimat.</p><button class="game-primary" id="replaySentence">Ulangi permainan</button></div>`;
      $('#replaySentence').addEventListener('click', startSentence); return;
    }
    const item = sentences[sentenceIndex]; sentenceSelected = [];
    const tokens = shuffle(item.parts);
    stage.innerHTML = `<div class="game-progress"><span>KALIMAT ${sentenceIndex + 1} DARI ${sentences.length}</span><span>+20 POIN PER KALIMAT</span></div>
      <div class="sentence-card"><span class="game-kicker">SUSUN KATA MENJADI KALIMAT YANG BENAR</span><div class="sentence-answer" id="sentenceAnswer" lang="ar" dir="rtl">Pilih kata di bawah ini</div>
      <div class="sentence-tokens">${tokens.map((token, index) => `<button class="sentence-token" data-token="${index}" data-word="${escapeHTML(token)}" lang="ar" dir="rtl">${escapeHTML(token)}</button>`).join('')}</div>
      <p class="game-feedback" id="sentenceFeedback"></p><div class="sentence-actions"><button class="game-secondary" id="sentenceReset">Ulangi susunan</button><button class="game-primary" id="sentenceCheck">Periksa jawaban</button></div></div>`;
    const updateAnswer = () => { $('#sentenceAnswer').textContent = sentenceSelected.length ? sentenceSelected.join(' ') : 'Pilih kata di bawah ini'; };
    stage.querySelectorAll('.sentence-token').forEach(button => button.addEventListener('click', () => {
      if (button.disabled) return;
      sentenceSelected.push(button.dataset.word); button.disabled = true; button.classList.add('is-used'); updateAnswer();
    }));
    $('#sentenceReset').addEventListener('click', renderSentence);
    $('#sentenceCheck').addEventListener('click', () => {
      const correct = sentenceSelected.join(' ') === item.parts.join(' ');
      $('#sentenceFeedback').textContent = correct ? `Benar! ${item.meaning} +20 poin.` : 'Urutan belum tepat. Coba susun kembali.';
      if (correct) {
        award(20);
        $('#sentenceCheck').disabled = true;
        const next = document.createElement('button'); next.className = 'game-primary'; next.textContent = sentenceIndex === sentences.length - 1 ? 'Lihat hasil' : 'Kalimat berikutnya →';
        next.addEventListener('click', () => { sentenceIndex++; renderSentence(); });
        $('#sentenceFeedback').after(next);
      }
    });
  }
  setTab('meaning');
})();
