// [id, nama, latin, label, habitat, ciri, fakta]
const fauna = [
 ['jalak','Jalak Bali','Leucopsar rothschildi','Burung','Kawasan Taman Nasional Bali Barat','Terdapat warna hitam pada ujung sayap dan ekornya.|Memiliki kulit berwarna biru di sekitar mata.|Memiliki jambul putih di bagian kepala.|Paruh berwarna abu-abu kebiruan.|Memiliki bulu berwarna putih hampir di seluruh tubuh.','Jalak Bali suka memakan buah-buahan dan serangga. Jalak Bali memiliki kicauan yang merdu'],
 ['anjing','Anjing Kintamani','Canis lupus familiaris','Mamalia','Kawasan pegunungan Kintamani, Bali','Memiliki bulu yang tebal dan lembut.|Telinganya berbentuk tegak.|Memiliki ekor berbulu lebat.|Warna bulunya beragam, seperti putih, hitam, dan cokelat.','Anjing Kintamani suka menjaga lingkungan tempat tinggalnya'],
 ['rusa','Rusa Timor','Rusa timorensis','Mamalia','Di hutan terbuka, padang rumput, dan sabana','Memiliki bulu berwarna cokelat.|Memiliki kaki yang panjang dan kuat.|Rusa jantan memiliki tanduk bercabang.|Memiliki telinga yang cukup besar.|Memiliki tubuh yang ramping dan mampu berlari cepat.','Rusa jantan menggunakan tanduknya untuk bersaing dengan rusa jantan lainnya'],
 ['lutung','Lutung Budeng','Trachypithecus auratus','Primata','Hidup di hutan tropis, hutan pegunungan, dan pepohonan yang lebat','Memiliki bulu berwarna hitam atau cokelat gelap.|Memiliki ekor yang panjang.|Tubuhnya ramping dan lincah.|Memiliki tangan dan kaki yang kuat untuk bergelantungan.','Lutung Budeng memiliki perut yang khusus untuk membantu mencerna makanan berupa daun'],
 ['monyet','Monyet Ekor Panjang','Macaca fascicularis','Primata','Di Bali, monyet ini dapat ditemukan di Sangeh, Ubud, dan Alas Kedaton','Memiliki ekor yang panjang.|Bulunya berwarna cokelat keabu-abuan.|Wajahnya berwarna merah muda atau kecokelatan.|Memiliki kantong pipi untuk menyimpan makanan sementara.','Monyet Ekor Panjang termasuk hewan pemakan segala atau omnivora.'],
 ['jelarang','Jelarang Hitam','Ratufa bicolor','Mamalia','Hidup di hutan tropis yang memiliki banyak pepohonan tinggi','Memiliki tubuh berukuran besar dibandingkan tupai pada umumnya.|Bulunya berwarna cokelat tua hingga hitam.|Bagian dada dan perutnya berwarna lebih terang.|Memiliki ekor panjang dan lebat.','Jelarang Hitam termasuk jenis bajing raksasa']
];
const flora = [
 ['berenuk','Berenuk','Crescentia cujete','Pohon','Daerah tropis, kebun, dan pekarangan.','Memiliki daun berwarna hijau.|Batangnya berkayu dan bercabang.|Buah berbentuk bulat dengan kulit keras.','Buahnya yang sudah kering dapat dimanfaatkan sebagai wadah atau kerajinan.'],
 ['barbados','Barbados','Caesalpinia pulcherrima','Bunga','Tumbuh di daerah tropis, taman.','Memiliki bunga berwarna merah, jingga, atau kuning.|Daunnya kecil dan tersusun seperti bulu.|Batangnya berkayu dan memiliki banyak cabang.','Bunga Barbados dikenal sebagai bunga nasional negara Barbados dan sering ditanam karena warna bunganya yang mencolok.'],
 ['seroja','Seroja','Nelumbo nucifera','Tanaman air','Tumbuh di perairan tenang seperti kolam, danau, serta rawa.','Memiliki daun lebar dan berbentuk bulat.|Bunganya berwarna merah muda atau putih.|Akarnya tumbuh di dalam lumpur.','Biji seroja dapat dikonsumsi dan sering digunakan sebagai bahan makanan di beberapa negara Asia.'],
 ['katang','Katang-katang','Ipomoea pes-caprae','Tanaman pantai','Tumbuh di daerah pesisir, terutama di pantai berpasir dan wilayah yang terkena sinar matahari langsung.','Memiliki daun tebal dan berbentuk seperti tapak kaki kambing.|Bunganya berwarna ungu muda hingga merah muda.|Batangnya menjalar dan tumbuh menyebar di atas pasir.','Memiliki kemampuan bertahan di lingkungan pantai yang panas dan berangin serta membantu mengikat pasir sehingga mengurangi risiko pengikisan pantai.'],
 ['biru','Bunga Biru','Clitoria ternatea','Tanaman rambat','Tumbuh di daerah tropis, terutama di pekarangan, kebun, dan area terbuka.','Memiliki bunga berwarna biru atau ungu.|Daunnya berbentuk oval dan tersusun berpasangan.|Batangnya merambat dan dapat melilit tanaman lain.','Bunga ini sering digunakan sebagai pewarna alami makanan dan minuman karena dapat menghasilkan warna biru yang menarik.'],
 ['asistasia','Asistasia atau Ruas-Ruas','Asystasia gangetica subsp. micrantha','Bunga','Area terbuka, kebun, tepi jalan, dan tempat yang agak lembap.','Memiliki bunga kecil berwarna putih.|Bagian tengah bunga memiliki corak ungu.|Daunnya berwarna hijau dan berbentuk oval.|Batangnya tumbuh menjalar.','Buahnya berbentuk kapsul yang dapat pecah dan melontarkan biji ketika sudah matang.'],
 ['bay','Bay Biscayne','Sphagneticola trilobata','Penutup tanah','Tumbuh di daerah tropis, seperti kebun, pekarangan, tepi jalan, dan lahan terbuka.','Memiliki daun berwarna hijau dan berbentuk oval.|Bunganya berwarna kuning cerah dengan bagian tengah berwarna lebih gelap.|Batangnya tumbuh menjalar dan menyebar di permukaan tanah.','Tanaman ini sering digunakan sebagai penutup tanah karena dapat tumbuh dengan cepat dan menyebar hingga menutupi area yang luas.'],
 ['tolod','Ki Tolod','Hippobroma longiflora','Bunga','Tumbuh di tempat yang lembap, seperti tepi selokan, kebun, dan area yang kurang terawat.','Memiliki daun panjang berwarna hijau dengan tepi bergerigi.|Bunganya berwarna putih dan berbentuk seperti bintang.|Batangnya tumbuh tegak dan mengandung getah berwarna putih.','Getah tanaman ki tolod bersifat beracun sehingga tidak boleh digunakan atau dikonsumsi sembarangan.']
];
const quiz = [
 ['jalak','Burung apakah ini?',['Jalak Bali','Merpati','Kakatua'],'Jalak Bali'],
 ['seroja','Di mana tanaman Seroja tumbuh?',['Di padang pasir','Di perairan tenang','Di puncak pohon'],'Di perairan tenang'],
 ['rusa','Apa yang digunakan rusa jantan untuk bersaing?',['Ekor','Telinga','Tanduk'],'Tanduk']
];

