/* ARABIYA SPACE MISSION 4.0.1 — question loading fix */
(() => {
  'use strict';

  const data = window.ARABIYA_DATA;
  const stage = document.querySelector('#gameStage');
  const tabs = document.querySelector('.game-tabs');
  if (!data || !stage || !tabs || document.querySelector('#spaceShooterTab')) return;

  const W = 1120, H = 630;
  const STORE = {
    points: 'arabiyaV3GamePoints',
    coins: 'arabiyaSpaceCoins',
    best: 'arabiyaSpaceBest',
    pilot: 'arabiyaSpacePilot',
    ship: 'arabiyaSpaceShip',
    map: 'arabiyaSpaceMap',
    unlocked: 'arabiyaSpaceUnlockedShips',
    sound: 'arabiyaSpaceSound'
  };
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[ch]);
  const read = (key, fallback = 0) => {
    try {
      const value = localStorage.getItem(key);
      if (value === null) return fallback;
      const parsed = JSON.parse(value);
      return parsed ?? fallback;
    } catch (_) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  };
  const shuffle = items => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  const PILOTS = [
    { id:'alpha', name:'Pilot Alpha', role:'Navigator', asset:'assets/pilot-01.png', faceAsset:'assets/pilot-01-face.jpg', perk:'Turbo pulih lebih cepat', boost:1.15 },
    { id:'main', name:'Komandan ARABIYA', role:'Pilot utama', asset:'assets/pilot-02.png', faceAsset:'assets/pilot-02-face.jpg', perk:'Seimbang untuk semua misi', boost:1 },
    { id:'nova', name:'Pilot Nova', role:'Sharpshooter', asset:'assets/pilot-03.png', faceAsset:'assets/pilot-03-face.jpg', perk:'Tembakan lebih rapat', boost:0.9 }
  ];
  const SHIPS = [
    { id:'aegis', name:'Aegis One', className:'Balanced', cost:0, speed:5.1, fireRate:190, colors:['#58d8cf','#1d7990','#ffbf65'], accent:'#a8fff0' },
    { id:'solar', name:'Solar Flare', className:'Speed', cost:120, speed:6.3, fireRate:210, colors:['#ffbd59','#e56b37','#ffe5a2'], accent:'#fff0bd' },
    { id:'nebula', name:'Nebula X', className:'Rapid Fire', cost:180, speed:5.2, fireRate:125, colors:['#b59cff','#6651bf','#f0d9ff'], accent:'#e6d9ff' },
    { id:'emerald', name:'Emerald Guard', className:'Shield', cost:250, speed:5.4, fireRate:185, colors:['#72e2a2','#19866e','#c7ffda'], accent:'#d7ffe4' }
  ];
  const MAPS = [
    { id:'orion', name:'Orion Nebula', subtitle:'Kabut bintang & reruntuhan kuno', sky:['#07152f','#132d56','#080f24'], glow:'#5366bb', planet:'#d8a56e', zone:'Nebula Orion' },
    { id:'solaris', name:'Solar Frontier', subtitle:'Matahari raksasa & sabuk asteroid', sky:['#20112b','#57304a','#140d21'], glow:'#d87946', planet:'#f4a64c', zone:'Solar Frontier' },
    { id:'cryon', name:'Cryon Icefield', subtitle:'Planet es & kristal bercahaya', sky:['#071d32','#16445d','#08172c'], glow:'#58c8e8', planet:'#b7e6f5', zone:'Cryon Icefield' },
    { id:'cyber', name:'Cyber Galaxy', subtitle:'Kota neon di ujung galaksi', sky:['#100f31','#28265c','#090e24'], glow:'#9d71ff', planet:'#8b79ed', zone:'Cyber Galaxy' }
  ];

  let selectedPilot = String(read(STORE.pilot, 'main'));
  let selectedShip = String(read(STORE.ship, 'aegis'));
  let selectedMap = String(read(STORE.map, 'orion'));
  if (!PILOTS.some(pilot => pilot.id === selectedPilot)) selectedPilot = 'main';
  if (!SHIPS.some(ship => ship.id === selectedShip)) selectedShip = 'aegis';
  if (!MAPS.some(map => map.id === selectedMap)) selectedMap = 'orion';
  let unlockedShips = read(STORE.unlocked, ['aegis']);
  if (!Array.isArray(unlockedShips)) unlockedShips = ['aegis'];
  let soundEnabled = read(STORE.sound, true) !== false;
  let game = null, canvas = null, ctx = null, raf = 0;
  let audioContext = null;

  const images = {};
  [...PILOTS.flatMap(p => [p.asset,p.faceAsset]), 'assets/crew-original.jpg'].forEach(src => {
    const image = new Image();
    image.src = src;
    images[src] = image;
  });

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = 'spaceShooterTab';
  tab.className = 'game-tab';
  tab.dataset.game = 'space';
  tab.textContent = '🚀 Space Mission';
  tabs.append(tab);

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

  function optionsFor(correct, pool, count = 3) {
    const wrong = shuffle([...new Set(pool.filter(item => item && item !== correct))]).slice(0, count - 1);
    return shuffle([correct, ...wrong]);
  }

  function buildDeck(mode, level, difficulty) {
    const count = difficulty === 'hard' ? 4 : 3;
    if (mode === 'vocab') {
      const words = (data.vocabulary || []).filter(item => item.arabic && item.meaning);
      return shuffle(words.map(word => {
        const options = optionsFor(word.meaning, words.map(item => item.meaning), count);
        return {
          prompt:`مَا مَعْنَى ${word.arabic}؟`,
          instruction:`Apa arti mufradat ${word.arabic}?`,
          options, answer:options.indexOf(word.meaning),
          explanation:`${word.arabic} (${word.translit || ''}) berarti ${word.meaning}.`
        };
      }));
    }
    if (mode === 'nahwu') {
      return shuffle((data.quiz?.[level] || []).map(question => ({
        prompt:question.question,
        instruction:question.instruction || 'Pilih jawaban yang paling tepat.',
        options:[...question.options],
        answer:Number(question.answer),
        explanation:question.explanation || 'Pelajari kembali kaidah ini.'
      })).filter(question => question.options.length >= 2 && question.answer >= 0 && question.answer < question.options.length));
    }
    if (mode === 'sharaf') {
      return shuffle((sharaf[level] || sharaf.X).map(question => ({
        prompt:question[0], instruction:question[1], options:[...question[2]],
        answer:question[3], explanation:question[4]
      })));
    }
    const lessons = data.classes?.[level] || [];
    const examples = lessons.flatMap(lesson => (lesson.examples || []).map(example => ({
      ar:example.ar || example.arabic, meaning:example.meaning
    }))).filter(example => example.ar && example.meaning);
    return shuffle(examples.map(example => {
      const options = optionsFor(example.meaning, examples.map(item => item.meaning), count);
      return {
        prompt:example.ar,
        instruction:'Tembak pesawat yang membawa terjemahan paling tepat.',
        options, answer:options.indexOf(example.meaning),
        explanation:`${example.ar} berarti: ${example.meaning}`
      };
    }));
  }

  function totalPoints() {
    const n = Number(localStorage.getItem(STORE.points) || 0);
    return Number.isFinite(n) ? n : 0;
  }
  function addPoints(points) {
    const total = totalPoints() + points;
    try { localStorage.setItem(STORE.points, String(total)); } catch (_) {}
    const node = $('#gamePoints');
    if (node) node.textContent = total;
  }
  function getCoins() { return Math.max(0, Number(read(STORE.coins, 0)) || 0); }
  function setCoins(value) {
    write(STORE.coins, Math.max(0, Math.floor(value)));
    const node = $('#smCoinBalance');
    if (node) node.textContent = Math.max(0, Math.floor(value));
  }
  function getShip(id) { return SHIPS.find(ship => ship.id === id) || SHIPS[0]; }
  function getPilot(id) { return PILOTS.find(pilot => pilot.id === id) || PILOTS[1]; }
  function getMap(id) { return MAPS.find(map => map.id === id) || MAPS[0]; }
  function notify(message) {
    const node = $('#smToast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('is-visible');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => node.classList.remove('is-visible'), 2200);
  }

  function lobby() {
    if (game) game.running = false;
    cancelAnimationFrame(raf);
    const coins = getCoins();
    const currentPilot = getPilot(selectedPilot);
    const currentShip = getShip(selectedShip);
    stage.innerHTML = `
      <section class="sm-lobby">
        <div class="sm-lobby-top">
          <div>
            <span class="sm-eyebrow">✦ ARABIYA SPACE MISSION · VERSION 4.0</span>
            <h3>Jelajahi galaksi. Temukan sinyal. Kuasai Bahasa Arab.</h3>
            <p>Terbang bebas melintasi sektor luar angkasa, temukan beacon soal, lalu kalahkan drone jawaban dengan tembakan yang tepat.</p>
          </div>
          <div class="sm-wallet"><span>✦ KOIN MISI</span><strong id="smCoinBalance">${coins}</strong><small>Hadiah dari setiap misi</small></div>
          <button type="button" class="sm-sound-toggle" id="smSoundToggle">${soundEnabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF'}</button>
        </div>

        <div class="sm-lobby-grid">
          <section class="sm-crew-panel">
            <div class="sm-panel-label">YOUR CREW / KRU PILOT</div>
            <div class="sm-crew-showcase">
              <div class="sm-original-photo">
                <img src="assets/crew-original.jpg" alt="Foto asli tiga anggota kru ARABIYA">
                <span>FOTO KRU ASLI</span>
              </div>
              <div class="sm-current-pilot">
                <div class="sm-current-portrait"><img id="smCurrentPilotImage" src="${esc(currentPilot.asset)}" alt="${esc(currentPilot.name)}"></div>
                <div><small>PILOT TERPILIH</small><strong id="smCurrentPilotName">${esc(currentPilot.name)}</strong><span id="smCurrentPilotPerk">${esc(currentPilot.perk)}</span></div>
              </div>
            </div>
            <div class="sm-pilot-grid">
              ${PILOTS.map(pilot => `
                <button type="button" class="sm-pilot-choice ${pilot.id === selectedPilot ? 'is-selected' : ''}" data-pilot="${pilot.id}">
                  <span class="sm-pilot-art"><img src="${pilot.asset}" alt=""></span>
                  <span><b>${esc(pilot.name)}</b><small>${esc(pilot.role)}</small></span>
                  <i>${pilot.id === selectedPilot ? '✓' : 'SELECT'}</i>
                </button>`).join('')}
            </div>
            <div class="sm-crew-note">Tiga karakter kru dibuat berdasarkan foto asli yang kamu kirim. Komandan ARABIYA (karakter tengah) menjadi pilot utama secara default.</div>
          </section>

          <section class="sm-config-panel">
            <div class="sm-panel-label">MISSION CONTROL / PENGATURAN MISI</div>
            <div class="sm-config-grid">
              <label>Jenjang kelas
                <select id="smClass"><option>X</option><option>XI</option><option>XII</option></select>
              </label>
              <label>Materi misi
                <select id="smMode">
                  <option value="vocab">🧠 Mufradat — arti kosakata</option>
                  <option value="nahwu">📚 Nahwu — kaidah kalimat</option>
                  <option value="sharaf">🔤 Sharaf — perubahan kata</option>
                  <option value="translation">🌍 Tarjamah — terjemahan</option>
                </select>
              </label>
              <label>Kesulitan
                <select id="smDifficulty"><option value="easy">Mudah</option><option value="normal" selected>Normal</option><option value="hard">Sulit</option></select>
              </label>
              <label>Wilayah galaksi
                <select id="smMap">${MAPS.map(map => `<option value="${map.id}" ${map.id === selectedMap ? 'selected' : ''}>${esc(map.name)}</option>`).join('')}</select>
              </label>
            </div>

            <div class="sm-ship-heading"><span>HANGAR / SKIN PESAWAT</span><small>Pilih pesawat untuk misi</small></div>
            <div class="sm-ship-grid">
              ${SHIPS.map(ship => {
                const unlocked = unlockedShips.includes(ship.id) || ship.cost === 0;
                return `<button type="button" class="sm-ship-choice ${ship.id === selectedShip ? 'is-selected' : ''} ${unlocked ? '' : 'is-locked'}" data-ship="${ship.id}">
                  <span class="sm-ship-preview" style="--ship-a:${ship.colors[0]};--ship-b:${ship.colors[1]};--ship-c:${ship.colors[2]}"><i></i></span>
                  <b>${esc(ship.name)}</b><small>${esc(ship.className)}</small>
                  <em>${unlocked ? (ship.id === selectedShip ? '✓ DIPILIH' : 'PILIH') : `🔒 ${ship.cost} koin`}</em>
                </button>`;
              }).join('')}
            </div>
            <div class="sm-ship-info" id="smShipInfo">${esc(currentShip.name)} · ${esc(currentShip.className)} · Siap terbang</div>
            <button class="sm-start" id="smStart">MULAI PETUALANGAN <span>➜</span></button>
            <div class="sm-lobby-bottom">
              <span>⌨️ WASD / panah: terbang</span><span>SPACE: laser</span><span>SHIFT: turbo</span><span>X: rudal</span><span>Q: perisai</span>
            </div>
          </section>
        </div>

        <div class="sm-lobby-foot">
          <div><b>✦ 4 SEKTOR EKSPLORASI</b><span>Asteroid · Nebula · Planet · Data Beacon</span></div>
          <div><b>⚡ SENJATA & POWER-UP</b><span>Laser · Turbo · Rudal · Shield · Koin</span></div>
          <div><b>🏆 PROGRES TERSIMPAN</b><span>XP, koin, skin, dan rekor tersimpan di browser</span></div>
        </div>
        <div class="sm-toast" id="smToast" role="status" aria-live="polite"></div>
      </section>`;

    $('#smClass').value = 'X';
    $('#smSoundToggle').addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      write(STORE.sound, soundEnabled);
      $('#smSoundToggle').textContent = soundEnabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF';
      if (game) game.sound = soundEnabled;
    });
    $$('.sm-pilot-choice').forEach(button => button.addEventListener('click', () => {
      selectedPilot = button.dataset.pilot;
      write(STORE.pilot, selectedPilot);
      $$('.sm-pilot-choice').forEach(item => {
        item.classList.toggle('is-selected', item === button);
        item.querySelector('i').textContent = item === button ? '✓' : 'SELECT';
      });
      const pilot = getPilot(selectedPilot);
      $('#smCurrentPilotImage').src = pilot.asset;
      $('#smCurrentPilotName').textContent = pilot.name;
      $('#smCurrentPilotPerk').textContent = pilot.perk;
    }));
    $$('.sm-ship-choice').forEach(button => button.addEventListener('click', () => {
      const ship = getShip(button.dataset.ship);
      if (!unlockedShips.includes(ship.id) && ship.cost > 0) {
        if (getCoins() < ship.cost) {
          notify(`Koin belum cukup. Kamu membutuhkan ${ship.cost} koin.`);
          return;
        }
        setCoins(getCoins() - ship.cost);
        unlockedShips.push(ship.id);
        write(STORE.unlocked, unlockedShips);
        notify(`${ship.name} berhasil dibuka!`);
      }
      selectedShip = ship.id;
      write(STORE.ship, selectedShip);
      $$('.sm-ship-choice').forEach(item => {
        item.classList.toggle('is-selected', item === button);
        const em = item.querySelector('em');
        em.textContent = item === button ? '✓ DIPILIH' : (unlockedShips.includes(item.dataset.ship) ? 'PILIH' : `🔒 ${getShip(item.dataset.ship).cost} koin`);
        item.classList.toggle('is-locked', !unlockedShips.includes(item.dataset.ship));
      });
      $('#smShipInfo').textContent = `${ship.name} · ${ship.className} · Kecepatan ${ship.speed.toFixed(1)} · Laser ${ship.fireRate} ms`;
    }));
    $('#smMap').value = selectedMap;
    $('#smMap').addEventListener('change', event => {
      selectedMap = event.target.value;
      write(STORE.map, selectedMap);
    });
    $('#smStart').addEventListener('click', () => {
      selectedMap = $('#smMap').value;
      write(STORE.map, selectedMap);
      start($('#smClass').value, $('#smMode').value, $('#smDifficulty').value);
    });
  }

  function makeDeckQuestion(level, mode, difficulty) {
    const deck = buildDeck(mode, level, difficulty);
    return deck;
  }

  function start(level, mode, difficulty) {
    const deck = makeDeckQuestion(level, mode, difficulty);
    if (!deck.length) {
      notify('Belum ada soal untuk pilihan ini. Coba materi lain.');
      lobby();
      return;
    }
    if (!unlockedShips.includes(selectedShip)) selectedShip = 'aegis';
    const pilot = getPilot(selectedPilot);
    const ship = getShip(selectedShip);
    const map = getMap(selectedMap);
    game = {
      level, mode, difficulty, deck, cursor:0, q:null,
      score:0, correct:0, lives:5, time:180, combo:0, bestCombo:0,
      phase:'beacon', phaseTimer:0, targets:[], bullets:[], missiles:[], particles:[], pickups:[],
      player:{x:W/2,y:H-118}, keys:{left:false,right:false,up:false,down:false,fire:false},
      pilot, ship, map, boss:false, bossHP:0, turbo:100, missileAmmo:3, shieldCharges:1,
      shieldUntil:0, boostUntil:0, invulnerableUntil:0, lastShot:0, lastPickup:0,
      worldDistance:0, elapsed:0, lastFrame:0, running:true, paused:false, resolving:false,
      signal:null, shake:0, sector:0, sound:soundEnabled
    };
    stage.innerHTML = `
      <section class="sm-game">
        <div class="sm-hud">
          <div><small>SKOR</small><strong id="smScore">0</strong></div>
          <div><small>NYAWA</small><strong id="smLives">❤️❤️❤️❤️❤️</strong></div>
          <div><small>WAKTU</small><strong id="smTime">180</strong></div>
          <div><small>SEKTOR</small><strong id="smSector">01</strong></div>
          <div><small>COMBO</small><strong id="smCombo">×0</strong></div>
          <div><small>KOIN</small><strong id="smCoins">${getCoins()}</strong></div>
          <button class="sm-pause" id="smPause">Ⅱ JEDA</button>
        </div>
        <div class="sm-question">
          <div class="sm-question-top"><span id="smPhaseLabel">✦ DATA BEACON TERDETEKSI</span><span id="smZoneLabel">${esc(map.zone)}</span></div>
          <p id="smInstruction">Terbang menuju beacon bercahaya untuk menemukan soal Bahasa Arab.</p>
          <strong id="smPrompt">CARI SINYAL DATA ✦</strong>
          <small id="smFeedback">Soal sudah ditemukan. Dekati beacon atau tekan BUKA SOAL.</small>
          <button type="button" class="sm-open-question" id="smOpenQuestion">✦ BUKA SOAL</button>
        </div>
        <div class="sm-canvas-wrap">
          <canvas id="smCanvas" width="${W}" height="${H}" aria-label="Arena eksplorasi dan tembak ARABIYA Space Mission"></canvas>
          <div class="sm-overlay" id="smOverlay" hidden>
            <b>MISSION PAUSED</b><span>Petualangan dihentikan sementara.</span><button id="smResume">LANJUTKAN</button>
          </div>
        </div>
        <div class="sm-control-row">
          <div class="sm-dpad" aria-label="Kontrol penerbangan">
            <button data-sm="up" aria-label="Terbang ke atas">▲</button>
            <div><button data-sm="left" aria-label="Terbang ke kiri">◀</button><button data-sm="down" aria-label="Terbang ke bawah">▼</button><button data-sm="right" aria-label="Terbang ke kanan">▶</button></div>
          </div>
          <div class="sm-abilities">
            <button data-sm="fire" class="sm-fire">✦ LASER <small>SPACE</small></button>
            <button data-sm="turbo" class="sm-turbo">⚡ TURBO <small>SHIFT</small></button>
            <button data-sm="missile" class="sm-missile">🚀 RUDAL <small>X · ${game.missileAmmo}</small></button>
            <button data-sm="shield" class="sm-shield">🛡 SHIELD <small>Q · ${game.shieldCharges}</small></button>
          </div>
        </div>
        <div class="sm-game-help">Soal muncul sejak misi dimulai. Dekati <b>DATA BEACON</b> atau tekan <b>BUKA SOAL</b>, lalu tembak drone dengan jawaban yang tepat. Kumpulkan koin dan power-up selama eksplorasi.</div>
      </section>`;
    canvas = $('#smCanvas');
    ctx = canvas.getContext('2d');
    if (!ctx) {
      stage.textContent = 'Browser tidak mendukung Canvas. Gunakan Chrome atau Edge versi terbaru.';
      game.running = false;
      return;
    }
    bindGameControls();
    spawnBeacon(); // Muat soal pertama dan beacon sejak misi dimulai.
    updateQuestionPanel('beacon');
    updateHud();
    $('#smOpenQuestion').addEventListener('click', startQuestion);
    $('#smPause').addEventListener('click', togglePause);
    $('#smResume').addEventListener('click', togglePause);
    raf = requestAnimationFrame(loop);
  }

  function bindGameControls() {
    $$('[data-sm]').forEach(button => {
      const action = button.dataset.sm;
      const down = event => {
        event.preventDefault();
        if (!game?.running || game.paused) return;
        if (['turbo','missile','shield'].includes(action)) {
          if (action === 'turbo') activateTurbo();
          if (action === 'missile') fireMissile();
          if (action === 'shield') activateShield();
        } else if (game.keys[action] !== undefined) {
          game.keys[action] = true;
        }
      };
      const up = event => {
        event.preventDefault();
        if (game && game.keys[action] !== undefined) game.keys[action] = false;
      };
      button.addEventListener('pointerdown', down);
      button.addEventListener('pointerup', up);
      button.addEventListener('pointerleave', up);
      button.addEventListener('pointercancel', up);
      button.addEventListener('contextmenu', event => event.preventDefault());
    });
  }

  function onKeyDown(event) {
    if (!game?.running || game.paused || !canvas?.isConnected) return;
    const key = event.key.toLowerCase();
    if (key === 'arrowleft' || key === 'a') { game.keys.left = true; event.preventDefault(); }
    if (key === 'arrowright' || key === 'd') { game.keys.right = true; event.preventDefault(); }
    if (key === 'arrowup' || key === 'w') { game.keys.up = true; event.preventDefault(); }
    if (key === 'arrowdown' || key === 's') { game.keys.down = true; event.preventDefault(); }
    if (event.code === 'Space') { game.keys.fire = true; event.preventDefault(); }
    if (key === 'shift' && !event.repeat) { activateTurbo(); event.preventDefault(); }
    if (key === 'x' && !event.repeat) { fireMissile(); event.preventDefault(); }
    if (key === 'q' && !event.repeat) { activateShield(); event.preventDefault(); }
    if (key === 'escape' && !event.repeat) { togglePause(); event.preventDefault(); }
  }
  function onKeyUp(event) {
    if (!game) return;
    const key = event.key.toLowerCase();
    if (key === 'arrowleft' || key === 'a') game.keys.left = false;
    if (key === 'arrowright' || key === 'd') game.keys.right = false;
    if (key === 'arrowup' || key === 'w') game.keys.up = false;
    if (key === 'arrowdown' || key === 's') game.keys.down = false;
    if (event.code === 'Space') game.keys.fire = false;
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    if (game?.running && !game.paused) togglePause();
  });

  function togglePause() {
    if (!game?.running) return;
    game.paused = !game.paused;
    const overlay = $('#smOverlay');
    if (overlay) overlay.hidden = !game.paused;
    const button = $('#smPause');
    if (button) button.textContent = game.paused ? '▶ LANJUT' : 'Ⅱ JEDA';
    game.keys = {left:false,right:false,up:false,down:false,fire:false};
  }

  function activateTurbo() {
    if (!game?.running || game.paused || game.turbo < 28 || game.boostUntil > performance.now()) return;
    game.turbo -= 28;
    game.boostUntil = performance.now() + 1650;
    game.invulnerableUntil = Math.max(game.invulnerableUntil, game.boostUntil);
    sound('turbo');
    updateHud();
  }
  function activateShield() {
    if (!game?.running || game.paused || game.shieldCharges <= 0 || game.shieldUntil > performance.now()) return;
    game.shieldCharges--;
    game.shieldUntil = performance.now() + 5000;
    sound('shield');
    updateHud();
  }
  function fireMissile() {
    if (!game?.running || game.paused || game.missileAmmo <= 0 || game.phase !== 'quiz' || !game.targets.length) return;
    const target = [...game.targets].sort((a,b) => Math.abs(a.x-game.player.x)-Math.abs(b.x-game.player.x))[0];
    game.missileAmmo--;
    game.missiles.push({x:game.player.x,y:game.player.y-32,target,age:0});
    sound('missile');
    updateHud();
  }

  function sound(type = 'hit') {
    if (!soundEnabled || !game?.sound) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioContext ||= new AudioCtx();
      if (audioContext.state === 'suspended') audioContext.resume();
      const presets = {
        hit:[620,0.08,'sine'], wrong:[150,0.18,'sawtooth'], coin:[880,0.07,'sine'],
        turbo:[330,0.22,'triangle'], missile:[210,0.16,'sawtooth'], shield:[460,0.15,'sine'],
        beacon:[520,0.13,'triangle'], win:[740,0.3,'sine'], lose:[110,0.35,'triangle']
      };
      const [frequency,duration,wave] = presets[type] || presets.hit;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = wave;
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(50,frequency*0.72), audioContext.currentTime+duration);
      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.06, audioContext.currentTime+0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime+duration);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(); oscillator.stop(audioContext.currentTime+duration+0.02);
    } catch (_) {}
  }

  function updateQuestionPanel(phase, feedback = '') {
    const phaseLabel = $('#smPhaseLabel');
    const instruction = $('#smInstruction');
    const prompt = $('#smPrompt');
    const feedbackNode = $('#smFeedback');
    if (!phaseLabel || !instruction || !prompt || !feedbackNode) return;
    const openQuestionButton = $('#smOpenQuestion');
    if (openQuestionButton) openQuestionButton.hidden = phase !== 'beacon';
    if (phase === 'beacon') {
      phaseLabel.textContent = '✦ DATA BEACON TERDETEKSI';
      instruction.textContent = game.q?.instruction || 'Temukan beacon bercahaya untuk mengaktifkan soal Bahasa Arab.';
      prompt.textContent = game.q?.prompt || 'SINYAL SOAL BELUM TERBACA';
      feedbackNode.textContent = feedback || 'Soal sudah ditemukan. Dekati beacon atau tekan BUKA SOAL.';
    } else if (phase === 'quiz') {
      const labels = {vocab:'MISI MUFRADAT',nahwu:'MISI NAHWU',sharaf:'MISI SHARAF',translation:'MISI TARAJAMAH'};
      phaseLabel.textContent = `${labels[game.mode]} · KELAS ${game.level}`;
      instruction.textContent = game.q.instruction || 'Tembak drone yang membawa jawaban paling tepat.';
      prompt.textContent = game.q.prompt;
      feedbackNode.textContent = feedback || (game.boss ? '⚠ BOSS WAVE! Bidik jawaban yang tepat.' : 'Tembak satu drone jawaban yang paling tepat.');
    } else if (phase === 'feedback') {
      phaseLabel.textContent = '✦ SINYAL TERVERIFIKASI';
      instruction.textContent = 'Jawaban tepat! Data Bahasa Arab berhasil diamankan.';
      prompt.textContent = 'أَحْسَنْتَ! / HEBAT!';
      feedbackNode.textContent = feedback;
    } else if (phase === 'penalty') {
      phaseLabel.textContent = '⚠ SISTEM PERTAHANAN';
      instruction.textContent = 'Target masih mendekat. Susun ulang posisi dan coba lagi.';
      prompt.textContent = game.q?.prompt || 'SINYAL DATA';
      feedbackNode.textContent = feedback;
    }
    const zone = $('#smZoneLabel');
    if (zone) zone.textContent = `${game.map.zone} · ZONA ${String(game.sector+1).padStart(2,'0')}`;
  }

  function updateHud() {
    if (!game) return;
    const set = (id, value) => { const node = $(`#${id}`); if (node) node.textContent = value; };
    set('smScore', game.score);
    set('smLives', '❤️'.repeat(Math.max(0,game.lives)) + '🖤'.repeat(Math.max(0,5-game.lives)));
    set('smTime', Math.ceil(game.time));
    set('smSector', String(game.sector+1).padStart(2,'0'));
    set('smCombo', `×${game.combo}`);
    set('smCoins', getCoins());
    const missileButton = $('[data-sm="missile"] small');
    if (missileButton) missileButton.textContent = `X · ${game.missileAmmo}`;
    const shieldButton = $('[data-sm="shield"] small');
    if (shieldButton) shieldButton.textContent = `Q · ${game.shieldCharges}`;
    const turboButton = $('[data-sm="turbo"]');
    if (turboButton) {
      turboButton.style.setProperty('--turbo-fill', `${game.turbo}%`);
      turboButton.classList.toggle('is-ready', game.turbo >= 28);
    }
  }

  function spawnBeacon() {
    if (!game?.running) return;
    if (game.correct >= 10) {
      finish(true, 'Kamu berhasil mengamankan 10 sinyal Bahasa Arab dan menyelamatkan galaksi!');
      return;
    }
    if (game.cursor >= game.deck.length) {
      game.deck = shuffle(game.deck);
      game.cursor = 0;
    }
    game.q = game.deck[game.cursor++];
    game.phase = 'beacon';
    game.targets = [];
    game.bullets = [];
    game.missiles = [];
    game.signal = {
      x:clamp(game.player.x + (Math.random() - 0.5) * 360, 150, W - 150),
      y:clamp(game.player.y - 145 - Math.random() * 65, 300, 430),
      pulse:0
    };
    game.boss = game.correct > 0 && game.correct % 5 === 4;
    game.bossHP = game.boss ? 1 : 0;
    game.resolving = false;
    updateQuestionPanel('beacon');
  }

  function startQuestion() {
    if (!game?.running || game.phase !== 'beacon') return;
    game.phase = 'quiz';
    game.signal = null;
    const options = game.q.options;
    const xs = options.length >= 4 ? [145,420,700,975] : [225,560,895];
    game.targets = options.map((label,index) => ({
      x:xs[index], y:150 + (index%2)*12, label, index, width:options.length>=4?218:250, bob:Math.random()*6
    }));
    game.bullets = [];
    game.resolving = false;
    updateQuestionPanel('quiz');
    sound('beacon');
    updateHud();
  }

  const starfield = Array.from({length:150}, () => ({
    x:Math.random()*W, y:Math.random()*H, size:Math.random()*1.8+0.35,
    speed:Math.random()*1.7+0.3, alpha:Math.random()*0.65+0.18, hue:Math.random()
  }));
  const nebulaClouds = Array.from({length:12}, () => ({
    x:Math.random()*W, y:Math.random()*H, r:90+Math.random()*180, alpha:0.025+Math.random()*0.035
  }));

  function loop(timestamp) {
    if (!game?.running) { cancelAnimationFrame(raf); return; }
    if (!canvas?.isConnected) {
      game.running = false;
      cancelAnimationFrame(raf);
      return;
    }
    const dt = game.lastFrame ? clamp((timestamp-game.lastFrame)/16.667,0,2) : 1;
    game.lastFrame = timestamp;
    if (!game.paused) update(dt,timestamp);
    draw(timestamp);
    raf = requestAnimationFrame(loop);
  }

  function update(dt, timestamp) {
    game.elapsed += dt/60;
    game.time -= dt/60;
    if (game.time <= 0) {
      game.time = 0;
      updateHud();
      finish(false,'Waktu eksplorasi habis. Coba lagi untuk menyelesaikan misi.');
      return;
    }
    game.worldDistance += dt*(game.boostUntil > timestamp ? 4.2 : 1.75);
    game.sector = Math.min(3, Math.floor(game.correct/3));
    const boost = game.boostUntil > timestamp;
    const movement = (game.ship.speed + (boost ? 3.2 : 0)) * dt * (game.pilot.boost || 1);
    if (game.keys.left) game.player.x -= movement;
    if (game.keys.right) game.player.x += movement;
    if (game.keys.up) game.player.y -= movement*0.85;
    if (game.keys.down) game.player.y += movement*0.85;
    game.player.x = clamp(game.player.x,48,W-48);
    game.player.y = clamp(game.player.y,255,H-72);

    if (game.turbo < 100 && !boost) game.turbo = Math.min(100,game.turbo+0.075*dt);
    if (game.keys.fire && timestamp-game.lastShot > game.ship.fireRate) {
      game.bullets.push({x:game.player.x,y:game.player.y-40,vy:12.5,kind:'laser'});
      game.lastShot = timestamp;
      sound('hit');
    }
    game.bullets.forEach(bullet => bullet.y -= bullet.vy*dt);
    game.bullets = game.bullets.filter(bullet => bullet.y > -30);

    if (game.phase === 'beacon' && game.signal) {
      game.signal.pulse += 0.06*dt;
      game.signal.y += Math.sin(game.elapsed*2.1)*0.12*dt;
      if (distance(game.player,game.signal) < 65) {
        spawnBurst(game.signal.x,game.signal.y,'#80f5ff',24);
        startQuestion();
      }
    }

    if (game.phase === 'quiz') {
      const baseSpeed = game.difficulty === 'easy' ? 0.62 : game.difficulty === 'hard' ? 1.35 : 0.94;
      const enemySpeed = baseSpeed + Math.floor(game.correct/3)*0.11 + (game.boss ? 0.25 : 0);
      game.targets.forEach(target => { target.y += enemySpeed*dt; target.bob += 0.05*dt; });
      for (const bullet of game.bullets) {
        const hit = game.targets.find(target =>
          Math.abs(bullet.x-target.x) < target.width*0.48 && bullet.y > target.y-48 && bullet.y < target.y+72
        );
        if (hit && !game.resolving) {
          game.bullets = game.bullets.filter(item => item !== bullet);
          resolveTarget(hit);
          break;
        }
      }
      for (const missile of game.missiles) {
        missile.age += dt;
        if (missile.target) {
          missile.x += (missile.target.x-missile.x)*0.16*dt;
          missile.y -= 10.5*dt;
          if (Math.abs(missile.x-missile.target.x)<24 && missile.y<missile.target.y+65) {
            const target = missile.target;
            missile.target = null;
            if (!game.resolving) resolveTarget(target);
          }
        } else missile.y -= 10*dt;
      }
      game.missiles = game.missiles.filter(missile => missile.y > -40 && missile.age < 90);
      if (!game.resolving && game.targets.some(target => target.y > H-115)) {
        takeDamage('Drone jawaban lolos dari jangkauan!');
      }
    }

    if (game.phase === 'feedback' || game.phase === 'penalty') {
      game.phaseTimer -= dt/60;
      if (game.phaseTimer <= 0) {
        if (game.phase === 'feedback') spawnBeacon();
        else {
          game.phase = 'quiz';
          game.targets.forEach((target,index) => { target.y = 145 + (index%2)*12; });
          game.bullets = [];
          game.resolving = false;
          updateQuestionPanel('quiz','Coba lagi. Jawaban tidak ditampilkan sebelum target berhasil ditembak.');
        }
      }
    }

    if (game.phase === 'beacon') {
      game.lastPickup += dt/60;
      if (game.lastPickup > 3.1) {
        game.lastPickup = 0;
        const type = Math.random() < 0.56 ? 'coin' : (Math.random() < 0.5 ? 'turbo' : 'shield');
        game.pickups.push({x:80+Math.random()*(W-160),y:90,type,spin:0});
      }
    }
    game.pickups.forEach(item => {
      item.y += 1.4*dt; item.spin += 0.08*dt;
      if (distance(game.player,item)<42) collectPickup(item);
    });
    game.pickups = game.pickups.filter(item => item.y < H+30 && !item.collected);
    game.particles.forEach(particle => {
      particle.x += particle.vx*dt; particle.y += particle.vy*dt;
      particle.vx *= 0.985; particle.vy *= 0.985;
      particle.life -= 0.018*dt;
    });
    game.particles = game.particles.filter(particle => particle.life > 0);
    if (game.shake > 0) game.shake = Math.max(0,game.shake-dt);
    updateHud();
  }

  function resolveTarget(target) {
    if (!game || game.resolving || game.phase !== 'quiz') return;
    game.resolving = true;
    const correct = target.index === game.q.answer;
    if (correct) {
      game.correct++;
      game.combo++;
      game.bestCombo = Math.max(game.bestCombo,game.combo);
      const points = 24 + Math.min(game.combo,10)*3 + (game.boss ? 80 : 0);
      const coins = 8 + Math.min(game.combo,8)*2 + (game.boss ? 30 : 0);
      game.score += points;
      addPoints(points);
      setCoins(getCoins()+coins);
      spawnBurst(target.x,target.y,'#ffe08a',40);
      game.targets = [];
      game.bullets = [];
      game.missiles = [];
      game.phase = 'feedback';
      game.phaseTimer = game.boss ? 1.8 : 1.15;
      updateQuestionPanel('feedback',`🎯 TEPAT! +${points} XP · +${coins} koin${game.boss ? ' · BOSS DIKALAHKAN!' : ''}`);
      sound(game.boss ? 'win' : 'coin');
    } else {
      game.lives--;
      game.combo = 0;
      game.shake = 12;
      game.invulnerableUntil = performance.now()+900;
      spawnBurst(target.x,target.y,'#ff7286',22);
      game.targets.forEach(item => { item.y = 145+(item.index%2)*12; });
      game.bullets = [];
      game.phase = 'penalty';
      game.phaseTimer = 1.0;
      updateQuestionPanel('penalty','💥 Tembakan belum tepat. Cari drone dengan jawaban yang benar; kunci jawaban tidak ditampilkan.');
      sound('wrong');
      if (game.lives <= 0) {
        finish(false,'Energi pesawat habis. Periksa kembali materi dan coba misi berikutnya.');
        return;
      }
    }
    updateHud();
  }

  function takeDamage(message) {
    if (!game || game.invulnerableUntil > performance.now()) return;
    if (game.shieldUntil > performance.now()) {
      game.shieldUntil = 0;
      game.invulnerableUntil = performance.now()+850;
      if (game.phase === 'quiz') game.targets.forEach(target => { target.y = 145+(target.index%2)*12; });
      spawnBurst(game.player.x,game.player.y,'#74dcff',28);
      updateQuestionPanel(game.phase,message+' Perisai menyerap serangan!');
      sound('shield');
      return;
    }
    if (game.phase === 'quiz') game.targets.forEach(target => { target.y = 145+(target.index%2)*12; });
    game.lives--;
    game.combo = 0;
    game.invulnerableUntil = performance.now()+1400;
    game.shake = 16;
    spawnBurst(game.player.x,game.player.y,'#ff7588',30);
    if (game.phase === 'quiz') game.targets.forEach(target => { target.y = 145+(target.index%2)*12; });
    updateQuestionPanel(game.phase,`⚠ ${message}`);
    sound('wrong');
    if (game.lives <= 0) finish(false,'Pesawatmu kehabisan energi. Galaksi membutuhkan pilot yang lebih siap!');
    updateHud();
  }

  function collectPickup(item) {
    if (item.collected) return;
    item.collected = true;
    if (item.type === 'coin') {
      setCoins(getCoins()+5);
      game.score += 5;
      spawnBurst(item.x,item.y,'#ffd46f',12);
      sound('coin');
    } else if (item.type === 'turbo') {
      game.turbo = Math.min(100,game.turbo+35);
      spawnBurst(item.x,item.y,'#75f4ff',14);
      sound('turbo');
    } else {
      game.shieldCharges = Math.min(3,game.shieldCharges+1);
      spawnBurst(item.x,item.y,'#86bfff',14);
      sound('shield');
    }
    updateHud();
  }

  function spawnBurst(x,y,color,count=18) {
    if (!game) return;
    for (let i=0;i<count;i++) {
      const angle=Math.random()*Math.PI*2, speed=1+Math.random()*5;
      game.particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,color,life:0.6+Math.random()*0.5,size:1.5+Math.random()*3});
    }
  }

  function rounded(c,x,y,w,h,r) {
    c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
  }
  function drawText(c,text,x,y,maxWidth,lineHeight,align='center') {
    const words=String(text).split(/\s+/);
    const lines=[]; let line='';
    c.textAlign=align;
    words.forEach(word=>{
      const test=line ? `${line} ${word}` : word;
      if(c.measureText(test).width>maxWidth && line){lines.push(line);line=word;} else line=test;
    });
    if(line) lines.push(line);
    const shown=lines.slice(0,2);
    shown.forEach((value,index)=>c.fillText(value,x,y+(index-(shown.length-1)/2)*lineHeight));
  }

  function drawBackground(timestamp) {
    const c=ctx, map=game.map;
    const sectorPalette = [
      {a:map.sky[0],b:map.sky[1],g:map.glow},
      {a:'#071a32',b:'#1b3158',g:'#4b92b5'},
      {a:'#17102c',b:'#3a2854',g:'#ad6b9b'},
      {a:'#081c29',b:'#1b4a4d',g:'#4fbd9b'}
    ][game.sector];
    const gradient=c.createLinearGradient(0,0,0,H);
    gradient.addColorStop(0,sectorPalette.a);gradient.addColorStop(.58,sectorPalette.b);gradient.addColorStop(1,map.sky[2]);
    c.fillStyle=gradient;c.fillRect(0,0,W,H);
    nebulaClouds.forEach((cloud,index)=>{
      const x=(cloud.x+index*12+Math.sin(game.worldDistance*.002+index)*30)%W;
      const y=(cloud.y+game.worldDistance*(.12+index*.008))%(H+cloud.r)-cloud.r/2;
      const glow=c.createRadialGradient(x,y,0,x,y,cloud.r);
      glow.addColorStop(0,`${sectorPalette.g}${Math.round(cloud.alpha*255).toString(16).padStart(2,'0')}`);
      glow.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=glow;c.fillRect(x-cloud.r,y-cloud.r,cloud.r*2,cloud.r*2);
    });
    starfield.forEach(star=>{
      star.y += star.speed*(game.boostUntil>timestamp?2.3:1)*0.42;
      if(star.y>H){star.y=0;star.x=Math.random()*W;}
      c.globalAlpha=star.alpha;
      c.fillStyle=star.hue>.8?'#ffd98d':'#e5f4ff';
      c.beginPath();c.arc(star.x,star.y,star.size,0,Math.PI*2);c.fill();
    });
    c.globalAlpha=1;

    const planetY=((game.worldDistance*0.32+180)%(H+360))-150;
    const planetX=map.id==='solaris'?850:map.id==='cryon'?235:map.id==='cyber'?850:865;
    const planetRadius=map.id==='solaris'?68:map.id==='cryon'?54:map.id==='cyber'?72:62;
    c.save();
    c.shadowColor=map.glow;c.shadowBlur=34;
    const planetGradient=c.createRadialGradient(planetX-planetRadius*.35,planetY-planetRadius*.4,4,planetX,planetY,planetRadius);
    planetGradient.addColorStop(0,'#fff2d1');planetGradient.addColorStop(.25,map.planet);planetGradient.addColorStop(1,'#26375f');
    c.fillStyle=planetGradient;c.beginPath();c.arc(planetX,planetY,planetRadius,0,Math.PI*2);c.fill();
    c.restore();
    c.save();c.strokeStyle=map.glow;c.globalAlpha=.7;c.lineWidth=3;c.beginPath();c.ellipse(planetX,planetY,planetRadius*1.8,planetRadius*.38,-.25,0,Math.PI*2);c.stroke();c.restore();

    for(let i=0;i<9;i++){
      const x=(i*151+game.worldDistance*.55)%W;
      const y=(i*89+game.worldDistance*1.2)%(H+80)-40;
      c.save();c.translate(x,y);c.rotate(i*1.7+game.worldDistance*.003);
      c.fillStyle=i%2?'rgba(136,165,196,.45)':'rgba(192,157,128,.42)';
      c.beginPath();c.moveTo(-13,-7);c.lineTo(5,-13);c.lineTo(17,1);c.lineTo(3,12);c.lineTo(-16,7);c.closePath();c.fill();c.restore();
    }
    drawRadar();
  }

  function drawRadar() {
    const c=ctx,x=W-172,y=18,w=150,h=80;
    c.save();
    rounded(c,x,y,w,h,10);c.fillStyle='rgba(4,13,29,.65)';c.fill();c.strokeStyle='rgba(174,212,239,.28)';c.stroke();
    c.fillStyle='#9bb8d4';c.font='bold 9px Arial';c.textAlign='left';c.fillText('GALAXY MAP',x+10,y+15);
    c.strokeStyle='rgba(135,189,218,.24)';c.setLineDash([3,4]);c.beginPath();c.moveTo(x+12,y+49);c.lineTo(x+w-12,y+49);c.stroke();c.setLineDash([]);
    c.fillStyle='#62d9d0';c.beginPath();c.arc(x+24+(game.sector*32),y+49,4,0,Math.PI*2);c.fill();
    if(game.signal){c.fillStyle='#ffd06e';c.beginPath();c.arc(x+20+(game.signal.x/W)*(w-40),y+49,4+Math.sin(game.elapsed*5)*1.5,0,Math.PI*2);c.fill();}
    c.fillStyle='#d9e8f7';c.font='8px Arial';c.fillText(`SEKTOR ${game.sector+1}/4`,x+10,y+69);
    c.restore();
  }

  function drawBeacon(timestamp) {
    if(!game.signal)return;
    const c=ctx,b=game.signal,pulse=1+Math.sin(timestamp*.006)*.12;
    c.save();c.translate(b.x,b.y);c.shadowColor='#7df7ff';c.shadowBlur=32;
    c.strokeStyle='rgba(117,242,255,.75)';c.lineWidth=3;c.beginPath();c.arc(0,0,35*pulse,0,Math.PI*2);c.stroke();
    c.fillStyle='#6de6f4';c.beginPath();c.moveTo(0,-25);c.lineTo(22,0);c.lineTo(0,25);c.lineTo(-22,0);c.closePath();c.fill();
    c.fillStyle='#f8ffff';c.beginPath();c.arc(0,0,8,0,Math.PI*2);c.fill();
    c.shadowBlur=0;c.fillStyle='#d9fcff';c.font='bold 12px Arial';c.textAlign='center';c.fillText('DATA BEACON',0,52);
    c.restore();
  }

  function drawTargets() {
    const c=ctx;
    if(game.boss){
      c.save();
      c.shadowColor='#ff8eaf';c.shadowBlur=28;
      c.fillStyle='#5a2c58';c.beginPath();c.moveTo(W/2,45);c.lineTo(W/2-72,95);c.lineTo(W/2-52,112);c.lineTo(W/2,98);c.lineTo(W/2+52,112);c.lineTo(W/2+72,95);c.closePath();c.fill();
      c.strokeStyle='#ffb4cb';c.lineWidth=3;c.stroke();
      c.fillStyle='#ffd3e1';c.beginPath();c.ellipse(W/2,77,16,10,0,0,Math.PI*2);c.fill();
      c.restore();
      c.fillStyle='rgba(255,255,255,.18)';rounded(c,W/2-80,123,160,7,4);c.fill();
      c.fillStyle='#ff8da9';rounded(c,W/2-80,123,160,7,4);c.fill();
      c.fillStyle='#ffe3ed';c.font='bold 10px Arial';c.textAlign='center';c.fillText('BOSS ENCOUNTER',W/2,115);
    }
    game.targets.forEach(target=>{
      const x=target.x+Math.sin(target.bob)*4,y=target.y,w=target.width;
      c.save();c.shadowColor='#78b7e6';c.shadowBlur=18;
      c.fillStyle='#4f91bc';c.beginPath();c.ellipse(x,y-28,36,12,0,0,Math.PI*2);c.fill();
      c.fillStyle='#d7f2ff';c.beginPath();c.arc(x,y-34,14,Math.PI,0);c.fill();
      c.restore();
      c.save();c.shadowColor='#74b9eb';c.shadowBlur=14;
      rounded(c,x-w/2,y-10,w,78,13);
      c.fillStyle='rgba(14,39,66,.97)';c.fill();
      c.strokeStyle='#78b6e5';c.lineWidth=2;c.stroke();
      c.fillStyle='#eaf5ff';c.textAlign='center';c.textBaseline='middle';
      c.font='700 18px "DM Sans",Arial,sans-serif';
      drawText(c,target.label,x,y+27,w-24,21,'center');
      c.fillStyle='#8daecb';c.font='bold 10px Arial';c.fillText(String.fromCharCode(65+target.index),x,y+57);
      c.restore();
    });
  }

  function drawPlayer(timestamp) {
    const c=ctx,p=game.player,ship=game.ship;
    if(game.invulnerableUntil>timestamp && Math.floor(timestamp/90)%2===0)return;
    c.save();c.translate(p.x,p.y);
    if(game.boostUntil>timestamp){
      c.shadowColor=ship.colors[0];c.shadowBlur=34;c.fillStyle=ship.colors[2];
      c.beginPath();c.moveTo(-13,20);c.lineTo(0,82+Math.random()*18);c.lineTo(13,20);c.closePath();c.fill();
    }
    if(game.shieldUntil>timestamp){
      c.strokeStyle='rgba(120,222,255,.85)';c.lineWidth=4;c.shadowColor='#67dfff';c.shadowBlur=22;
      c.beginPath();c.ellipse(0,0,58,68,0,0,Math.PI*2);c.stroke();
    }
    c.shadowColor=ship.colors[0];c.shadowBlur=22;
    c.fillStyle=ship.colors[1];c.beginPath();c.moveTo(0,-58);c.lineTo(-52,28);c.lineTo(-17,18);c.lineTo(0,37);c.lineTo(17,18);c.lineTo(52,28);c.closePath();c.fill();
    c.fillStyle=ship.colors[0];c.beginPath();c.moveTo(0,-62);c.lineTo(-19,25);c.lineTo(0,38);c.lineTo(19,25);c.closePath();c.fill();
    c.fillStyle=ship.colors[2];c.beginPath();c.moveTo(-12,20);c.lineTo(0,57);c.lineTo(12,20);c.closePath();c.fill();
    c.shadowBlur=8;c.fillStyle='#dff9ff';c.beginPath();c.ellipse(0,-19,17,23,0,0,Math.PI*2);c.fill();
    const pilotImage=images[game.pilot.faceAsset];
    if(pilotImage && pilotImage.complete && pilotImage.naturalWidth){
      c.save();c.beginPath();c.ellipse(0,-20,14,19,0,0,Math.PI*2);c.clip();
      c.drawImage(pilotImage,-16,-36,32,32);c.restore();
    }
    c.restore();
  }

  function drawPickups() {
    const c=ctx;
    game.pickups.forEach(item=>{
      c.save();c.translate(item.x,item.y);c.rotate(item.spin);
      const color=item.type==='coin'?'#ffd16a':item.type==='turbo'?'#7af4ff':'#82baff';
      c.shadowColor=color;c.shadowBlur=18;c.fillStyle=color;
      if(item.type==='coin'){c.beginPath();c.arc(0,0,12,0,Math.PI*2);c.fill();c.fillStyle='#895e22';c.font='bold 13px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('$',0,1);}
      else {c.beginPath();c.moveTo(0,-15);c.lineTo(13,0);c.lineTo(0,15);c.lineTo(-13,0);c.closePath();c.fill();c.fillStyle='#102943';c.font='bold 10px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(item.type==='turbo'?'⚡':'✚',0,1);}
      c.restore();
    });
  }

  function drawProjectiles() {
    const c=ctx;
    game.bullets.forEach(bullet=>{
      c.save();c.shadowColor='#fff0a6';c.shadowBlur=18;c.fillStyle='#fff0a6';
      rounded(c,bullet.x-3,bullet.y-12,6,25,3);c.fill();c.restore();
    });
    game.missiles.forEach(missile=>{
      c.save();c.translate(missile.x,missile.y);c.rotate(-Math.PI/2);
      c.shadowColor='#ffad66';c.shadowBlur=15;c.fillStyle='#ffbd72';
      c.beginPath();c.moveTo(0,-13);c.lineTo(7,8);c.lineTo(0,5);c.lineTo(-7,8);c.closePath();c.fill();
      c.fillStyle='#fff1d2';c.beginPath();c.arc(0,-5,3,0,Math.PI*2);c.fill();c.restore();
    });
  }

  function drawParticles() {
    const c=ctx;
    game.particles.forEach(particle=>{
      c.save();c.globalAlpha=clamp(particle.life,0,1);c.fillStyle=particle.color;c.shadowColor=particle.color;c.shadowBlur=12;
      c.beginPath();c.arc(particle.x,particle.y,particle.size,0,Math.PI*2);c.fill();c.restore();
    });
  }

  function draw(timestamp) {
    const c=ctx;
    c.save();
    if(game.shake>0)c.translate((Math.random()-.5)*game.shake,(Math.random()-.5)*game.shake);
    drawBackground(timestamp);
    drawPickups();
    if(game.phase==='beacon')drawBeacon(timestamp);
    if(game.phase==='quiz'||game.phase==='penalty')drawTargets();
    drawProjectiles();
    drawPlayer(timestamp);
    drawParticles();
    if(game.paused){c.fillStyle='rgba(3,10,24,.45)';c.fillRect(0,0,W,H);}
    c.restore();
  }

  function finish(won,message) {
    if(!game?.running)return;
    game.running=false;
    cancelAnimationFrame(raf);
    const best=Math.max(game.score,Number(read(STORE.best,0))||0);
    write(STORE.best,best);
    if(won){setCoins(getCoins()+50);sound('win');}else sound('lose');
    const modeNames={vocab:'Mufradat',nahwu:'Nahwu',sharaf:'Sharaf',translation:'Tarjamah'};
    stage.innerHTML=`
      <section class="sm-result ${won?'is-win':'is-lose'}">
        <div class="sm-result-icon">${won?'🏆':'🛸'}</div>
        <span class="sm-eyebrow">${won?'MISSION COMPLETE':'MISSION ENDED'}</span>
        <h3>${won?'Galaksi berhasil diselamatkan!':'Misi belum berhasil!'}</h3>
        <p>${esc(message)}</p>
        <div class="sm-result-grid">
          <div><small>SKOR MISI</small><strong>${game.score}</strong></div>
          <div><small>JAWABAN BENAR</small><strong>${game.correct}/10</strong></div>
          <div><small>COMBO TERBAIK</small><strong>×${game.bestCombo}</strong></div>
          <div><small>KOIN DIDAPAT</small><strong>${getCoins()}</strong></div>
        </div>
        <div class="sm-result-note">Materi: ${esc(modeNames[game.mode])} · Kelas ${esc(game.level)} · Rekor terbaik ${best} poin</div>
        <div class="sm-result-actions"><button class="sm-start" id="smReplay">MAIN LAGI 🚀</button><button class="sm-back" id="smBack">KEMBALI KE HANGAR</button></div>
      </section>`;
    $('#smReplay').addEventListener('click',()=>start(game.level,game.mode,game.difficulty));
    $('#smBack').addEventListener('click',lobby);
  }

  tab.addEventListener('click',()=>{
    $$('.game-tab').forEach(button=>button.classList.toggle('active',button===tab));
    lobby();
  });

  // Initial state: the main pilot from the middle of the original photo is selected.
})();
