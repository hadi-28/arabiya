/* ARABIYA 3.0 — data tambahan. Letakkan setelah data.js dan sebelum app.js. */
(() => {
  'use strict';
  const data = window.ARABIYA_DATA;
  if (!data) return;

  const makeLesson = (id, icon, tag, title, desc, concept, examples, reflection) => ({
    id, icon, tone: ['green','gold','lilac'][Number(id.slice(-1)) % 3], tag, title, desc,
    duration: '20 menit',
    objectives: [`Memahami konsep ${title.toLowerCase()}.`, `Mengidentifikasi penggunaannya dalam contoh Bahasa Arab.`, `Menerapkan konsep dalam kalimat sederhana.`],
    concept,
    examples: examples.map(([ar, latin, meaning]) => ({ ar, latin, meaning })),
    activity: [`Baca dan amati contoh yang tersedia.`, `Tandai unsur bahasa yang menjadi fokus materi.`, `Buat dua contoh baru secara mandiri.`],
    reflection
  });

  const extraLessons = {
    X: [
      makeLesson('x-05','م','مُحَادَثَة','Kata Tanya Dasar','Menggunakan kata tanya untuk meminta informasi.','Kata tanya membantu kita memperoleh informasi. مَنْ digunakan untuk menanyakan orang, مَا untuk benda atau hal, أَيْنَ untuk tempat, dan مَتَى untuk waktu.',[
        ['مَنْ هٰذَا؟','man hādzā?','Siapakah ini?'],['مَا اسْمُكَ؟','mā ismuka?','Siapa namamu?'],['أَيْنَ الْمَدْرَسَةُ؟','aina al-madrasatu?','Di mana madrasah itu?']
      ],'Kata tanya apa yang tepat untuk menanyakan tempat?'),
      makeLesson('x-06','ض','نَحْو','Dhamir Munfashil','Mengenali kata ganti yang berdiri sendiri.','Dhamir munfashil adalah kata ganti yang dapat berdiri sendiri, misalnya أَنَا (saya), أَنْتَ (kamu laki-laki), هُوَ (dia laki-laki), dan هِيَ (dia perempuan).',[
        ['أَنَا طَالِبٌ','anā ṭālibun','Saya seorang siswa.'],['هِيَ مُعَلِّمَةٌ','hiya mu allimatun','Dia seorang guru perempuan.'],['نَحْنُ مُسْلِمُونَ','naḥnu muslimūna','Kami orang-orang muslim.']
      ],'Apa perbedaan أَنَا dan نَحْنُ?'),
      makeLesson('x-07','ه','نَحْو','Isim Isyarah','Menggunakan kata tunjuk dekat dan jauh.','Isim isyarah digunakan untuk menunjuk sesuatu. هٰذَا dan هٰذِهِ lazim digunakan untuk menunjuk sesuatu yang dekat, sedangkan ذٰلِكَ dan تِلْكَ untuk sesuatu yang jauh.',[
        ['هٰذَا كِتَابٌ','hādzā kitābun','Ini sebuah buku.'],['هٰذِهِ مَدْرَسَةٌ','hādzihi madrasatun','Ini sebuah madrasah.'],['ذٰلِكَ مَسْجِدٌ','dzālika masjidun','Itu sebuah masjid.']
      ],'Kapan kita menggunakan هٰذِهِ?'),
      makeLesson('x-08','م','صَرْف','Mudzakkar dan Muannats','Membedakan bentuk kata maskulin dan feminin.','Dalam Bahasa Arab, isim dapat dibedakan menjadi mudzakkar dan muannats. Salah satu tanda muannats yang sering dijumpai adalah tā marbūṭah (ة), tetapi penentuan jenis kata juga perlu memperhatikan kosakata dan konteks.',[
        ['طَالِبٌ','ṭālibun','Siswa laki-laki.'],['طَالِبَةٌ','ṭālibatun','Siswi.'],['مُعَلِّمَةٌ','mu allimatun','Guru perempuan.']
      ],'Apa perubahan bentuk antara طَالِبٌ dan طَالِبَةٌ?'),
      makeLesson('x-09','ج','صَرْف','Mufrad, Mutsanna, dan Jamak','Mengenali jumlah tunggal, dua, dan banyak.','Mufrad menunjukkan satu, mutsanna menunjukkan dua, sedangkan jamak menunjukkan tiga atau lebih. Bentuk jamak dalam Bahasa Arab memiliki beberapa pola.',[
        ['كِتَابٌ','kitābun','Sebuah buku.'],['كِتَابَانِ','kitābāni','Dua buku.'],['كُتُبٌ','kutubun','Buku-buku.']
      ],'Manakah bentuk mutsanna dari كِتَابٌ?'),
      makeLesson('x-10','م','نَحْو','Jumlah Ismiyah','Menyusun kalimat nominal sederhana.','Jumlah ismiyah adalah kalimat yang diawali isim. Pola dasar yang sering dipelajari ialah mubtada dan khabar. Mubtada menjadi pokok pembicaraan, sedangkan khabar memberikan informasi.',[
        ['الطَّالِبُ مُجْتَهِدٌ','aṭ-ṭālibu mujtahidun','Siswa itu rajin.'],['الْفَصْلُ نَظِيفٌ','al-faṣlu naẓīfun','Kelas itu bersih.'],['الْمَدْرَسَةُ كَبِيرَةٌ','al-madrasatu kabīratun','Madrasah itu besar.']
      ],'Pada الْفَصْلُ نَظِيفٌ, kata manakah yang menjadi khabar?'),
      makeLesson('x-11','ف','نَحْو','Jumlah Fi’liyah','Mengenali kalimat yang diawali kata kerja.','Jumlah fi’liyah adalah kalimat yang diawali fi’il. Dalam pola dasar, fi’il menyatakan pekerjaan dan fa’il menunjukkan pelaku pekerjaan tersebut.',[
        ['ذَهَبَ الطَّالِبُ','dzahaba aṭ-ṭālibu','Siswa itu telah pergi.'],['يَقْرَأُ أَحْمَدُ','yaqra u Aḥmadu','Ahmad sedang membaca.'],['كَتَبَتْ فَاطِمَةُ','katabat Fāṭimatu','Fatimah telah menulis.']
      ],'Apa fungsi fa’il dalam jumlah fi’liyah?'),
      makeLesson('x-12','ح','نَحْو','Huruf Jar','Menggunakan kata depan dalam frasa Arab.','Huruf jar masuk pada isim dan menyebabkan isim sesudahnya dibaca majrur. Contohnya فِي (di dalam), مِنْ (dari), إِلَى (ke), dan عَلَى (di atas).',[
        ['فِي الْفَصْلِ','fil-faṣli','Di dalam kelas.'],['إِلَى الْمَسْجِدِ','ilal-masjidi','Ke masjid.'],['مِنَ الْمَكْتَبَةِ','minal-maktabati','Dari perpustakaan.']
      ],'Mengapa الْفَصْلِ dibaca majrur setelah فِي?')
    ],
    XI: [
      makeLesson('xi-05','إ','نَحْو','Idhafah','Memahami susunan kepemilikan atau penyandaran dua isim.','Idhafah adalah susunan dua isim. Isim pertama disebut muḍāf dan isim kedua disebut muḍāf ilaih. Muḍāf ilaih berstatus majrur.',[
        ['كِتَابُ الطَّالِبِ','kitābu aṭ-ṭālibi','Buku milik siswa.'],['بَابُ الْفَصْلِ','bābul-faṣli','Pintu kelas.'],['مُدِيرُ الْمَدْرَسَةِ','mudīrul-madrasati','Kepala madrasah.']
      ],'Kata manakah yang menjadi muḍāf ilaih pada كِتَابُ الطَّالِبِ?'),
      makeLesson('xi-06','ن','نَحْو','Na’at dan Man’ut','Menggunakan kata sifat dan kata yang diterangkan.','Na’at adalah kata yang menerangkan sifat man’ut. Keduanya mengikuti kesesuaian tertentu, antara lain jenis, jumlah, dan ma’rifah-nakirah.',[
        ['الْكِتَابُ الْجَدِيدُ','al-kitābul-jadīdu','Buku yang baru.'],['الطَّالِبَةُ الْمُجْتَهِدَةُ','aṭ-ṭālibatul-mujtahidatu','Siswi yang rajin.'],['مَدْرَسَةٌ كَبِيرَةٌ','madrasatun kabīratun','Sebuah madrasah yang besar.']
      ],'Mengapa الْجَدِيدُ mengikuti bentuk الْكِتَابُ?'),
      makeLesson('xi-07','ظ','نَحْو','Zharaf Zaman dan Makan','Menyatakan keterangan waktu dan tempat.','Zharaf zaman menjelaskan kapan pekerjaan terjadi, sedangkan zharaf makan menjelaskan di mana pekerjaan terjadi.',[
        ['صَبَاحًا','ṣabāḥan','Pada pagi hari.'],['أَمَامَ الْمَدْرَسَةِ','amāmal-madrasati','Di depan madrasah.'],['بَعْدَ الدَّرْسِ','ba da ad-darsi','Setelah pelajaran.']
      ],'Manakah contoh zharaf makan?'),
      makeLesson('xi-08','ض','صَرْف','Dhamir Muttashil','Mengenali kata ganti yang melekat pada kata lain.','Dhamir muttashil tidak berdiri sendiri, tetapi melekat pada kata lain. Contohnya ـهُ pada كِتَابُهُ (bukunya) dan ـي pada كِتَابِي (bukuku).',[
        ['كِتَابِي','kitābī','Bukuku.'],['قَلَمُهُ','qalamuhu','Pulpennya (laki-laki).'],['مَدْرَسَتُنَا','madrasatunā','Madrasah kami.']
      ],'Apa makna akhiran ـنَا pada مَدْرَسَتُنَا?'),
      makeLesson('xi-09','ا','نَحْو','Isim Maushul','Menghubungkan isim dengan keterangan atau klausa penjelas.','Isim maushul menghubungkan isim dengan ṣilah al-maushul. Contoh yang umum ialah الَّذِي untuk mudzakkar tunggal dan الَّتِي untuk muannats tunggal.',[
        ['جَاءَ الطَّالِبُ الَّذِي نَجَحَ','jā a aṭ-ṭālibulladzī najaḥa','Datang siswa yang berhasil.'],['هٰذِهِ الطَّالِبَةُ الَّتِي تَقْرَأُ','hādzihi aṭ-ṭālibatul-latī taqra u','Ini siswi yang sedang membaca.'],['الَّذِينَ','alladzīna','Orang-orang yang (laki-laki).']
      ],'Isim maushul apa yang digunakan untuk muannats tunggal?'),
      makeLesson('xi-10','كَ','نَحْو','Kana wa Akhawatuha','Memahami perubahan i’rab setelah kāna dan kelompoknya.','كَانَ dan kelompoknya masuk pada jumlah ismiyah. Isim kāna tetap marfu’, sedangkan khabar kāna menjadi manshub.',[
        ['الْجَوُّ جَمِيلٌ','al-jawwu jamīlun','Cuaca itu indah.'],['كَانَ الْجَوُّ جَمِيلًا','kānal-jawwu jamīlan','Cuaca ketika itu indah.'],['أَصْبَحَ الطَّالِبُ نَشِيطًا','aṣbaḥa aṭ-ṭālibu nasyīṭan','Siswa itu menjadi bersemangat pada pagi hari.']
      ],'Bagaimana kedudukan khabar kāna pada contoh kedua?'),
      makeLesson('xi-11','إ','نَحْو','Inna wa Akhawatuha','Memahami pengaruh inna terhadap isim dan khabar.','إِنَّ dan kelompoknya masuk pada jumlah ismiyah. Isim inna menjadi manshub, sedangkan khabarnya tetap marfu’.',[
        ['الْعِلْمُ نَافِعٌ','al-ilmu nāfi un','Ilmu itu bermanfaat.'],['إِنَّ الْعِلْمَ نَافِعٌ','innal-ilma nāfi un','Sesungguhnya ilmu itu bermanfaat.'],['لَعَلَّ النَّجَاحَ قَرِيبٌ','la alla an-najāḥa qarībun','Semoga keberhasilan itu dekat.']
      ],'Apa perubahan i’rab pada isim setelah إِنَّ?'),
      makeLesson('xi-12','أ','صَرْف','Isim Tafdhil','Menyatakan perbandingan atau keunggulan.','Isim tafdhil digunakan untuk menyatakan bahwa sesuatu memiliki sifat lebih dibandingkan yang lain. Pola yang sering dijumpai adalah أَفْعَلُ.',[
        ['أَكْبَرُ','akbaru','Lebih besar / paling besar.'],['أَفْضَلُ','afḍalu','Lebih utama / paling baik.'],['الْعِلْمُ أَنْفَعُ مِنَ الْمَالِ','al-ilmu anfa u minal-māli','Ilmu lebih bermanfaat daripada harta.']
      ],'Ungkapan apa yang menunjukkan perbandingan pada contoh ketiga?')
    ],
    XII: [
      makeLesson('xii-05','أ','صَرْف','Fi’il Amr dan Nahy','Memberi perintah dan larangan secara tepat.','Fi’il amr digunakan untuk memerintah, sedangkan larangan umumnya dibentuk dengan لَا النَّاهِيَةُ yang diikuti fi’il mudhari’ majzum.',[
        ['اِقْرَأِ الْكِتَابَ','iqra il-kitāba','Bacalah buku itu!'],['اُكْتُبِ الدَّرْسَ','uktubid-darsa','Tulislah pelajaran itu!'],['لَا تَكْذِبْ','lā takdzib','Jangan berdusta!']
      ],'Manakah contoh kalimat larangan?'),
      makeLesson('xii-06','م','نَحْو','Fi’il Ma’lum dan Majhul','Membedakan kalimat aktif dan pasif.','Fi’il ma’lum menyebutkan pelaku, sedangkan fi’il majhul tidak menyebutkan pelaku secara langsung. Pada kalimat pasif, objek asal dapat berubah menjadi nā’ibul-fā’il.',[
        ['كَتَبَ الطَّالِبُ الدَّرْسَ','kataba aṭ-ṭālibud-darsa','Siswa menulis pelajaran.'],['كُتِبَ الدَّرْسُ','kutibad-darsu','Pelajaran telah ditulis.'],['فُتِحَ الْبَابُ','futiḥal-bābu','Pintu telah dibuka.']
      ],'Kalimat mana yang tidak menyebutkan pelaku secara langsung?'),
      makeLesson('xii-07','ح','نَحْو','Hal','Menyatakan keadaan pelaku atau objek ketika peristiwa terjadi.','Hal adalah isim nakirah manshub yang menjelaskan keadaan ṣāḥibul-ḥāl ketika suatu peristiwa berlangsung.',[
        ['جَاءَ الطَّالِبُ مُبْتَسِمًا','jā a aṭ-ṭālibu mubtasiman','Siswa itu datang dalam keadaan tersenyum.'],['رَجَعَ الْمُسَافِرُ مُتْعَبًا','raja al-musāfiru mut aban','Musafir itu pulang dalam keadaan lelah.'],['دَخَلَتْ فَاطِمَةُ فَرِحَةً','dakhalat Fāṭimatu fariḥatan','Fatimah masuk dengan gembira.']
      ],'Kata apakah yang menjadi hal pada contoh pertama?'),
      makeLesson('xii-08','م','نَحْو','Maf’ul Bih','Mengidentifikasi objek yang dikenai pekerjaan.','Maf’ul bih adalah isim manshub yang menjadi objek atau sasaran pekerjaan fi’il muta’addi.',[
        ['قَرَأَ الطَّالِبُ الْكِتَابَ','qara a aṭ-ṭālibul-kitāba','Siswa membaca buku.'],['فَتَحَ الْمُعَلِّمُ الْبَابَ','fataḥal-mu allimul-bāba','Guru membuka pintu.'],['حَفِظَتْ فَاطِمَةُ الدَّرْسَ','ḥafiẓat Fāṭimatud-darsa','Fatimah menghafal pelajaran.']
      ],'Tentukan maf’ul bih pada kalimat pertama.'),
      makeLesson('xii-09','ت','نَحْو','Tamyiz','Memahami isim penjelas yang menghilangkan kesamaran makna.','Tamyiz adalah isim nakirah manshub yang menjelaskan maksud kata atau susunan sebelumnya yang masih samar.',[
        ['اِشْتَرَيْتُ عِشْرِينَ كِتَابًا','isytaraitu isyrīna kitāban','Saya membeli dua puluh buku.'],['ازْدَادَ الطَّالِبُ عِلْمًا','izdāda aṭ-ṭālibu ilman','Siswa itu bertambah ilmunya.'],['هُوَ أَكْثَرُ مِنِّي خِبْرَةً','huwa aktsaru minnī khibratan','Dia lebih berpengalaman daripada saya.']
      ],'Kata apakah yang menjelaskan jumlah pada contoh pertama?'),
      makeLesson('xii-10','ش','نَحْو','Uslub Syarth','Menyusun hubungan syarat dan jawaban syarat.','Uslub syarth terdiri atas adat syarth, fi’il syarth, dan jawab syarth. Susunan ini menyatakan bahwa suatu hal terjadi dengan syarat tertentu.',[
        ['إِنْ تَجْتَهِدْ تَنْجَحْ','in tajtahid tanjaḥ','Jika kamu bersungguh-sungguh, kamu berhasil.'],['مَنْ يَزْرَعْ يَحْصُدْ','man yazra yaḥṣud','Siapa yang menanam, dia akan memanen.'],['إِذَا دَرَسْتَ فَهِمْتَ','idzā darasta fahimta','Apabila kamu belajar, kamu memahami.']
      ],'Tunjukkan adat syarth pada kalimat pertama.'),
      makeLesson('xii-11','س','نَحْو','Istitsna','Menyatakan pengecualian dalam kalimat.','Istitsna digunakan untuk mengecualikan sesuatu dari kelompok yang disebutkan sebelumnya. Salah satu adat istitsna yang terkenal adalah إِلَّا.',[
        ['حَضَرَ الطُّلَّابُ إِلَّا طَالِبًا','ḥaḍara aṭ-ṭullābu illā ṭāliban','Para siswa hadir kecuali seorang siswa.'],['قَرَأْتُ الْكُتُبَ إِلَّا كِتَابًا','qara tul-kutuba illā kitāban','Saya membaca buku-buku kecuali satu buku.'],['مَا نَجَحَ إِلَّا الْمُجْتَهِدُ','mā najaḥa illal-mujtahidu','Tidak ada yang berhasil kecuali orang yang bersungguh-sungguh.']
      ],'Apa fungsi إِلَّا pada kalimat istitsna?'),
      makeLesson('xii-12','ت','نَحْو','Tawaabi’','Mengenali kata yang mengikuti i’rab kata sebelumnya.','Tawaabi’ adalah unsur yang mengikuti kata sebelumnya dalam i’rab. Pembahasan yang umum meliputi na’at, athaf, taukid, dan badal.',[
        ['جَاءَ الطَّالِبُ الْمُجْتَهِدُ','jā a aṭ-ṭālibul-mujtahidu','Siswa yang rajin itu datang.'],['جَاءَ مُحَمَّدٌ وَعَلِيٌّ','jā a Muḥammadun wa Aliyyun','Muhammad dan Ali datang.'],['حَضَرَ الْمُدِيرُ نَفْسُهُ','ḥaḍara al-mudīru nafsuhu','Kepala sekolah itu sendiri hadir.']
      ],'Sebutkan salah satu jenis tawaabi’.' )
    ]
  };
  Object.keys(extraLessons).forEach(level => {
    const known = new Set(data.classes[level].map(item => item.id));
    data.classes[level].push(...extraLessons[level].filter(item => !known.has(item.id)));
  });

  // Delapan fokus Qawaid per jenjang (24 topik total).
  data.grammar = {
    X: [
      {arabic:'اِسْمٌ',title:'Isim',type:'الْكَلِمَةُ',desc:'Kata yang menunjukkan nama, benda, orang, tempat, atau makna.',example:'كِتَابٌ — مَدْرَسَةٌ',meaning:'Buku — madrasah'},
      {arabic:'فِعْلٌ',title:'Fi’il',type:'الْكَلِمَةُ',desc:'Kata yang menunjukkan pekerjaan atau peristiwa berkaitan dengan waktu.',example:'كَتَبَ — يَقْرَأُ',meaning:'Telah menulis — sedang membaca'},
      {arabic:'حَرْفٌ',title:'Huruf',type:'الْكَلِمَةُ',desc:'Kata tugas yang maknanya tampak ketika dirangkai dengan kata lain.',example:'فِي — مِنْ — إِلَى',meaning:'Di — dari — ke'},
      {arabic:'ضَمِيرٌ',title:'Dhamir',type:'النَّحْوُ',desc:'Kata ganti orang pertama, kedua, atau ketiga.',example:'أَنَا — أَنْتَ — هُوَ',meaning:'Saya — kamu — dia'},
      {arabic:'اِسْمُ الْإِشَارَةِ',title:'Isim Isyarah',type:'النَّحْوُ',desc:'Kata tunjuk untuk sesuatu yang dekat atau jauh.',example:'هٰذَا — هٰذِهِ — ذٰلِكَ',meaning:'Ini — ini — itu'},
      {arabic:'مُذَكَّرٌ وَمُؤَنَّثٌ',title:'Mudzakkar dan Muannats',type:'الصَّرْفُ',desc:'Membedakan bentuk kata maskulin dan feminin.',example:'طَالِبٌ — طَالِبَةٌ',meaning:'Siswa — siswi'},
      {arabic:'مُفْرَدٌ وَمُثَنَّى وَجَمْعٌ',title:'Mufrad, Mutsanna, Jamak',type:'الصَّرْفُ',desc:'Mengenali bentuk tunggal, dua, dan banyak.',example:'كِتَابٌ — كِتَابَانِ — كُتُبٌ',meaning:'Satu buku — dua buku — buku-buku'},
      {arabic:'الْجُمْلَةُ الْاِسْمِيَّةُ',title:'Jumlah Ismiyah',type:'النَّحْوُ',desc:'Kalimat yang diawali isim dan umumnya tersusun dari mubtada serta khabar.',example:'الْعِلْمُ نَافِعٌ',meaning:'Ilmu itu bermanfaat.'}
    ],
    XI: [
      {arabic:'الْجُمْلَةُ الْفِعْلِيَّةُ',title:'Jumlah Fi’liyah',type:'النَّحْوُ',desc:'Kalimat yang diawali fi’il dan memiliki pelaku (fa’il).',example:'ذَهَبَ الطَّالِبُ',meaning:'Siswa itu telah pergi.'},
      {arabic:'إِضَافَةٌ',title:'Idhafah',type:'التَّرْكِيبُ',desc:'Susunan dua isim yang menunjukkan penyandaran atau kepemilikan.',example:'كِتَابُ الطَّالِبِ',meaning:'Buku milik siswa.'},
      {arabic:'نَعْتٌ وَمَنْعُوتٌ',title:'Na’at dan Man’ut',type:'التَّرْكِيبُ',desc:'Na’at menerangkan sifat man’ut dan mengikuti kesesuaian tertentu.',example:'الْكِتَابُ الْجَدِيدُ',meaning:'Buku yang baru.'},
      {arabic:'ظَرْفُ الزَّمَانِ وَالْمَكَانِ',title:'Zharaf Zaman dan Makan',type:'النَّحْوُ',desc:'Keterangan yang menunjukkan waktu dan tempat terjadinya pekerjaan.',example:'صَبَاحًا — أَمَامَ الْمَدْرَسَةِ',meaning:'Pagi hari — di depan madrasah.'},
      {arabic:'ضَمِيرٌ مُتَّصِلٌ',title:'Dhamir Muttashil',type:'الصَّرْفُ',desc:'Kata ganti yang melekat pada kata lain.',example:'كِتَابِي — قَلَمُهُ',meaning:'Bukuku — pulpennya.'},
      {arabic:'اِسْمٌ مَوْصُولٌ',title:'Isim Maushul',type:'النَّحْوُ',desc:'Kata penghubung yang diikuti klausa penjelas.',example:'الَّذِي — الَّتِي',meaning:'Yang (mudzakkar) — yang (muannats).'},
      {arabic:'كَانَ وَأَخَوَاتُهَا',title:'Kana wa Akhawatuha',type:'النَّوَاسِخُ',desc:'Kana dan kelompoknya menjadikan khabar berstatus manshub.',example:'كَانَ الْجَوُّ جَمِيلًا',meaning:'Cuaca ketika itu indah.'},
      {arabic:'إِنَّ وَأَخَوَاتُهَا',title:'Inna wa Akhawatuha',type:'النَّوَاسِخُ',desc:'Inna dan kelompoknya menjadikan isim berstatus manshub.',example:'إِنَّ الْعِلْمَ نَافِعٌ',meaning:'Sesungguhnya ilmu itu bermanfaat.'}
    ],
    XII: [
      {arabic:'الْمَاضِي وَالْمُضَارِعُ',title:'Fi’il Madhi dan Mudhari’',type:'الصَّرْفُ',desc:'Membedakan kata kerja berdasarkan waktu terjadinya pekerjaan.',example:'كَتَبَ — يَكْتُبُ',meaning:'Telah menulis — sedang/akan menulis.'},
      {arabic:'كَانَ وَإِنَّ',title:'Kana dan Inna',type:'النَّوَاسِخُ',desc:'Memahami pengaruh dua kelompok kata terhadap jumlah ismiyah.',example:'كَانَ الْجَوُّ جَمِيلًا — إِنَّ الْعِلْمَ نَافِعٌ',meaning:'Cuaca dahulu indah — ilmu itu bermanfaat.'},
      {arabic:'الْمَفْعُولُ بِهِ',title:'Maf’ul Bih',type:'الْمَنْصُوبَاتُ',desc:'Isim manshub yang menjadi objek pekerjaan.',example:'قَرَأَ الطَّالِبُ الْكِتَابَ',meaning:'Siswa membaca buku.'},
      {arabic:'الْحَالُ',title:'Hal',type:'الْمَنْصُوبَاتُ',desc:'Isim nakirah manshub yang menjelaskan keadaan ketika peristiwa berlangsung.',example:'جَاءَ الطَّالِبُ مُبْتَسِمًا',meaning:'Siswa datang sambil tersenyum.'},
      {arabic:'التَّمْيِيزُ',title:'Tamyiz',type:'الْمَنْصُوبَاتُ',desc:'Isim yang menjelaskan maksud susunan yang masih samar.',example:'اِشْتَرَيْتُ عِشْرِينَ كِتَابًا',meaning:'Saya membeli dua puluh buku.'},
      {arabic:'أُسْلُوبُ الشَّرْطِ',title:'Uslub Syarth',type:'الْأَسَالِيبُ',desc:'Susunan yang menghubungkan syarat dengan jawab syarat.',example:'إِنْ تَجْتَهِدْ تَنْجَحْ',meaning:'Jika bersungguh-sungguh, kamu berhasil.'},
      {arabic:'الِاسْتِثْنَاءُ',title:'Istitsna',type:'الْأَسَالِيبُ',desc:'Susunan pengecualian dengan adat seperti إِلَّا.',example:'حَضَرَ الطُّلَّابُ إِلَّا طَالِبًا',meaning:'Para siswa hadir kecuali seorang siswa.'},
      {arabic:'التَّوَابِعُ',title:'Tawaabi’',type:'النَّحْوُ',desc:'Unsur yang mengikuti kata sebelumnya dalam i’rab, seperti na’at, athaf, taukid, dan badal.',example:'جَاءَ الطَّالِبُ الْمُجْتَهِدُ',meaning:'Siswa yang rajin itu datang.'}
    ]
  };

  // Tambahan kosakata tematik; total menjadi 90 kata jika digabung dengan 30 kata awal.
  const vocab = [
    ['مُسْتَشْفًى','mustasyfan','Rumah sakit','Kesehatan'],['طَبِيبٌ','ṭabībun','Dokter','Kesehatan'],['مُمَرِّضٌ','mumarr iḍun','Perawat laki-laki','Kesehatan'],['دَوَاءٌ','dawā un','Obat','Kesehatan'],['صِحَّةٌ','ṣiḥḥatun','Kesehatan','Kesehatan'],['مَرِيضٌ','marīḍun','Orang sakit','Kesehatan'],
    ['رِيَاضَةٌ','riyāḍatun','Olahraga','Olahraga'],['كُرَةٌ','kuratun','Bola','Olahraga'],['فَرِيقٌ','farīqun','Tim','Olahraga'],['مَلْعَبٌ','mal abun','Lapangan','Olahraga'],['سِبَاقٌ','sibāqun','Perlombaan','Olahraga'],['فَائِزٌ','fā izun','Pemenang','Olahraga'],
    ['بِيئَةٌ','bī atun','Lingkungan','Lingkungan'],['شَجَرَةٌ','syajaratun','Pohon','Lingkungan'],['مَاءٌ','mā un','Air','Lingkungan'],['هَوَاءٌ','hawā un','Udara','Lingkungan'],['تَلَوُّثٌ','talawwutsun','Pencemaran','Lingkungan'],['نَظَافَةٌ','naẓāfatun','Kebersihan','Lingkungan'],
    ['اِقْتِصَادٌ','iqtiṣādun','Ekonomi','Ekonomi'],['تِجَارَةٌ','tijāratun','Perdagangan','Ekonomi'],['سِعْرٌ','si run','Harga','Ekonomi'],['مَالٌ','mālun','Harta / uang','Ekonomi'],['مَتْجَرٌ','matjarun','Toko','Ekonomi'],['بَائِعٌ','bā i un','Penjual','Ekonomi'],
    ['ثَقَافَةٌ','tsaqāfatun','Budaya','Budaya'],['لُغَةٌ','lughah','Bahasa','Budaya'],['تَارِيخٌ','tārīkhun','Sejarah','Budaya'],['مَتْحَفٌ','matḥafun','Museum','Budaya'],['عَادَةٌ','ādah','Kebiasaan','Budaya'],['مُجْتَمَعٌ','mujtama un','Masyarakat','Budaya'],
    ['بَحْثٌ','baḥtsun','Penelitian','Akademik'],['مَعْلُومَةٌ','ma lūmatun','Informasi','Akademik'],['مَصْدَرٌ','maṣdarun','Sumber','Akademik'],['نَتِيجَةٌ','natīj atun','Hasil','Akademik'],['مُنَاقَشَةٌ','munāqasyatun','Diskusi','Akademik'],['مُلَخَّصٌ','mulakhkhaṣun','Ringkasan','Akademik'],
    ['هَدَفٌ','hadafun','Tujuan','Kehidupan'],['مُسْتَقْبَلٌ','mustaqbalun','Masa depan','Kehidupan'],['تَجْرِبَةٌ','tajrib atun','Pengalaman','Kehidupan'],['مَسْؤُولِيَّةٌ','mas ūliyyatun','Tanggung jawab','Kehidupan'],['نَجَاحٌ','naj āḥun','Keberhasilan','Kehidupan'],['تَحَدٍّ','taḥaddin','Tantangan','Kehidupan'],
    ['هَاتِفٌ ذَكِيٌّ','hātifun dzakiyyun','Telepon pintar','Teknologi'],['شَبَكَةٌ','syabakatun','Jaringan','Teknologi'],['بَرْنَامَجٌ','barnāmajun','Program / aplikasi','Teknologi'],['شَاشَةٌ','syāsyatun','Layar','Teknologi'],['مَوْقِعٌ','mawqi un','Situs','Teknologi'],['رَقْمِيٌّ','raq miyyun','Digital','Teknologi'],
    ['مُوَاطِنٌ','muwāṭinun','Warga negara','Masyarakat'],['قَانُونٌ','qānūnun','Undang-undang','Masyarakat'],['حَقٌّ','ḥaqqun','Hak','Masyarakat'],['وَاجِبٌ','wājibun','Kewajiban','Masyarakat'],['تَعَاوُنٌ','ta āwunun','Kerja sama','Masyarakat'],['عَدَالَةٌ','adālatun','Keadilan','Masyarakat'],
    ['سَفَرٌ','safarun','Perjalanan','Perjalanan'],['مَطَارٌ','maṭārun','Bandara','Perjalanan'],['مَحَطَّةٌ','maḥaṭṭatun','Stasiun','Perjalanan'],['تَذْكِرَةٌ','tadzkiratun','Tiket','Perjalanan'],['حَقِيبَةٌ','ḥaqībatun','Tas','Perjalanan'],['رِحْلَةٌ','riḥlatun','Perjalanan / wisata','Perjalanan']
  ].map(([arabic,translit,meaning,category]) => ({arabic,translit,meaning,category}));
  data.vocabulary.push(...vocab);

  data.readings.push(
    {level:'KELAS X',title:'فِي الْمَكْتَبَةِ',arabic:'أَذْهَبُ إِلَى الْمَكْتَبَةِ بَعْدَ الدَّرْسِ. أَقْرَأُ كِتَابًا جَدِيدًا وَأَكْتُبُ الْمُلَاحَظَاتِ فِي دَفْتَرِي. أُحِبُّ الْقِرَاءَةَ لِأَنَّهَا تُزِيدُ الْمَعْرِفَةَ.',translation:'Saya pergi ke perpustakaan setelah pelajaran. Saya membaca buku baru dan menulis catatan di buku tulis saya. Saya menyukai membaca karena kegiatan itu menambah pengetahuan.'},
    {level:'KELAS X',title:'أُسْرَتِي',arabic:'أُسْرَتِي كَبِيرَةٌ. أَبِي مُعَلِّمٌ وَأُمِّي طَبِيبَةٌ. أُسَاعِدُ أَخِي فِي الْبَيْتِ وَنَتَعَاوَنُ فِي تَنْظِيفِ الْغُرَفِ.',translation:'Keluarga saya besar. Ayah saya seorang guru dan ibu saya seorang dokter. Saya membantu saudara laki-laki saya di rumah dan kami bekerja sama membersihkan kamar.'},
    {level:'KELAS XI',title:'أَهَمِّيَّةُ الرِّيَاضَةِ',arabic:'الرِّيَاضَةُ مُهِمَّةٌ لِلصِّحَّةِ. يَلْعَبُ الطُّلَّابُ كُرَّةَ الْقَدَمِ فِي الْمَلْعَبِ بَعْدَ الدِّرَاسَةِ. تُعَلِّمُنَا الرِّيَاضَةُ النِّظَامَ وَالتَّعَاوُنَ.',translation:'Olahraga penting bagi kesehatan. Para siswa bermain sepak bola di lapangan setelah belajar. Olahraga mengajarkan kedisiplinan dan kerja sama.'},
    {level:'KELAS XI',title:'حِفْظُ الْبِيئَةِ',arabic:'الْبِيئَةُ أَمَانَةٌ لِلْجَمِيعِ. يَجِبُ أَنْ نَحْفَظَ الْمَاءَ وَنَزْرَعَ الْأَشْجَارَ وَنُقَلِّلَ النُّفَايَاتِ. الْمَدْرَسَةُ النَّظِيفَةُ تَجْعَلُ التَّعَلُّمَ أَفْضَلَ.',translation:'Lingkungan adalah amanah bagi semua orang. Kita harus menjaga air, menanam pohon, dan mengurangi sampah. Madrasah yang bersih membuat pembelajaran menjadi lebih baik.'},
    {level:'KELAS XII',title:'التِّقْنِيَةُ وَالْمُجْتَمَعُ',arabic:'أَصْبَحَتِ التِّقْنِيَةُ جُزْءًا مِنْ حَيَاتِنَا. نَسْتَخْدِمُ الْهَاتِفَ الذَّكِيَّ لِلْبَحْثِ وَالتَّوَاصُلِ. وَمَعَ ذٰلِكَ، يَجِبُ أَنْ نَتَحَقَّقَ مِنَ الْمَصَادِرِ قَبْلَ نَشْرِ الْمَعْلُومَاتِ.',translation:'Teknologi telah menjadi bagian dari kehidupan kita. Kita menggunakan telepon pintar untuk mencari informasi dan berkomunikasi. Meskipun demikian, kita harus memeriksa sumber sebelum menyebarkan informasi.'},
    {level:'KELAS XII',title:'الشَّبَابُ وَالْمُسْتَقْبَلُ',arabic:'الشَّبَابُ أَمَلُ الْأُمَّةِ. يَحْتَاجُ الْمُسْتَقْبَلُ إِلَى عِلْمٍ وَأَخْلَاقٍ وَمَسْؤُولِيَّةٍ. إِذَا اجْتَهَدَ الشَّبَابُ وَتَعَاوَنُوا، بَنَوْا مُجْتَمَعًا أَفْضَلَ.',translation:'Pemuda adalah harapan umat. Masa depan membutuhkan ilmu, akhlak, dan tanggung jawab. Jika para pemuda bersungguh-sungguh dan bekerja sama, mereka akan membangun masyarakat yang lebih baik.'}
  );

  const extraQuiz = {
    X: [
      {question:'مَا مَعْنَى أَيْنَ؟',instruction:'Pilih arti kata tanya.',options:['Siapa','Di mana','Kapan','Mengapa'],answer:1,explanation:'أَيْنَ digunakan untuk menanyakan tempat.'},
      {question:'مَا هٰذَا؟ هٰذَا ...',instruction:'Lengkapi dengan kata yang tepat.',options:['كِتَابٌ','طَالِبَةٌ','هِيَ','مِنْ'],answer:0,explanation:'هٰذَا كِتَابٌ berarti ini sebuah buku.'},
      {question:'مَا مُثَنَّى كِتَابٌ؟',instruction:'Pilih bentuk dua.',options:['كُتُبٌ','كِتَابَانِ','كَاتِبٌ','كِتَابَةٌ'],answer:1,explanation:'كِتَابَانِ adalah bentuk mutsanna.'},
      {question:'فِي جُمْلَةِ الطَّالِبُ مُجْتَهِدٌ، مَا الْخَبَرُ؟',instruction:'Pilih khabar.',options:['الطَّالِبُ','مُجْتَهِدٌ','فِي','مَا'],answer:1,explanation:'مُجْتَهِدٌ menerangkan mubtada.'},
      {question:'مَا مَعْنَى طَالِبَةٌ؟',instruction:'Pilih makna kosakata.',options:['Siswa laki-laki','Siswi','Guru laki-laki','Buku'],answer:1,explanation:'طَالِبَةٌ berarti siswi.'}
    ],
    XI: [
      {question:'مَا الْمُضَافُ إِلَيْهِ فِي كِتَابُ الطَّالِبِ؟',instruction:'Identifikasi unsur idhafah.',options:['كِتَابُ','الطَّالِبِ','فِي','هُوَ'],answer:1,explanation:'الطَّالِبِ adalah muḍāf ilaih.'},
      {question:'مَا وَظِيفَةُ الظَّرْفِ؟',instruction:'Pilih fungsi zharaf.',options:['Menjelaskan waktu atau tempat','Menunjukkan kepemilikan','Menjadi kata tanya','Menunjukkan larangan'],answer:0,explanation:'Zharaf menjelaskan waktu atau tempat.'},
      {question:'أَيُّ ضَمِيرٍ مُتَّصِلٌ؟',instruction:'Pilih dhamir yang melekat.',options:['أَنَا','هُوَ','ـهُ','نَحْنُ'],answer:2,explanation:'ـهُ melekat pada kata seperti كِتَابُهُ.'},
      {question:'مَا اسْمُ إِنَّ فِي إِنَّ الْعِلْمَ نَافِعٌ؟',instruction:'Tentukan isim inna.',options:['إِنَّ','الْعِلْمَ','نَافِعٌ','Tidak ada'],answer:1,explanation:'الْعِلْمَ adalah isim inna dan manshub.'},
      {question:'مَا مَعْنَى أَفْضَلُ؟',instruction:'Pilih makna isim tafdhil.',options:['Paling kecil','Lebih utama / paling baik','Telah menulis','Di dalam'],answer:1,explanation:'أَفْضَلُ berarti lebih utama atau paling baik.'}
    ],
    XII: [
      {question:'أَيُّ الْجُمَلِ أُسْلُوبُ نَهْيٍ؟',instruction:'Pilih kalimat larangan.',options:['اِقْرَأِ الْكِتَابَ','لَا تَكْذِبْ','كَتَبَ الطَّالِبُ','الْعِلْمُ نَافِعٌ'],answer:1,explanation:'لَا تَكْذِبْ berarti jangan berdusta.'},
      {question:'أَيْنَ الْمَفْعُولُ بِهِ فِي قَرَأَ الطَّالِبُ الْكِتَابَ؟',instruction:'Tentukan objek.',options:['قَرَأَ','الطَّالِبُ','الْكِتَابَ','Tidak ada'],answer:2,explanation:'الْكِتَابَ adalah objek atau maf’ul bih.'},
      {question:'مَا وَظِيفَةُ الْحَالِ؟',instruction:'Pilih fungsi hal.',options:['Menjelaskan keadaan','Menyatakan kepemilikan','Menunjukkan tempat saja','Menghubungkan dua isim'],answer:0,explanation:'Hal menjelaskan keadaan ṣāḥibul-ḥāl.'},
      {question:'أَيُّ أَدَاةٍ تُسْتَخْدَمُ لِلِاسْتِثْنَاءِ؟',instruction:'Pilih adat pengecualian.',options:['فِي','إِلَّا','مِنْ','هٰذَا'],answer:1,explanation:'إِلَّا merupakan salah satu adat istitsna.'},
      {question:'مَا الْمَعْنَى الْأَقْرَبُ لِإِنْ تَجْتَهِدْ تَنْجَحْ؟',instruction:'Pilih terjemahan.',options:['Jika belajar, kamu berhasil','Jangan belajar','Siswa sedang membaca','Buku itu baru'],answer:0,explanation:'Kalimat tersebut adalah uslub syarth: jika bersungguh-sungguh, kamu berhasil.'}
    ]
  };
  Object.keys(extraQuiz).forEach(level => data.quiz[level].push(...extraQuiz[level]));
})();