const app = document.getElementById('app');
const all = [...fauna, ...flora];
const find = id => all.find(x => x[0] === id);
const img = (id, cls = '') => `<img class="${cls}" src="${id}.png" alt="${find(id)?.[1] ?? ''}">`;
const card = x => `<a class="card" href="#detail/${x[0]}">${img(x[0])}<span>${x[3]}</span><h3>${x[1]}</h3><em>${x[2]}</em></a>`;
const cat = (href, pic, name, sub = '') => `<a class="cat" href="#${href}"><img src="${pic}.png" alt=""><h3>${name}</h3>${sub}</a>`;

function home() {
  return `<section class="hero"><div><small>SOROTAN HARI INI</small><h1>Kenalan dengan Jalak Bali!</h1>
  <p>Burung berbulu putih dengan jambul cantik dan kicauan merdu.</p><a class="btn" href="#detail/jalak">Ayo kenalan</a></div>${img('jalak')}</section>
  <h2 class="title">Mau jelajah apa?</h2><div class="grid c3">${cat('flora','barbados','Flora','8 tumbuhan')}${cat('fauna','monyet','Fauna','6 hewan')}${cat('games','games','Games','Quiz, flashcard, tebak gambar')}</div>
  <h2 class="title">Paling populer</h2><div class="grid c4">${['anjing','seroja','lutung','biru'].map(i => card(find(i))).join('')}</div>
  <div class="two"><div class="panel"><h2>Tahukah kamu?</h2><p>Getah Ki Tolod beracun. Jangan disentuh sembarangan atau dimakan, ya!</p><a class="btn white" href="#detail/tolod">Baca selengkapnya</a></div>
  <div class="panel green"><h2>Kuis cepat</h2><p>Seberapa kenal kamu dengan hewan dan tumbuhan di Bali?</p><a class="btn" href="#quiz/0">Mulai quiz</a></div></div>`;
}

