/* ARABIYA SPACE MISSION — arcade shooter edukatif. Muatkan setelah games.js. */
(() => {
  'use strict';
  const data = window.ARABIYA_DATA;
  const stage = document.querySelector('#gameStage');
  const tabs = document.querySelector('.game-tabs');
  if (!data || !stage || !tabs || document.querySelector('#spaceShooterTab')) return;

  const shuffle = a => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  const read = (k, d = 0) => {
    try { const n = Number(localStorage.getItem(k)); return Number.isFinite(n) ? n : d; }
    catch (_) { return d; }
  };
  const write = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (_) {} };
  const W = 960, H = 520;
  let game = null, canvas = null, ctx = null, raf = 0, timer = 0;
  const tab = document.createElement('button');
  tab.type = 'button'; tab.id = 'spaceShooterTab'; tab.className = 'game-tab';
  tab.dataset.game = 'space'; tab.textContent = '🚀 Space Mission'; tabs.append(tab);

  const sharaf = {
    X: [
      ['طَالِبٌ ← طَالِبَةٌ','Perubahan ini menunjukkan apa?',['Mudzakkar menjadi muannats','Mufrad menjadi jamak','Madhi menjadi mudhari’','Isim menjadi huruf'],0,'طَالِبٌ berbentuk mudzakkar, sedangkan طَالِبَةٌ berbentuk muannats.'],
      ['كَتَبَ','Bentuk fi’il apakah ini?',['Fi’il madhi','Fi’il mudhari’','Fi’il amr','Isim fa’il'],0,'كَتَبَ adalah fi’il madhi.'],
      ['يَكْتُبُ','Bentuk fi’il apakah ini?',['Fi’il amr','Fi’il mudhari’','Fi’il madhi','Mashdar'],1,'يَكْتُبُ adalah fi’il mudhari’.'],
      ['كِتَابٌ ← كِتَابَانِ','Perubahan jumlah ini menunjukkan ...',['Mufrad menjadi mutsanna','Mutsanna menjadi jamak','Mudzakkar menjadi muannats','Madhi menjadi mudhari’'],0,'كِتَابٌ berarti satu buku, sedangkan كِتَابَانِ berarti dua buku.']
    ],
    XI: [
      ['كِتَابِي','Apa makna akhiran ي pada kata ini?',['Milikku','Milikmu','Miliknya','Milik kami'],0,'ـي menunjukkan “-ku”.'],
      ['قَلَمُهُ','Apa arti dhamir ـهُ?',['Saya','Dia laki-laki / miliknya','Kami','Kamu perempuan'],1,'ـهُ adalah dhamir muttashil orang ketiga laki-laki.'],
      ['الَّذِي','Isim maushul ini digunakan untuk ...',['Mudzakkar tunggal','Muannats tunggal','Jamak perempuan','Orang pertama'],0,'الَّذِي digunakan untuk mudzakkar tunggal.'],
      ['مَدْرَسَتُنَا','Apa arti akhiran ـنَا?',['Milikku','Milik kalian','Milik kami','Miliknya'],2,'ـنَا menunjukkan kami/kita.']
    ],
    XII: [
      ['اِقْرَأْ','Bentuk fi’il apakah ini?',['Fi’il amr','Fi’il madhi','Fi’il mudhari’','Mashdar'],0,'اِقْرَأْ merupakan fi’il amr: bacalah!'],
      ['لَا تَكْذِبْ','Ungkapan ini menunjukkan ...',['Perintah','Larangan (nahy)','Lampau','Sedang berlangsung'],1,'لَا النَّاهِيَةُ digunakan untuk menyatakan larangan.'],
      ['كَتَبَ — يَكْتُبُ','Pasangan ini menunjukkan urutan ...',['Madhi — mudhari’','Mudhari’ — amr','Isim — huruf','Mufrad — mutsanna'],0,'كَتَبَ adalah madhi, sedangkan يَكْتُبُ adalah mudhari’.'],
      ['كُتِبَ الدَّرْسُ','Kalimat ini termasuk bentuk ...',['Fi’il ma’lum (aktif)','Fi’il majhul (pasif)','Jumlah ismiyah','Uslub istifham'],1,'كُتِبَ adalah bentuk pasif (majhul).']
    ]
  };

  const optionsFor = (correct, pool, count = 3) => {
    const wrong = shuffle([...new Set(pool.filter(x => x && x !== correct))]).slice(0, count - 1);
    return shuffle([correct, ...wrong]);
  };

  function buildDeck(mode, level) {
    if (mode === 'vocab') {
      const words = (data.vocabulary || []).filter(x => x.arabic && x.meaning);
      return shuffle(words.map(w => {
        const options = optionsFor(w.meaning, words.map(x => x.meaning));
        return { prompt: `مَا مَعْنَى ${w.arabic}؟`, instruction: `Apa arti mufradat ${w.arabic}?`,
          options, answer: options.indexOf(w.meaning), explanation: `${w.arabic} (${w.translit || ''}) berarti ${w.meaning}.` };
      }));
    }
    if (mode === 'nahwu') {
      return shuffle((data.quiz?.[level] || []).map(q => ({
        prompt: q.question, instruction: q.instruction || 'Pilih jawaban yang paling tepat.',
        options: [...q.options], answer: Number(q.answer), explanation: q.explanation || 'Pelajari kembali kaidah ini.'
      })).filter(q => q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length));
    }
    if (mode === 'sharaf') {
      return shuffle((sharaf[level] || sharaf.X).map(q => ({
        prompt: q[0], instruction: q[1], options: q[2], answer: q[3], explanation: q[4]
      })));
    }
    const lessons = data.classes?.[level] || [];
    const examples = lessons.flatMap(lesson => (lesson.examples || []).map(ex => ({
      ar: ex.ar || ex.arabic, meaning: ex.meaning
    }))).filter(x => x.ar && x.meaning);
    return shuffle(examples.map(ex => {
      const options = optionsFor(ex.meaning, examples.map(x => x.meaning));
      return { prompt: ex.ar, instruction: 'Tembak pesawat yang membawa terjemahan paling tepat.',
        options, answer: options.indexOf(ex.meaning), explanation: `${ex.ar} berarti: ${ex.meaning}` };
    }));
  }

  function addPoints(points) {
    const total = read('arabiyaV3GamePoints') + points;
    write('arabiyaV3GamePoints', total);
    const node = document.querySelector('#gamePoints');
    if (node) node.textContent = total;
  }

  function lobby() {
    stage.innerHTML = `
      <div class="space-lobby">
        <div class="space-intro">
          <span class="space-eyebrow">🚀 ARABIYA SPACE MISSION</span>
          <h3>Selamatkan galaksi dengan Bahasa Arab!</h3>
          <p>Terbangkan pesawatmu, bidik pesawat musuh, dan tembak jawaban yang benar. Semakin tinggi level, semakin cepat serangannya!</p>
          <div class="space-pills"><span>❤️ 5 nyawa</span><span>⏱️ 90 detik</span><span>⭐ XP & combo</span></div>
        </div>
        <div class="space-setup">
          <label>Jenjang kelas<select id="spaceClass"><option>X</option><option>XI</option><option>XII</option></select></label>
          <label>Misi pembelajaran<select id="spaceMode">
            <option value="vocab">🧠 Mufradat — arti kosakata</option>
            <option value="nahwu">📚 Nahwu — kaidah kalimat</option>
            <option value="sharaf">🔤 Sharaf — perubahan kata</option>
            <option value="translation">🌍 Tarjamah — terjemahan</option>
          </select></label>
          <label>Kesulitan<select id="spaceDifficulty"><option value="easy">Mudah</option><option value="normal" selected>Normal</option><option value="hard">Sulit</option></select></label>
          <button class="space-start" id="spaceStart">MULAI MISI 🚀</button>
          <p class="space-best">Rekor terbaik: <strong>${read('arabiyaSpaceBest')}</strong> poin</p>
        </div>
        <div class="space-how"><b>CARA BERMAIN</b><span>← → atau A/D: gerakkan pesawat</span><span>SPACE: tembak</span><span>HP: gunakan tombol kiri, tembak, kanan</span><span>Jawaban salah atau musuh lolos akan mengurangi nyawa.</span></div>
      </div>`;
    document.querySelector('#spaceStart').addEventListener('click', () =>
      start(document.querySelector('#spaceClass').value, document.querySelector('#spaceMode').value, document.querySelector('#spaceDifficulty').value));
  }

  function start(level, mode, difficulty) {
    const deck = buildDeck(mode, level);
    if (!deck.length) { lobby(); return; }
    game = { level, mode, difficulty, deck, cursor: 0, q: null, score: 0, correct: 0, lives: 5, time: 90,
      combo: 0, bestCombo: 0, enemyY: 125, playerX: W / 2, bullets: [], keys: {left:false,right:false,fire:false},
      running: true, paused: false, resolving: false, boss: false, speed: difficulty === 'easy' ? .25 : difficulty === 'hard' ? .58 : .4,
      lastShot: 0, lastFrame: 0 };
    stage.innerHTML = `
      <div class="space-game">
        <div class="space-hud">
          <div><small>SKOR</small><strong id="ssScore">0</strong></div><div><small>NYAWA</small><strong id="ssLives">❤️❤️❤️❤️❤️</strong></div>
          <div><small>WAKTU</small><strong id="ssTime">90</strong></div><div><small>LEVEL</small><strong id="ssLevel">1</strong></div>
          <div><small>COMBO</small><strong id="ssCombo">×0</strong></div><button class="space-pause" id="ssPause">Ⅱ Jeda</button>
        </div>
        <div class="space-question"><span id="ssType"></span><p id="ssInstruction"></p><strong id="ssPrompt" dir="auto" lang="ar"></strong><small id="ssFeedback">Bidik jawaban yang benar!</small></div>
        <div class="space-canvas-wrap"><canvas id="ssCanvas" width="${W}" height="${H}" aria-label="Arena tembak pesawat ARABIYA"></canvas><div class="space-overlay" id="ssOverlay" hidden><b>PAUSE</b><span>Tekan Lanjut untuk meneruskan misi.</span></div></div>
        <div class="space-controls"><button data-ss="left">◀</button><button data-ss="fire" class="space-fire">TEMBAK</button><button data-ss="right">▶</button></div>
        <div class="space-help">Keyboard: ← → / A D untuk bergerak · SPACE untuk menembak</div>
      </div>`;
    canvas = document.querySelector('#ssCanvas'); ctx = canvas.getContext('2d');
    if (!ctx) { stage.textContent = 'Browser tidak mendukung Canvas. Gunakan Chrome terbaru.'; return; }
    bind();
    nextQuestion();
    document.querySelector('#ssPause').addEventListener('click', pause);
    timer = setInterval(() => {
      if (!game?.running || game.paused) return;
      if (!canvas?.isConnected) { game.running = false; clearInterval(timer); return; }
      game.time--;
      const el = document.querySelector('#ssTime'); if (el) el.textContent = game.time;
      if (game.time <= 0) finish(false, 'Waktu misi habis!');
    }, 1000);
    raf = requestAnimationFrame(loop);
  }

  function nextQuestion() {
    if (!game?.running) return;
    if (game.correct >= 10) { finish(true, 'Galaksi Bahasa Arab berhasil diselamatkan!'); return; }
    if (game.cursor >= game.deck.length) { game.deck = shuffle(game.deck); game.cursor = 0; }
    game.q = game.deck[game.cursor++]; game.enemyY = 125; game.bullets = []; game.resolving = false;
    game.boss = game.correct > 0 && game.correct % 5 === 4;
    const labels = {vocab:'MISI MUFRADAT',nahwu:'MISI NAHWU',sharaf:'MISI SHARAF',translation:'MISI TARAJAMAH'};
    document.querySelector('#ssType').textContent = `${labels[game.mode]} · KELAS ${game.level}`;
    document.querySelector('#ssInstruction').textContent = game.q.instruction;
    document.querySelector('#ssPrompt').textContent = game.q.prompt;
    document.querySelector('#ssFeedback').textContent = game.boss ? '⚠️ BOSS WAVE! Fokus dan bidik jawaban!' : 'Bidik pesawat yang membawa jawaban benar!';
    hud();
  }

  function bind() {
    window.addEventListener('keydown', keyDown); window.addEventListener('keyup', keyUp);
    document.querySelectorAll('[data-ss]').forEach(btn => {
      const k = btn.dataset.ss;
      const down = e => { e.preventDefault(); if (game?.running && !game.paused) game.keys[k] = true; };
      const up = e => { e.preventDefault(); if (game) game.keys[k] = false; };
      btn.addEventListener('pointerdown', down); btn.addEventListener('pointerup', up);
      btn.addEventListener('pointerleave', up); btn.addEventListener('pointercancel', up);
    });
  }
  function keyDown(e) {
    if (!game?.running || game.paused || !canvas?.isConnected) return;
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { game.keys.left = true; e.preventDefault(); }
    if (k === 'arrowright' || k === 'd') { game.keys.right = true; e.preventDefault(); }
    if (e.code === 'Space') { game.keys.fire = true; e.preventDefault(); }
  }
  function keyUp(e) {
    if (!game) return;
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') game.keys.left = false;
    if (k === 'arrowright' || k === 'd') game.keys.right = false;
    if (e.code === 'Space') game.keys.fire = false;
  }
  function pause() {
    if (!game?.running) return;
    game.paused = !game.paused;
    document.querySelector('#ssOverlay').hidden = !game.paused;
    document.querySelector('#ssPause').textContent = game.paused ? '▶ Lanjut' : 'Ⅱ Jeda';
  }

  function loop(ts) {
    if (!game?.running) { cancelAnimationFrame(raf); return; }
    if (!canvas?.isConnected) { game.running = false; clearInterval(timer); cancelAnimationFrame(raf); return; }
    const dt = game.lastFrame ? Math.min((ts - game.lastFrame) / 16.67, 2) : 1; game.lastFrame = ts;
    if (!game.paused) update(dt, ts);
    draw();
    raf = requestAnimationFrame(loop);
  }
  function lanes(n) { return n === 4 ? [135,365,595,825] : n === 2 ? [307,653] : [192,480,768]; }
  function update(dt, ts) {
    if (game.keys.left) game.playerX -= 6.5 * dt;
    if (game.keys.right) game.playerX += 6.5 * dt;
    game.playerX = Math.max(42, Math.min(W-42, game.playerX));
    if (game.keys.fire && ts - game.lastShot > 230) {
      game.bullets.push({x:game.playerX,y:H-76}); game.lastShot = ts;
    }
    game.bullets.forEach(b => b.y -= 10.5 * dt);
    game.bullets = game.bullets.filter(b => b.y > -20);
    game.enemyY += Math.max(.18, game.speed + Math.floor(game.correct/3)*.055 + (game.difficulty === 'hard' ? .16 : game.difficulty === 'easy' ? -.08 : 0)) * dt;
    const xs = lanes(game.q.options.length), cw = game.q.options.length === 4 ? 190 : 220;
    for (let i=0;i<xs.length;i++) {
      const hit = game.bullets.findIndex(b => b.x >= xs[i]-cw/2 && b.x <= xs[i]+cw/2 && b.y >= game.enemyY-44 && b.y <= game.enemyY+48);
      if (hit >= 0 && !game.resolving) { game.bullets.splice(hit,1); hitTarget(i); break; }
    }
    if (game.enemyY > H-120 && !game.resolving) loseLife('Musuh lolos! Bidik lebih cepat.');
  }
  function hitTarget(i) {
    if (game.resolving) return; game.resolving = true;
    const feedback = document.querySelector('#ssFeedback');
    if (i === game.q.answer) {
      game.correct++; game.combo++; game.bestCombo = Math.max(game.bestCombo,game.combo);
      const points = 20 + Math.min(game.combo,10)*2 + (game.boss ? 30 : 0);
      game.score += points; addPoints(points);
      feedback.textContent = `🎯 TEPAT! +${points} XP — ${game.q.explanation}`; hud();
      setTimeout(() => { if (game?.running && canvas?.isConnected) nextQuestion(); }, 1000);
    } else {
      game.lives--; game.combo = 0; feedback.textContent = `💥 Belum tepat. Jawaban benar: ${game.q.options[game.q.answer]}. ${game.q.explanation}`;
      hud();
      if (game.lives <= 0) setTimeout(() => finish(false,'Nyawamu habis. Coba lagi, pilot!'),800);
      else setTimeout(() => { if (game?.running && canvas?.isConnected) { game.enemyY=125; game.bullets=[]; game.resolving=false; } },1000);
    }
  }
  function loseLife(message) {
    if (game.resolving) return;
    game.lives--; game.combo=0; game.enemyY=125; game.bullets=[];
    document.querySelector('#ssFeedback').textContent = `⚠️ ${message}`; hud();
    if (game.lives<=0) finish(false,'Pesawatmu kehabisan energi!');
  }
  function hud() {
    if (!game) return;
    document.querySelector('#ssScore').textContent=game.score;
    document.querySelector('#ssLives').textContent='❤️'.repeat(Math.max(0,game.lives))+'🖤'.repeat(Math.max(0,5-game.lives));
    document.querySelector('#ssLevel').textContent=Math.min(4,1+Math.floor(game.correct/3));
    document.querySelector('#ssCombo').textContent=`×${game.combo}`;
  }

  const stars = Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,a:Math.random()*.6+.2}));
  function roundRect(c,x,y,w,h,r) {
    c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
  }
  function draw() {
    const c=ctx; c.clearRect(0,0,W,H);
    const bg=c.createLinearGradient(0,0,0,H); bg.addColorStop(0,'#091b37'); bg.addColorStop(.55,'#102b4d'); bg.addColorStop(1,'#071426');
    c.fillStyle=bg; c.fillRect(0,0,W,H);
    stars.forEach((s,i)=>{c.globalAlpha=s.a;c.fillStyle=i%4===0?'#f8d58a':'#dcecff';c.beginPath();c.arc(s.x,(s.y+game.correct*2)%H,s.r,0,Math.PI*2);c.fill();}); c.globalAlpha=1;
    c.fillStyle='#d8a66a';c.beginPath();c.arc(800,42,37,0,Math.PI*2);c.fill();
    c.strokeStyle='#7797b8';c.lineWidth=2;c.beginPath();c.ellipse(800,42,70,17,-.25,0,Math.PI*2);c.stroke();
    if(game.boss){c.fillStyle='#ffd27b';c.font='bold 18px Arial';c.textAlign='center';c.fillText('⚠ BOSS WAVE ⚠',W/2,34);}
    drawEnemies(c);
    game.bullets.forEach(b=>{c.save();c.shadowColor='#ffe38a';c.shadowBlur=15;c.fillStyle='#ffe38a';roundRect(c,b.x-3,b.y-10,6,19,3);c.fill();c.restore();});
    drawPlayer(c);
    if(game.paused){c.fillStyle='rgba(3,10,22,.5)';c.fillRect(0,0,W,H);}
  }
  function drawEnemies(c) {
    const opts=game.q.options, xs=lanes(opts.length), cw=opts.length===4?190:220;
    opts.forEach((label,i)=>{
      const x=xs[i], y=game.enemyY, gold=i===game.q.answer;
      c.save();c.shadowColor=gold?'#d9a84f':'#78a5d1';c.shadowBlur=14;c.fillStyle=gold?'#b77b32':'#4c7ca7';
      c.beginPath();c.ellipse(x,y-38,36,12,0,0,Math.PI*2);c.fill();c.fillStyle='#d8e9f6';c.beginPath();c.arc(x,y-43,14,Math.PI,0);c.fill();c.restore();
      c.save();c.shadowColor=gold?'#d9a84f':'#78a5d1';c.shadowBlur=game.boss?20:10;
      roundRect(c,x-cw/2,y-22,cw,76,12);c.fillStyle=game.boss?'rgba(92,48,34,.97)':'rgba(17,43,69,.97)';c.fill();
      c.lineWidth=game.boss?3:2;c.strokeStyle=gold?'#e8b85f':'#78a5d1';c.stroke();c.restore();
      c.save();c.fillStyle='#f5f8fc';c.textAlign='center';c.textBaseline='middle';
      const str=String(label), arabic=/[\u0600-\u06FF]/.test(str);c.direction=arabic?'rtl':'ltr';
      c.font=`700 ${str.length>24?14:str.length>15?16:arabic?22:18}px ${arabic?'"Noto Naskh Arabic",Tahoma,serif':'Arial,sans-serif'}`;
      c.fillText(str.length>30?str.slice(0,28)+'…':str,x,y+8,cw-18);
      c.fillStyle='#9fb8cf';c.font='bold 10px Arial';c.fillText(String.fromCharCode(65+i),x,y+43);c.direction='ltr';
    });
  }
  function drawPlayer(c) {
    const x=game.playerX,y=H-56;c.save();c.shadowColor='#54d8d0';c.shadowBlur=18;
    c.fillStyle='#ffb35c';c.beginPath();c.moveTo(x-10,y+18);c.lineTo(x,y+49);c.lineTo(x+10,y+18);c.closePath();c.fill();
    c.fillStyle='#66c9c1';c.beginPath();c.moveTo(x,y-30);c.lineTo(x-39,y+25);c.lineTo(x-10,y+18);c.lineTo(x,y+29);c.lineTo(x+10,y+18);c.lineTo(x+39,y+25);c.closePath();c.fill();
    c.fillStyle='#eaf6ff';c.beginPath();c.ellipse(x,y-5,9,17,0,0,Math.PI*2);c.fill();c.restore();
  }

  function finish(won,message) {
    if(!game?.running)return;game.running=false;clearInterval(timer);cancelAnimationFrame(raf);
    const best=Math.max(game.score,read('arabiyaSpaceBest'));write('arabiyaSpaceBest',best);
    stage.innerHTML=`<div class="space-result"><div class="space-result-icon">${won?'🏆':'🛸'}</div><span class="space-eyebrow">${won?'MISSION COMPLETE':'MISSION ENDED'}</span>
      <h3>${won?'Galaksi berhasil diselamatkan!':'Misi belum berhasil!'}</h3><p>${message}</p>
      <div class="space-result-grid"><div><small>SKOR MISI</small><strong>${game.score}</strong></div><div><small>JAWABAN BENAR</small><strong>${game.correct}/10</strong></div>
      <div><small>COMBO TERBAIK</small><strong>×${game.bestCombo}</strong></div><div><small>REKOR TERBAIK</small><strong>${best}</strong></div></div>
      <p class="space-result-note">Poin telah ditambahkan ke total poin game ARABIYA.</p>
      <div class="space-result-actions"><button class="space-start" id="ssReplay">Main lagi 🚀</button><button class="space-back" id="ssBack">Pilih misi lain</button></div></div>`;
    document.querySelector('#ssReplay').addEventListener('click',()=>start(game.level,game.mode,game.difficulty));
    document.querySelector('#ssBack').addEventListener('click',lobby);
  }

  tab.addEventListener('click',()=>{document.querySelectorAll('.game-tab').forEach(b=>b.classList.toggle('active',b===tab));lobby();});
})();