function catalog(list, title, word, cols, first) {
  app.innerHTML = `<h1>${title}</h1><p class="lead">Pilih ${word} yang ingin kamu kenali.</p>
  <div class="grid ${cols}">${list.slice(0, first).map(card).join('')}</div><div class="more"><button class="btn">Load More</button></div>`;
  app.querySelector('button').onclick = e => {
    app.querySelector('.grid').innerHTML = list.map(card).join('');
    e.target.parentElement.remove();
  };
}

function detail(x, list) {
  const isFlora = list === flora;
  const next = list[(list.indexOf(x) + 1) % list.length];
  return `<a class="btn orange" href="#${isFlora ? 'flora' : 'fauna'}">← Kembali</a>
  <div class="detail"><div>${img(x[0])}<div class="box yellow"><h3>Fakta unik</h3><p>${x[6]}</p></div></div>
  <div><h1>${x[1]}</h1><p class="latin">${x[2]}</p>
  <div class="box"><h3>${isFlora ? 'Tempat tumbuh' : 'Habitat'}</h3><p>${x[4]}</p></div>
  <div class="box"><h3>${isFlora ? 'Ciri-ciri' : 'Ciri tubuh'}</h3><ul>${x[5].split('|').map(c => `<li>${c}</li>`).join('')}</ul></div>
  <a class="btn dark" href="#detail/${next[0]}">Berikutnya: ${next[1]} →</a></div></div>`;
}

const center = html => `<div class="center">${html}</div>`;
const finish = (text, again) => center(`<h1>Hebat!</h1><p>${text}</p><p><a class="btn" href="#${again}">Main lagi</a></p><a class="btn dark" href="#games">Kembali ke menu games</a>`);

// Halaman pertanyaan, dipakai oleh quiz dan tebak gambar
function question(title, pic, text, options, answer, next, hint) {
  app.innerHTML = center(`<h1>${title}</h1>${img(pic, 'photo')}<h2>${text}</h2>
  <div class="opts">${options.map(o => `<button class="btn">${o}</button>`).join('')}</div>`);
  app.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (b.textContent === answer) { location.hash = next; return; }
    app.innerHTML = center(`<h1>Belum tepat</h1>${hint ? `<p>${hint}</p>` : ''}<button class="btn">Coba lagi</button>`);
    app.querySelector('button').onclick = render;
  });
}

function render() {
  const [page, arg] = location.hash.slice(1).split('/');
  let tab = page || 'beranda';
  if (page === 'flora') catalog(flora, 'Flora Bali', 'tumbuhan', 'c4', 4);
  else if (page === 'fauna') catalog(fauna, 'Fauna Bali', 'hewan', 'c3', 3);
  else if (page === 'detail' && find(arg)) {
    const list = flora.includes(find(arg)) ? flora : fauna;
    tab = list === flora ? 'flora' : 'fauna';
    app.innerHTML = detail(find(arg), list);
  } else if (page === 'games') {
    app.innerHTML = center(`<h1>Ayo bermain!</h1><div class="grid c3">${cat('quiz/0','quiz','Quiz')}${cat('flashcard','flashcard','Flashcard')}${cat('tebak','tebak','Tebak Gambar')}</div>`);
  } else if (page === 'quiz') {
    tab = 'games';
    const i = Number(arg) || 0;
    if (quiz[i]) {
      const [pic, text, options, answer] = quiz[i];
      question(`Quiz ${i + 1} dari ${quiz.length}`, pic, text, options, answer, `quiz/${i + 1}`, 'Tidak apa-apa. Perhatikan lagi gambarnya, ya!');
    } else app.innerHTML = finish('Kamu sudah menyelesaikan quiz.', 'quiz/0');
  } else if (page === 'flashcard') {
    tab = 'games';
    const x = fauna.find(f => f[0] === arg);
    app.innerHTML = center(x
      ? `<h1>Jawabannya...</h1><div class="answer"><h2>${x[1]}</h2><p>${x[6]}</p></div><p><a class="btn" href="#flashcard">Kartu lainnya</a></p><a class="btn dark" href="#detail/${x[0]}">Pelajari hewan ini</a>`
      : `<h1>Flashcard</h1><p>Tebak dulu namanya, lalu klik kartu untuk membaliknya.</p><div class="grid c3">${fauna.map(f => `<a class="flash" href="#flashcard/${f[0]}"><img src="${f[0]}.png" alt="Kartu hewan"></a>`).join('')}</div>`);
  } else if (page === 'tebak') {
    tab = 'games';
    if (arg === 'selesai') app.innerHTML = finish('Kamu berhasil menebak gambarnya.', 'tebak');
    else question('Tebak gambar', 'anjing', 'Anjing K _ N T _ M _ N _', ['Kintamani','Kuntumani','Kantimana'], 'Kintamani', 'tebak/selesai');
  } else { tab = 'beranda'; app.innerHTML = home(); }
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + tab));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();
