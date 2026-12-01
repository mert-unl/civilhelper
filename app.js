'use strict';
// ---- Veri ----
const KEY = 'santiye-takip-v1';
const PRESET_VER = 3;
const INCE = 'Alçı, Sıva, Boya, Seramik, Kapı, Pencere';
// Kaba inşaat adımları (şantiye sırasıyla)
const KABA = `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Dolgu ve sıkıştırma, Grobeton
Temel: Temel izolasyonu, Temel demir donatısı, Temel kalıbı, Temel betonu, Kazık başlığı ve grout
Kolon ve Perde: Kolon demiri, Kolon kalıbı, Kalıp kontrolü (survey), Kolon ve perde betonu
Döşeme: Döşeme kalıbı, Döşeme demir donatısı, Döşeme betonu, Kalıp sökümü`;
const PRESETS = {
  'Villa': `${KABA}
Çatı: Çatı konstrüksiyonu, Çatı kaplaması
Salon: ${INCE}
Mutfak: ${INCE}
Yatak Odası 1: ${INCE}
Yatak Odası 2: ${INCE}
Banyo: Sıva, Boya, Seramik, Kapı, Pencere
Teras: Seramik, Korkuluk
Dış Cephe: Sıva, Boya, Yalıtım
Havuz: Havuz kazısı, Havuz demir donatısı, Havuz betonu, Su yalıtımı, Havuz kaplaması
Tesisat: Elektrik, Sıhhi Tesisat, Mekanik`,
  'Apartman': `${KABA}
Duvar Örgü: Duvar örgüsü, Lentolar
Zemin Kat: Alçı, Sıva, Boya, Seramik, Kapı
Normal Katlar: Alçı, Sıva, Boya, Seramik, Kapı, Pencere
Çatı Katı: Çatı, Yalıtım, Alçı, Boya
Merdiven ve Asansör: Merdiven, Korkuluk, Asansör
Dış Cephe: Sıva, Boya, Yalıtım
Tesisat: Elektrik, Sıhhi Tesisat, Isıtma`,
  'Triplex': `${KABA}
Alt Kat: ${INCE}
Orta Kat: ${INCE}
Üst Kat: ${INCE}
İç Merdiven: Merdiven, Korkuluk
Teras: Seramik, Korkuluk
Tesisat: Elektrik, Sıhhi Tesisat`,
  'Dubleks': `${KABA}
Alt Kat: ${INCE}
Üst Kat: ${INCE}
İç Merdiven: Merdiven, Korkuluk
Balkon: Seramik, Korkuluk
Tesisat: Elektrik, Sıhhi Tesisat`,
  'Müstakil Ev': `${KABA}
Çatı: Çatı konstrüksiyonu, Çatı kaplaması
İç Mekân: ${INCE}
Banyo ve Mutfak: Seramik, Boya, Kapı
Dış Cephe: Sıva, Boya
Bahçe: Zemin, Duvar, Peyzaj
Tesisat: Elektrik, Sıhhi Tesisat`,
  'Biyoloji Merkezi': `${KABA}
Akvaryum ve Tanklar: Tank temeli, Tank kalıbı ve demiri, Tank betonu, Su yalıtımı, Boru hatları
Mekanik Oda: Zemin ve duvar, Pompa ve ekipman, Havalandırma
Genel Mekân: ${INCE}
Tesisat: Elektrik, Sıhhi Tesisat, Mekanik`,
  'Butik': `${KABA}
Çatı: Çatı konstrüksiyonu, Çatı kaplaması
Mağaza İçi: ${INCE}
Vitrin ve Giriş: Vitrin camı, Giriş kapısı, Saçak
Dış Cephe: Sıva, Boya
Tesisat: Elektrik, Sıhhi Tesisat`,
  'Kids Club': `${KABA}
Çatı: Çatı konstrüksiyonu, Çatı kaplaması
İç Mekân: ${INCE}
Oyun Alanı: Oyun alanı zemini, Oyun ekipmanları, Gölgelik
Dış Cephe: Sıva, Boya
Tesisat: Elektrik, Sıhhi Tesisat`,
  'Havuz ve Mekanik Oda': `Havuz Zemin Hazırlık: Zemin tesviye kotları, Kazı, Grobeton, Temel izolasyonu
Havuz Yapısı: Temel demir donatısı, Temel kalıbı, Temel betonu, Duvar demiri, Duvar kalıbı, Duvar betonu, Su yalıtımı
Mekanik Oda: Temel kalıbı, Temel demir donatısı, Temel betonu, Duvar ve döşeme, Kapı ve havalandırma
Sistem: Boru ve filtre hattı, Pompa ve ekipman, Elektrik, Sızdırmazlık testi
Kaplama: Seramik veya mozaik, Derz ve kenar taşı, Dolum ve işletme testi`,
  'Arıtma Tesisi': `${KABA}
Tank ve Havuzlar: Tank duvar kalıbı, Tank demiri, Tank betonu, Su yalıtımı
Mekanik: Pompa ve ekipman, Boru hatları, Havalandırma
Elektrik ve Otomasyon: Pano, Kablolama, Otomasyon
Test ve Devreye Alma: Sızdırmazlık testi, Devreye alma`,
  'Peyzaj': `Zemin Hazırlık: Tesviye ve kotlar, Toprak dolgu, Drenaj
Sert Zemin: Yürüyüş yolları, Bordür, Taş ve kaplama
Havuz ve Su Öğeleri: Havuz zemin tesviyesi, Havuz demir ve kalıbı, Havuz betonu, Su yalıtımı, Kaplama ve dolum
Bitkilendirme: Sulama sistemi, Toprak serimi, Çim, Ağaç ve bitki
Donatı: Aydınlatma, Oturma elemanları, Gölgelik ve pergola`,
  'Depo': `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Grobeton
Temel: Temel demir donatısı, Temel kalıbı, Temel betonu
Duvar ve Çatı: Duvar örgüsü, Çatı konstrüksiyonu, Çatı kaplaması
İç ve Dış: Sıva, Boya, Kapı, Pencere
Tesisat: Elektrik, Aydınlatma`,
  'Güvenlik Kulübesi': `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Grobeton
Temel: Temel demir donatısı, Temel kalıbı, Temel betonu
Duvar ve Çatı: Duvar örgüsü, Çatı veya plak
İç ve Dış: Kaplama, Boya, Kapı, Cam
Bariyer ve Donatı: Bariyer kolu, Aydınlatma, Klima
Tesisat: Elektrik, Kamera ve haberleşme`,
  'Otopark': `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Dolgu ve sıkıştırma, Alt temel
Drenaj: Drenaj hattı, Rögar ve ızgara
Taşıyıcı Yapı: Gölgelik temeli, Gölgelik konstrüksiyonu
Zemin Kaplama: Asfalt veya parke, Bordür, Yol çizgileri
Donatı: Aydınlatma, Levha ve işaretleme`,
  'Çardak': `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Grobeton
Taşıyıcı Yapı: Temel betonu, Taşıyıcı direkler, Çatı konstrüksiyonu
Zemin: Deck veya kaplama
Donatı: Çatı kaplaması, Oturma elemanları, Aydınlatma`,
  'Trafo ve Jeneratör': `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Grobeton
Temel: Temel demir donatısı, Temel kalıbı, Temel betonu
Kablo Kanalı: Kanal kazısı, Kanal betonu, Boru ve kapak
Ekipman: Trafo yerleşimi, Jeneratör yerleşimi, Pano
Elektrik: Kablolama, Topraklama, Test ve devreye alma
Çevre: Çit, Yakıt tankı`,
  'Spor Sahası': `Zemin Hazırlık: Zemin tesviye kotları, Drenaj, Alt temel
Saha Kaplaması: Beton veya asfalt taban, Saha kaplaması, Saha çizgileri
Donatı: Pota ve kaleler, Çit ve file, Aydınlatma`,
  'Diğer Yapı': `Zemin Hazırlık: Zemin tesviye kotları, Kazı, Grobeton
Temel: Temel demir donatısı, Temel kalıbı, Temel betonu
Duvar ve Çatı: Duvar örgüsü, Çatı
İç ve Dış: Sıva, Boya, Kapı, Pencere
Tesisat: Elektrik, Sıhhi Tesisat`
};
// Yapı ekleme ekranı: kategoriler ve simgeler
const CATS = [
  ['Konut', ['Villa', 'Apartman', 'Triplex', 'Dubleks', 'Müstakil Ev']],
  ['Sosyal ve Ortak', ['Biyoloji Merkezi', 'Butik', 'Kids Club']],
  ['Bahçe ve Yardımcı', ['Havuz ve Mekanik Oda', 'Peyzaj', 'Depo', 'Güvenlik Kulübesi', 'Otopark', 'Çardak', 'Trafo ve Jeneratör', 'Spor Sahası', 'Arıtma Tesisi', 'Diğer Yapı']]
];
const TYPE_ICON = { 'Villa': '🏡', 'Apartman': '🏢', 'Triplex': '🏘️', 'Dubleks': '🏠', 'Müstakil Ev': '🛖', 'Biyoloji Merkezi': '🐠', 'Butik': '🛍️', 'Kids Club': '🎈',
  'Havuz ve Mekanik Oda': '🏊', 'Peyzaj': '🌳', 'Depo': '📦', 'Güvenlik Kulübesi': '🚧', 'Otopark': '🅿️', 'Çardak': '⛱️', 'Trafo ve Jeneratör': '⚡', 'Spor Sahası': '⚽', 'Arıtma Tesisi': '🚰', 'Diğer Yapı': '🏗️' };
// Her şablon "# Kaba İşler" ve "# İnce İşler" başlıkları altında toplanır.
// Şablon metninde "# Başlık" satırı yeni bölüm açar; kullanıcı kendi şablonunda da kullanabilir.
const KABA_GROUPS = new Set(['Zemin Hazırlık', 'Temel', 'Kolon ve Perde', 'Döşeme', 'Çatı', 'Duvar Örgü', 'Havuz', 'Akvaryum ve Tanklar',
  'Mekanik Oda', 'Havuz Zemin Hazırlık', 'Havuz Yapısı', 'Tank ve Havuzlar', 'Havuz ve Su Öğeleri',
  'Duvar ve Çatı', 'Drenaj', 'Taşıyıcı Yapı', 'Kablo Kanalı']);
function sectioned(raw) {
  const kaba = [], ince = [];
  raw.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => (KABA_GROUPS.has(l.split(':')[0].trim()) ? kaba : ince).push(l));
  return [...(kaba.length ? ['# Kaba İşler', ...kaba] : []), ...(ince.length ? ['# İnce İşler', ...ince] : [])].join('\n');
}
for (const k of Object.keys(PRESETS)) PRESETS[k] = sectioned(PRESETS[k]);
const TYPES = Object.keys(PRESETS);

let state = load();
let view = { page: 'home', villa: null, mode: 'space', tpl: TYPES[0] };

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.villas) {
      if (!s.templates) { s.templates = { ...PRESETS }; delete s.template; }
      // Hazır şablonlar güncellendi: eski sürümdeki varsayılanlar yenisiyle değiştirilir
      if (s.presetVer !== PRESET_VER) { s.templates = { ...PRESETS }; s.presetVer = PRESET_VER; }
      for (const t of TYPES) if (!s.templates[t]) s.templates[t] = PRESETS[t];
      s.villas.forEach(v => { if (!v.type || !s.templates[v.type]) v.type = 'Villa'; });
      return s;
    }
  } catch (e) {}
  return { templates: { ...PRESETS }, presetVer: PRESET_VER, villas: [] };
}
let dirtySnap = false;
function save() {
  if (dirtySnap) { dirtySnap = false; snapToday(); }
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { toast('Kayıt başarısız: depolama dolu olabilir. Yedek al!'); }
}
// Geçmiş: durum değişiklik günlüğü + günlük genel ilerleme (grafik için)
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function logChange(v, k, a, b) {
  const L = state.log = state.log || [];
  L.push({ t: Date.now(), v: v.id, k, a, b });
  if (L.length > 4000) L.splice(0, L.length - 4000);
  dirtySnap = true;
}
function snapToday() {
  const S = state.snap = state.snap || {};
  S[dayKey(Date.now())] = overall().pct;
  const ks = Object.keys(S).sort(); while (ks.length > 400) delete S[ks.shift()];
}

function parseTemplate(text) {
  let section = '';
  const out = [];
  for (const raw of text.split('\n')) {
    const l = raw.trim(); if (!l) continue;
    if (l[0] === '#') { section = l.replace(/^#+\s*/, '').trim(); continue; }
    const i = l.indexOf(':');
    const name = (i < 0 ? l : l.slice(0, i)).trim();
    const tasks = i < 0 ? [] : l.slice(i + 1).split(',').map(t => t.trim()).filter(Boolean);
    if (name) out.push({ name, tasks, section });
  }
  return out;
}
// Bölüm bazlı ilerleme (Kaba İşler / İnce İşler)
function sectionProgress(v) {
  const map = new Map();
  for (const s of spacesOf(v)) {
    const e = map.get(s.section) || { name: s.section, total: 0, done: 0, sum: 0 };
    for (const t of s.tasks) { const st = statusOf(v, s.name, t); e.total++; e.sum += STAT[st].w; if (st === 4) e.done++; }
    map.set(s.section, e);
  }
  return [...map.values()].map(e => ({ ...e, pct: e.total ? Math.round(e.sum / e.total) : 0 }));
}
const spaces = type => parseTemplate(state.templates[type] || PRESETS['Villa']);
const keyOf = (s, t) => s + '|' + t;
// Şablon + kullanıcının bu yapıya eklediği işler (v.extra = [{section, space, task}])
function spacesOf(v) {
  const base = spaces(v.type).map(s => ({ ...s, tasks: [...s.tasks], custom: new Set() }));
  for (const e of v.extra || []) {
    let g = base.find(s => s.name === e.space && s.section === e.section) || base.find(s => s.name === e.space);
    if (!g) {
      g = { name: e.space, tasks: [], section: e.section || '', custom: new Set() };
      let idx = -1; base.forEach((s, i) => { if (s.section === g.section) idx = i; });
      base.splice(idx < 0 ? base.length : idx + 1, 0, g);
    }
    if (!g.tasks.includes(e.task)) g.tasks.push(e.task);
    g.custom.add(e.task);
  }
  // Bu yapıdan kaldırılan hazır işler (v.hidden = { 'Grup|İş': 1 }): yüzdeye, hakedişe, rapora girmez
  const hid = v.hidden;
  if (hid) { for (const s of base) s.tasks = s.tasks.filter(t => !hid[keyOf(s.name, t)]); return base.filter(s => s.tasks.length); }
  return base;
}
// Kaldırılmış ama şablonda hâlâ var olan hazır işler: [{ k, space, task }]
function hiddenOf(v) {
  const hid = v.hidden || {}, out = [];
  for (const s of spaces(v.type)) for (const t of s.tasks) if (hid[keyOf(s.name, t)]) out.push({ k: keyOf(s.name, t), space: s.name, task: t });
  return out;
}

// Durumlar: 0 boş, 1 yeni başlandı, 2 devam ediyor, 3 az kaldı, 4 bitti
const STAT = [
  { name: 'Başlanmadı', short: 'Boş', w: 0 },
  { name: 'Yeni başlandı', short: 'Yeni', w: 25 },
  { name: 'Devam ediyor', short: 'Devam', w: 50 },
  { name: 'Az kaldı', short: 'Az kaldı', w: 75 },
  { name: 'Bitti', short: 'Bitti', w: 100 }
];
const statusOf = (v, s, t) => { const x = v.done[keyOf(s, t)] || 0; return x > 4 ? 4 : x; }; // eski tikler = bitti

// Sorumlu / taşeron: state.people = ['Ali', ...] (seçici listesi), v.who = { 'Grup|İş': 'Ali' }
const whoOf = (v, k) => (v.who || {})[k] || '';
function peopleAll() {
  const set = new Set(state.people || []);
  for (const v of state.villas) Object.values(v.who || {}).forEach(n => n && set.add(n));
  return [...set].sort((a, b) => a.localeCompare(b, 'tr'));
}
function setWho(v, k, name) {
  if (name) { v.who = v.who || {}; v.who[k] = name; }
  else if (v.who) { delete v.who[k]; if (!Object.keys(v.who).length) delete v.who; }
}
// Bir kişinin açık (bitmemiş) işleri: [{ v, s, t, st, k }]
function openTasksOf(name) {
  const out = [];
  for (const v of state.villas) for (const s of spacesOf(v)) for (const t of s.tasks) {
    const k = keyOf(s.name, t), st = statusOf(v, s.name, t);
    if (whoOf(v, k) === name && st < 4) out.push({ v, s: s.name, t, st, k });
  }
  return out;
}

function progress(v) {
  let total = 0, done = 0, sum = 0;
  for (const s of spacesOf(v)) for (const t of s.tasks) {
    total++; const st = statusOf(v, s.name, t); sum += STAT[st].w; if (st === 4) done++;
  }
  return { total, done, sum, pct: total ? Math.round(sum / total) : 0 };
}
function overall() {
  let total = 0, done = 0, sum = 0;
  for (const v of state.villas) { const p = progress(v); total += p.total; done += p.done; sum += p.sum; }
  return { total, done, pct: total ? Math.round(sum / total) : 0 };
}

// ---- Yardımcılar ----
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bar = p => `<div class="bar"><i class="${p >= 100 ? 'full' : ''}" style="width:${p}%"></i></div>`;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 1800);
}
// "Geri al" düğmeli bildirim
function toastAct(msg, label, fn) {
  const t = $('#toast'); t.textContent = msg + ' ';
  const b = document.createElement('button'); b.textContent = label; b.onclick = () => { t.hidden = true; clearTimeout(toast.t); fn(); };
  t.appendChild(b); t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 5000);
}
// Durum değişikliklerini geri al: changes = [[k, eskiDurum, yeniDurum]]; günlükten de o kayıt silinir (rapor bozulmasın)
function undoToast(v, changes, msg) {
  toastAct(msg, 'Geri al', () => {
    const L = state.log || [];
    for (const [k, old, cur] of changes) {
      for (let j = L.length - 1; j >= 0; j--) if (L[j].v === v.id && L[j].k === k) { if (L[j].b === cur) L.splice(j, 1); break; }
      if (old === 0) delete v.done[k]; else v.done[k] = old;
    }
    dirtySnap = true; save(); keepScroll();
  });
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Kopyalandı'); }
  catch (e) { prompt('Kopyala:', text); }
}
const getVilla = id => state.villas.find(v => v.id === id);

// ---- Fotoğraflar (IndexedDB; localStorage'a sığmaz). Yedek dosyasına dahil edilir (aşağıda) ----
let photoDB = null;
try {
  photoDB = new Promise((res, rej) => { const r = indexedDB.open('santiye-foto', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
} catch (e) {}
const idb = (mode, fn) => photoDB ? photoDB.then(db => new Promise((res, rej) => {
  const tx = db.transaction('p', mode), rq = fn(tx.objectStore('p'));
  tx.oncomplete = () => res(rq && rq.result); tx.onerror = () => rej(tx.error);
})) : Promise.reject(new Error('IndexedDB yok'));
const delPhoto = id => idb('readwrite', s => s.delete(id)).catch(() => {});
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/jpeg', 0.7);
    };
    img.onerror = () => rej(new Error('görsel')); img.src = u;
  });
}
function pickPhoto(cb) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    try { const b = await shrink(f), id = 'p' + Date.now() + Math.floor(Math.random() * 1e4); await idb('readwrite', s => s.put(b, id)); cb(id); }
    catch (e) { toast('Fotoğraf kaydedilemedi'); }
  };
  inp.click();
}
const photoUrls = [];
function hydratePhotos(root) {
  photoUrls.splice(0).forEach(u => URL.revokeObjectURL(u));
  root.querySelectorAll('img[data-pid]').forEach(im => idb('readonly', s => s.get(im.dataset.pid)).then(b => { if (b) { const u = URL.createObjectURL(b); photoUrls.push(u); im.src = u; } }).catch(() => {}));
}
function viewPhoto(id, onDelete) {
  const o = document.createElement('div'); o.className = 'viewer';
  o.innerHTML = '<img alt="Fotoğraf"><div class="vb"><button class="btn sec" id="vc">Kapat</button>' + (onDelete ? '<button class="btn" id="vd" style="background:#c0392b">Sil</button>' : '') + '</div>';
  document.body.appendChild(o);
  idb('readonly', s => s.get(id)).then(b => { if (b) o.querySelector('img').src = URL.createObjectURL(b); }).catch(() => {});
  o.querySelector('#vc').onclick = () => o.remove();
  if (onDelete) o.querySelector('#vd').onclick = () => { if (confirm('Fotoğraf silinsin mi?')) { delPhoto(id); o.remove(); onDelete(); } };
}

// ---- Yedek (dosya) ----
// Tarayıcıdan "kalıcı depolama" iste: veri kendiliğinden silinmesin
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
// Yedek dosyası: durum + (varsa) fotoğraflar `photos: { id: dataURL }` olarak içinde. Fotoğrafsız eski yedekler de yüklenir.
const blobToData = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
async function collectPhotos() {
  const ids = new Set();
  for (const v of state.villas) { Object.values(v.photos || {}).forEach(a => a.forEach(id => ids.add(id))); (v.issues || []).forEach(i => i.photo && ids.add(i.photo)); }
  const out = {};
  for (const id of ids) { try { const b = await idb('readonly', s => s.get(id)); if (b) out[id] = await blobToData(b); } catch (e) {} }
  return out;
}
async function buildBackup() {
  state.lastBackup = Date.now(); save();
  const photos = await collectPhotos(), n = Object.keys(photos).length, d = new Date(), p = x => String(x).padStart(2, '0');
  return { n, name: `santiye-yedek-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`, blob: new Blob([JSON.stringify(n ? { ...state, photos } : state)], { type: 'application/json' }) };
}
function saveBlob(b) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(b.blob); a.download = b.name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function downloadBackup() {
  toast('Yedek hazırlanıyor…');
  let b; try { b = await buildBackup(); } catch (e) { return toast('Yedek alınamadı'); }
  saveBlob(b); toast(b.n ? `Yedek indirildi (${b.n} fotoğraf dahil)` : 'Yedek indirildi');
}
// Telefonun paylaş menüsü (WhatsApp, Drive...). Desteklenmezse dosya olarak iner.
async function shareBackup() {
  toast('Yedek hazırlanıyor…');
  let b; try { b = await buildBackup(); } catch (e) { return toast('Yedek alınamadı'); }
  const f = new File([b.blob], b.name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) {
    try { await navigator.share({ files: [f], title: 'Şantiye yedeği' }); toast('Paylaşıldı'); }
    catch (e) { if (e.name !== 'AbortError') { saveBlob(b); toast('Paylaşılamadı, dosya indirildi'); } }
  } else { saveBlob(b); toast('Paylaşma desteklenmiyor, dosya indirildi'); }
}
async function restoreText(t) {
  let s; try { s = JSON.parse(t); } catch (e) { return toast('Geçersiz yedek'); }
  if (!s || !Array.isArray(s.villas) || s.villas.some(v => !v || typeof v.id !== 'string' || typeof v.name !== 'string' || typeof v.done !== 'object')) return toast('Geçersiz yedek');
  const ph = s.photos && typeof s.photos === 'object' ? Object.entries(s.photos) : []; delete s.photos;
  if (!confirm(`Yedekte ${s.villas.length} yapı${ph.length ? ' ve ' + ph.length + ' fotoğraf' : ''} var. Şu anki veri bununla DEĞİŞTİRİLECEK. Devam?`)) return;
  for (const [id, data] of ph) {
    if (!/^p\d+$/.test(id) || typeof data !== 'string' || !data.startsWith('data:image/')) continue;
    try { const b = await (await fetch(data)).blob(); await idb('readwrite', st => st.put(b, id)); } catch (e) {}
  }
  localStorage.setItem(KEY, JSON.stringify(s)); state = load(); save(); view.page = 'home'; render(); toast('Yedek yüklendi');
}
function pickBackupFile() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => restoreText(String(r.result)); r.readAsText(f); };
  inp.click();
}
const DAY = 864e5;
function backupNote() {
  if (!state.villas.length) return '';
  const age = state.lastBackup ? Math.floor((Date.now() - state.lastBackup) / DAY) : -1;
  if (age >= 0 && age < 7) return '';
  return `<div class="card warn"><b>Yedek zamanı</b><div class="mut">${age < 0 ? 'Henüz yedek alınmadı.' : age + ' gündür yedek alınmadı.'} Telefon verisi silinirse işler kaybolur.</div><button class="btn" id="bk" style="margin-top:8px;width:100%">Yedeği indir</button></div>`;
}

// ---- Ekranlar ----
let site3d = null;
// Yana kaydırma kancaları: yalnız yapı ekranı doldurur, render() her seferinde sıfırlar
const swipe = { s: null, e: null };
$('#app').addEventListener('touchstart', e => swipe.s && swipe.s(e), { passive: true });
$('#app').addEventListener('touchend', e => swipe.e && swipe.e(e), { passive: true });
const tabs = on => `<div class="seg"><button data-p="home" class="${on === 'home' ? 'on' : ''}">Liste</button><button data-p="site" class="${on === 'site' ? 'on' : ''}">Saha (3D)</button><button data-p="search" class="${on === 'search' ? 'on' : ''}">Ara</button><button data-p="money" class="${on === 'money' ? 'on' : ''}">Hakediş</button></div>`;

// Durum değiştirmenin tek yolu (geçmişe de yazar)
function setStatus(v, k, n) {
  const i = k.indexOf('|'), old = statusOf(v, k.slice(0, i), k.slice(i + 1));
  if (old === n) return false;
  if (n === 0) delete v.done[k]; else v.done[k] = n;
  logChange(v, k, old, n);
  return true;
}
function bindTabs(app) { app.querySelectorAll('.seg button[data-p]').forEach(b => b.onclick = () => { view.page = b.dataset.p; render(); }); }

function render() {
  const app = $('#app');
  swipe.s = swipe.e = null;   // yapı ekranındaki kaydırma yalnız orada çalışsın
  if (site3d) { site3d.dispose(); site3d = null; }
  $('#back').hidden = ['home', 'site', 'search', 'money'].includes(view.page);
  if (view.page === 'home') renderHome(app);
  else if (view.page === 'search') renderSearch(app);
  else if (view.page === 'money') renderMoney(app);
  else if (view.page === 'print') renderPrint(app);
  else if (view.page === 'site') renderSite(app);
  else if (view.page === 'villa') renderVilla(app);
  else if (view.page === 'template') renderTemplate(app);
  else if (view.page === 'add') renderAdd(app);
}

function renderHome(app) {
  $('#title').textContent = 'Şantiye Takip';
  const o = overall();
  let h = tabs('home') + `<div class="card"><div class="summary"><div class="big">%${o.pct}</div>
    <div style="flex:1"><b>Genel ilerleme</b><div class="mut">${state.villas.length} yapı · ${o.done}/${o.total} iş</div>${bar(o.pct)}</div></div>${trendHtml()}</div>`;
  h += backupNote();
  if (!state.villas.length) h += `<div class="card mut">Henüz yapı yok. Aşağıdan "Yapı ekle"ye dokun.</div>`;
  const gs = groupsOf(), hasGroups = gs.length > 1 || !!(gs[0] && gs[0][0]), sel = view.sel;
  view.collapsed = view.collapsed || {};
  if (state.villas.length > 1) h += `<button class="btn sec" id="selmode" style="width:100%;margin-bottom:8px">${sel ? 'Seçimi bitir' : '📁 Gruplandır (yapıları seç)'}</button>`;
  let n = 0;
  for (const [gname, list] of gs) {
    if (hasGroups) {
      const gp = Math.round(list.reduce((a, v) => a + progress(v).pct, 0) / list.length), col = view.collapsed[gname];
      h += `<div class="grphead"><button class="grptog" data-g="${esc(gname)}">${col ? '▸' : '▾'} ${esc(gname || 'Grupsuz')} · ${list.length} yapı · %${gp}</button>` +
        (gs.length > 1 && !sel ? `<span class="mv2"><button data-gmv="${esc(gname)}" data-d="-1" aria-label="Grubu yukarı">▲</button><button data-gmv="${esc(gname)}" data-d="1" aria-label="Grubu aşağı">▼</button></span>` : '') + `</div>`;
      if (col) { n += list.length; continue; }
    }
    list.forEach((v, li) => {
      n++;
      const p = progress(v), chk = sel && sel.has(v.id);
      h += `<div class="card vrow ${chk ? 'picked' : ''}"><button class="villa" data-id="${v.id}"><div class="row"><b>${n}. ${esc(v.name)}</b><span><b>%${p.pct}</b></span></div>
        <div class="mut">${esc(v.type)} · ${p.done}/${p.total} iş bitti</div>${bar(p.pct)}</button>` +
        (sel ? `<div class="pickbox ${chk ? 'on' : ''}">${chk ? '✓' : ''}</div>` :
          `<div class="mv"><button data-mv="${v.id}" data-d="-1" ${li === 0 ? 'disabled' : ''} aria-label="Yukarı">▲</button><button data-mv="${v.id}" data-d="1" ${li === list.length - 1 ? 'disabled' : ''} aria-label="Aşağı">▼</button></div>`) + `</div>`;
    });
  }
  if (state.villas.length > 1 && !sel) h += `<div class="mut" style="margin:4px 2px">Sıra Saha (3D) yerleşimini belirler. Gruplar sahada ayrı alanlar olur; ▲▼ ile yapıyı veya grubu taşı.</div>`;
  h += sel ? `<div class="actions"><button class="btn sec" id="selcancel">İptal</button><button class="btn" id="selgo" ${sel.size ? '' : 'disabled'}>Gruba ata (${sel.size})</button></div>`
    : `<div class="actions"><button class="btn sec" id="rep">Günlük rapor</button><button class="btn sec" id="pdf">PDF</button><button class="btn" id="add">Yapı ekle</button></div>`;
  app.innerHTML = h;
  bindTabs(app);
  app.querySelectorAll('.villa').forEach(b => b.onclick = () => {
    if (view.sel) { view.sel.has(b.dataset.id) ? view.sel.delete(b.dataset.id) : view.sel.add(b.dataset.id); keepScroll(); return; }
    view = { ...view, page: 'villa', villa: b.dataset.id, mode: 'space', from: 'home' }; render();
  });
  app.querySelectorAll('.grptog').forEach(b => b.onclick = () => { view.collapsed[b.dataset.g] = !view.collapsed[b.dataset.g]; keepScroll(); });
  app.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => {
    const g = gs.find(([, l]) => l.some(v => v.id === b.dataset.mv))[1], i = g.findIndex(v => v.id === b.dataset.mv), j = i + +b.dataset.d;
    if (j < 0 || j >= g.length) return;
    [g[i], g[j]] = [g[j], g[i]]; state.villas = flatOrder(gs); save(); keepScroll();
  });
  app.querySelectorAll('[data-gmv]').forEach(b => b.onclick = () => {
    const i = gs.findIndex(([nm]) => nm === b.dataset.gmv), j = i + +b.dataset.d;
    if (j < 0 || j >= gs.length) return;
    [gs[i], gs[j]] = [gs[j], gs[i]]; state.villas = flatOrder(gs); save(); keepScroll();
  });
  if ($('#selmode')) $('#selmode').onclick = () => { view.sel = view.sel ? null : new Set(); keepScroll(); };
  if ($('#selcancel')) $('#selcancel').onclick = () => { view.sel = null; keepScroll(); };
  if ($('#selgo')) $('#selgo').onclick = () => pickGroup(name => {
    state.villas.forEach(v => { if (view.sel.has(v.id)) v.group = name; });
    state.villas = flatOrder(groupsOf()); save(); view.sel = null; render(); toast('Gruba atandı');
  });
  if ($('#bk')) $('#bk').onclick = () => downloadBackup().then(() => render());
  if ($('#add')) $('#add').onclick = () => { view.page = 'add'; render(); };
  if ($('#rep')) $('#rep').onclick = () => copy(report());
  if ($('#pdf')) $('#pdf').onclick = () => { view.page = 'print'; render(); };
}
// Gruplar: listedeki ilk görünme sırasına göre. '' = grupsuz.
function groupsOf() {
  const m = new Map();
  for (const v of state.villas) { const g = v.group || ''; if (!m.has(g)) m.set(g, []); m.get(g).push(v); }
  return [...m.entries()];
}
const flatOrder = gs => gs.flatMap(([, l]) => l);
// Grup seçici: var olan gruplar + yeni grup + grupsuz
function pickGroup(cb) {
  const names = [...new Set(state.villas.map(v => v.group).filter(Boolean))];
  sheet([...names.map(n => ['📁', n, () => cb(n)]),
    ['➕', 'Yeni grup…', () => { const n = (prompt('Yeni grup adı (örn. Marina, A Blok, Konutlar):') || '').trim().slice(0, 30); if (n) cb(n); }],
    ['↩️', 'Gruptan çıkar (grupsuz)', () => cb('')]]);
}
// Alttan açılan menü
function sheet(items) {
  if ($('.sheet')) return;
  const o = document.createElement('div'); o.className = 'sheet';
  o.innerHTML = `<div class="sheetbox" role="menu">${items.map((x, i) => `<button role="menuitem" class="${x[3] || ''}" data-i="${i}"><span>${x[0]}</span>${esc(x[1])}</button>`).join('')}<button class="cancel" data-i="-1">Kapat</button></div>`;
  o.onclick = e => {
    const b = e.target.closest('button');
    if (e.target !== o && !b) return;
    o.remove();
    if (b && +b.dataset.i >= 0) items[+b.dataset.i][2]();
  };
  document.body.appendChild(o);
}

function renderSite(app) {
  $('#title').textContent = 'Saha';
  if (!state.villas.length) {
    app.innerHTML = tabs('site') + `<div class="card"><p>Sahada henüz yapı yok.</p>
      <button class="btn" id="smp">Örnek saha oluştur</button>
      <p class="mut">Örnek, test amaçlı sahte yapılar ekler. Gerçek yapıları "Liste" sekmesinden ekleyebilirsin.</p></div>`;
    bindTabs(app); $('#smp').onclick = () => { addSample(); render(); };
    return;
  }
  app.innerHTML = tabs('site') + `<div id="c3d"></div>
    <div class="legend"><span><i style="background:#9aa4b2"></i>Başlanmadı</span><span><i style="background:#5aa0e0"></i>%1-33</span><span><i style="background:#f0b429"></i>%34-66</span><span><i style="background:#f08a3c"></i>%67-99</span><span><i style="background:#4caf74"></i>Bitti</span><span>(çatı ve önündeki şerit = durum rengi)</span></div>
    <div class="card" id="sel"><span class="mut">Bir yapıya dokun. Döndürmek için sürükle, yakınlaştırmak için iki parmakla aç.</span></div>`;
  bindTabs(app);
  const items = flatOrder(groupsOf()).map(v => ({ id: v.id, name: v.name, type: v.type, group: v.group || '', pct: progress(v).pct }));
  try {
    site3d = Site3D.mount($('#c3d'), items, id => {
      const sel = $('#sel'); const v = id && getVilla(id);
      if (!v) { sel.innerHTML = '<span class="mut">Bir yapıya dokun.</span>'; return; }
      const p = progress(v);
      sel.innerHTML = `<div class="row" style="display:flex;justify-content:space-between;align-items:center"><div><b>${esc(v.name)}</b><div class="mut">${v.group ? '📁 ' + esc(v.group) + ' · ' : ''}${esc(v.type)} · %${p.pct} · ${p.done}/${p.total} iş bitti</div></div><div style="display:flex;gap:8px"><button class="btn sec" id="rnm" style="flex:none;padding:10px 14px" aria-label="Adı değiştir">✎</button><button class="btn" id="opn" style="flex:none;padding:10px 18px">Aç</button></div></div>`;
      $('#rnm').onclick = () => { view.page = 'site'; renameVilla(v); };
      $('#opn').onclick = () => { view = { ...view, page: 'villa', villa: v.id, mode: 'space', from: 'site' }; render(); };
    });
  } catch (e) { $('#c3d').innerHTML = '<div class="card mut">3D görünüm bu cihazda açılamadı (WebGL desteklenmiyor).</div>'; }
}

// ---- Metraj ve hakediş ----
const TL = n => Math.round(n).toLocaleString('tr-TR') + ' ₺';
const qtyLabel = x => `${x.q.toLocaleString('tr-TR')} ${esc(x.u)} × ${TL(x.p)} = ${TL(x.q * x.p)}`;
function moneyRows(v) {
  const rows = [];
  for (const s of spacesOf(v)) for (const t of s.tasks) {
    const k = keyOf(s.name, t), x = (v.qty || {})[k]; if (!x) continue;
    const st = statusOf(v, s.name, t), tot = x.q * x.p;
    rows.push({ v, g: s.name, t, st, pct: STAT[st].w, q: x.q, u: x.u, p: x.p, tot, earned: tot * STAT[st].w / 100 });
  }
  return rows;
}
function renderMoney(app) {
  $('#title').textContent = 'Hakediş';
  const per = state.villas.map(v => ({ v, rows: moneyRows(v) })).filter(x => x.rows.length);
  const sum = a => a.reduce((n, r) => n + r.tot, 0), earn = a => a.reduce((n, r) => n + r.earned, 0);
  const all = per.flatMap(x => x.rows), T = sum(all), E = earn(all);
  let h = tabs('money');
  if (!all.length) h += `<div class="card mut">Henüz metraj girilmedi. Bir yapıyı aç, iş satırındaki 📐 düğmesine dokun ve "120 m2 450" gibi miktar, birim, birim fiyat gir. Burada yapılan iş tutarı (hakediş) otomatik hesaplanır.</div>`;
  else {
    h += `<div class="card"><div class="summary"><div class="big">%${T ? Math.round(E / T * 100) : 0}</div><div style="flex:1"><b>${TL(E)} / ${TL(T)}</b><div class="mut">Yapılan iş / metraj toplamı · kalan ${TL(T - E)}</div>${bar(T ? Math.round(E / T * 100) : 0)}</div></div></div>`;
    h += per.map(({ v, rows }) => `<div class="card"><div class="row" style="display:flex;justify-content:space-between"><b>${esc(v.name)}</b><b>${TL(earn(rows))}</b></div><div class="mut">${rows.length} kalem · toplam ${TL(sum(rows))}</div></div>`).join('');
    h += `<div class="actions"><button class="btn sec" id="mcp">Metni kopyala</button><button class="btn" id="mcsv">Excel (CSV) indir</button></div>`;
  }
  app.innerHTML = h; bindTabs(app);
  if (all.length) {
    $('#mcp').onclick = () => copy(`Hakediş ${new Date().toLocaleDateString('tr-TR')}\nYapılan: ${TL(E)} / ${TL(T)} (kalan ${TL(T - E)})\n` + per.map(({ v, rows }) => `${v.name}: ${TL(earn(rows))} / ${TL(sum(rows))}`).join('\n'));
    $('#mcsv').onclick = () => {
      const q = s => '"' + String(s).replace(/"/g, '""') + '"';
      const lines = [['Yapı', 'Grup', 'İş', 'Durum', 'Yüzde', 'Miktar', 'Birim', 'Birim fiyat', 'Tutar', 'Yapılan'].join(';')];
      for (const r of all) lines.push([q(r.v.name), q(r.g), q(r.t), q(STAT[r.st].name), r.pct, String(r.q).replace('.', ','), q(r.u), String(r.p).replace('.', ','), Math.round(r.tot), Math.round(r.earned)].join(';'));
      downloadFile('﻿' + lines.join('\r\n'), 'text/csv;charset=utf-8', 'hakedis-' + dayKey(Date.now()) + '.csv');
    };
  }
}
function downloadFile(text, type, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
// ---- Geçmiş: grafik ve bugünkü değişiklikler ----
function trendHtml() {
  const S = state.snap || {}, ks = Object.keys(S).sort().slice(-30);
  if (ks.length < 2) return '<div class="mut" style="margin-top:8px">İlerleme grafiği, birkaç gün kullanınca burada görünür.</div>';
  const W = 300, H = 70, pts = ks.map((k, i) => [Math.round(i * W / (ks.length - 1)), Math.round(H - 4 - S[k] / 100 * (H - 8))]);
  const week = new Date(Date.now() - 7 * 864e5), wk = dayKey(week);
  const base = [...ks].reverse().find(k => k <= wk), d = base != null ? S[ks[ks.length - 1]] - S[base] : S[ks[ks.length - 1]] - S[ks[0]];
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" style="margin-top:8px" role="img" aria-label="İlerleme grafiği"><polyline fill="none" stroke="#a8683f" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(p => p.join(',')).join(' ')}"/><circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="4" fill="#a8683f"/></svg>
    <div class="mut">${ks[0].slice(5)} → ${ks[ks.length - 1].slice(5)} · ${base != null ? 'Son 7 gün' : 'Dönem'}: <b>${d >= 0 ? '+' : ''}${d} puan</b></div>`;
}
function todayChanges() {
  const day = dayKey(Date.now()), by = new Map();
  for (const e of state.log || []) {
    if (dayKey(e.t) !== day) continue;
    const m = by.get(e.v) || new Map(); m.set(e.k, e); by.set(e.v, m); // aynı iş birden çok kez değiştiyse sonuncu
  }
  const out = [];
  for (const [vid, m] of by) {
    const v = getVilla(vid); if (!v) continue;
    const items = [...m.values()].filter(e => e.a !== e.b);
    if (items.length) out.push({ v, items });
  }
  return out;
}
// ---- Ara + toplu işlem ----
function searchHits() {
  const q = (view.q || '').toLowerCase().trim(), out = [];
  if (!q && !view.qwho) return out;
  for (const v of state.villas) {
    if (view.qtype && v.type !== view.qtype) continue;
    for (const s of spacesOf(v)) for (const t of s.tasks) {
      if (!(t.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || v.name.toLowerCase().includes(q))) continue;
      const st = statusOf(v, s.name, t), k = keyOf(s.name, t);
      if (view.qopen && st === 4) continue;
      if (view.qwho && whoOf(v, k) !== view.qwho) continue;
      out.push({ v, s: s.name, t, st, k });
    }
  }
  return out;
}
function renderSearch(app) {
  $('#title').textContent = 'Ara';
  const types = [...new Set(state.villas.map(v => v.type))];
  app.innerHTML = tabs('search') + `<div class="card"><input type="text" id="q" placeholder="İş, grup veya yapı adı (örn. kalıp)" value="${esc(view.q || '')}">
    <select id="qt"><option value="">Tüm yapı tipleri</option>${types.map(t => `<option ${t === view.qtype ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
    ${peopleAll().length ? `<select id="qw"><option value="">Tüm kişiler</option>${peopleAll().map(n => `<option value="${esc(n)}" ${n === view.qwho ? 'selected' : ''}>👷 ${esc(n)}</option>`).join('')}</select>` : ''}
    <label><input type="checkbox" id="qo" ${view.qopen ? 'checked' : ''}> Sadece biten olmayanlar</label></div><div id="res"></div>`;
  bindTabs(app);
  const draw = () => {
    const hits = searchHits(), res = $('#res');
    if (!view.q && !view.qwho) { res.innerHTML = '<div class="card mut">Bir iş yaz: tüm yapılarda o işin durumu listelenir. Ya da bir kişi seç: ona atanmış tüm işler gelir. Sonuçlara tek dokunuşla toplu durum verebilirsin.</div>'; return; }
    if (!hits.length) { res.innerHTML = '<div class="card mut">Sonuç yok.</div>'; return; }
    const shown = hits.slice(0, 150);
    res.innerHTML = `<div class="card"><b>${hits.length} sonuç</b>${hits.length > 150 ? ' (ilk 150 gösteriliyor, toplu işlem hepsine uygulanır)' : ''}
      <div class="mut" style="margin:6px 0">Hepsini yap:</div><div class="chips">${STAT.map((x, i) => `<button class="chip c${i}" data-all="${i}">${x.short}</button>`).join('')}</div></div>` +
      shown.map((h, i) => `<div class="card"><div class="mut">${esc(h.v.name)} · ${esc(h.s)}${whoOf(h.v, h.k) ? ' · 👷 ' + esc(whoOf(h.v, h.k)) : ''}</div><div class="tn">${esc(h.t)}</div><div class="chips">${STAT.map((x, n) => `<button class="chip c${n} ${n === h.st ? 'on' : ''}" data-i="${i}" data-s="${n}">${x.short}</button>`).join('')}</div></div>`).join('');
    res.querySelectorAll('[data-all]').forEach(b => b.onclick = () => {
      const n = +b.dataset.all;
      if (!confirm(`${hits.length} işin hepsi "${STAT[n].name}" yapılsın mı?`)) return;
      let c = 0; for (const h of hits) if (setStatus(h.v, h.k, n)) c++;
      save(); draw(); toast(c + ' iş güncellendi');
    });
    res.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const h = shown[+b.dataset.i]; setStatus(h.v, h.k, +b.dataset.s); save(); const y = scrollY; draw(); scrollTo(0, y); });
  };
  $('#q').oninput = e => { view.q = e.target.value; draw(); };
  $('#qt').onchange = e => { view.qtype = e.target.value; draw(); };
  if ($('#qw')) $('#qw').onchange = e => { view.qwho = e.target.value; draw(); };
  $('#qo').onchange = e => { view.qopen = e.target.checked; draw(); };
  draw();
}

function addSample() {
  const plan = [['Villa', 6], ['Apartman', 2], ['Triplex', 1], ['Dubleks', 2], ['Müstakil Ev', 2], ['Biyoloji Merkezi', 1], ['Butik', 2], ['Kids Club', 1], ['Havuz ve Mekanik Oda', 2], ['Arıtma Tesisi', 1], ['Peyzaj', 1]];
  let n = 0;
  for (const [type, cnt] of plan) for (let i = 1; i <= cnt; i++) {
    const v = { id: 'v' + Date.now() + (n++), name: type + ' ' + i, type, done: {} };
    const prog = Math.random();
    for (const s of spaces(type)) for (const t of s.tasks) {
      const st = Math.min(4, Math.max(0, Math.round(prog * 4 + (Math.random() - 0.5) * 2.5)));
      if (st) v.done[keyOf(s.name, t)] = st;
    }
    state.villas.push(v);
  }
  save();
}

function renderVilla(app) {
  const v = getVilla(view.villa); if (!v) { view.page = 'home'; return render(); }
  $('#title').textContent = v.name;
  const p = progress(v);
  const secs = sectionProgress(v);
  if (view.sec && !secs.some(s => s.name === view.sec)) view.sec = '';
  const vi = state.villas.indexOf(v), pv = state.villas[vi - 1], nx = state.villas[vi + 1];
  let h = (state.villas.length > 1 ? `<div class="vnav"><button class="btn sec" id="vprev" ${pv ? '' : 'disabled'}>‹ ${pv ? esc(pv.name) : ''}</button><button class="btn sec" id="vnext" ${nx ? '' : 'disabled'}>${nx ? esc(nx.name) : ''} ›</button></div>` : '') +
    `<div class="card"><div class="summary"><div class="big">%${p.pct}</div>
    <div style="flex:1"><b>${p.done}/${p.total} iş bitti</b>${bar(p.pct)}</div></div>
    <div class="mut" style="margin:8px 0 2px">${esc(v.type)}</div>
    ${secs.filter(s => s.name).map(s => `<div class="secsum"><span>${esc(s.name)}</span><span><b>%${s.pct}</b> · ${s.done}/${s.total}</span></div>${bar(s.pct)}`).join('')}</div>
    <div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn sec" id="ren">✎ Adı değiştir</button><button class="btn sec" id="grpb">📁 ${v.group ? esc(v.group) : 'Grup seç'}</button></div>
    <div class="seg"><button data-s="" class="${!view.sec ? 'on' : ''}">Hepsi</button>${secs.filter(s => s.name).map(s => `<button data-s="${esc(s.name)}" class="${view.sec === s.name ? 'on' : ''}">${esc(s.name)}</button>`).join('')}</div>
    <div class="seg"><button data-m="space" class="${view.mode === 'space' ? 'on' : ''}">Tümü</button>
    <button data-m="todo" class="${view.mode === 'todo' ? 'on' : ''}">Eksik işler</button></div>`;
  const ppl = peopleAll();
  if (view.who && !ppl.includes(view.who)) view.who = '';
  if (ppl.length) {
    const cnt = n => spacesOf(v).reduce((a, s) => a + s.tasks.filter(t => whoOf(v, keyOf(s.name, t)) === n && statusOf(v, s.name, t) < 4).length, 0);
    h += `<div class="seg whoseg"><button data-w="" class="${!view.who ? 'on' : ''}">Herkes</button>${ppl.map(n => `<button data-w="${esc(n)}" class="${view.who === n ? 'on' : ''}">👷 ${esc(n)} · ${cnt(n)}</button>`).join('')}</div>`;
  }
  let any = false, cur = null, open = false;
  const list = spacesOf(v);
  for (const [gi, s] of list.entries()) {
    if (view.sec && s.section !== view.sec) continue;
    const items = s.tasks.filter(t => (view.mode === 'space' || statusOf(v, s.name, t) < 4) && (!view.who || whoOf(v, keyOf(s.name, t)) === view.who));
    if (!items.length) continue;
    any = true;
    if (s.section !== cur || !open) {
      if (open) h += `</div>`;
      cur = s.section; open = true;
      const sp = secs.find(x => x.name === s.section);
      h += `<div class="card sec ${/kaba/i.test(s.section) ? 'kaba' : 'ince'}">` + (s.section ? `<div class="sechead"><span>${esc(s.section)}</span><span>${sp ? '%' + sp.pct + ' ' : ''}<button class="addb" data-newgrp="${gi}">+ Başlık</button></span></div>` : '');
    }
    const d = s.tasks.filter(t => statusOf(v, s.name, t) === 4).length;
    h += `<div class="space"><h3><span>${esc(s.name)}</span><span class="mut">${d}/${s.tasks.length} bitti <button class="addb" data-alldone="${gi}" aria-label="Hepsini bitti yap">✓ Hepsi</button> <button class="addb" data-addtask="${gi}" aria-label="İş ekle">+ İş</button></span></h3>`;
    for (const t of items) {
      const k = keyOf(s.name, t), st = statusOf(v, s.name, t);
      const note = (v.notes || {})[k], ph = (v.photos || {})[k] || [];
      h += `<div class="task"><div class="tn"><span>${esc(t)}</span>
        <button class="delb ico2 lbl" data-note="${esc(k)}" aria-label="Not">📝 Not</button><button class="delb ico2 big" data-photo="${esc(k)}" aria-label="Fotoğraf">📷</button><button class="delb ico2 lbl" data-qty="${esc(k)}" aria-label="Metraj">📐 Metraj</button><button class="delb ico2 big${whoOf(v, k) ? ' whob' : ''}" data-who="${esc(k)}" data-gi="${gi}" aria-label="Sorumlu">${whoOf(v, k) ? '👷 ' + esc(whoOf(v, k)) : '👷'}</button><button class="silb" data-deltask="${gi}" data-t="${esc(t)}">Sil</button></div>` +
        ((v.qty || {})[k] ? `<div class="mut">${qtyLabel(v.qty[k])}</div>` : '') +
        (note ? `<div class="note">${esc(note)}</div>` : '') +
        (ph.length ? `<div class="thumbs">${ph.map(id => `<img data-pid="${id}" data-k="${esc(k)}" alt="Fotoğraf">`).join('')}</div>` : '') + `<div class="chips">` +
        STAT.map((x, i) => `<button class="chip c${i} ${i === st ? 'on' : ''}" data-k="${esc(k)}" data-s="${i}">${x.short}</button>`).join('') +
        `</div></div>`;
    }
    h += `</div>`;
  }
  if (open) h += `</div>`;
  if (!any) h += `<div class="card mut">${view.who ? esc(view.who) + ' için bu yapıda ' + (view.mode === 'todo' ? 'eksik ' : '') + 'iş yok.' : 'Eksik iş kalmadı 🎉'}</div>`;
  const iss = v.issues || [], openIss = iss.filter(i => !i.done).length;
  h += `<div class="card sec" style="border-left-color:#c0392b"><div class="sechead"><span>Sorunlar (${openIss} açık)</span><button class="addb" id="addiss">+ Sorun</button></div>` +
    (iss.length ? iss.map(i => `<div class="issue ${i.done ? 'dn' : ''}"><button class="ischk ${i.done ? 'on' : ''}" data-iss="${i.id}" aria-label="Çözüldü">✓</button><div style="flex:1"><div>${esc(i.text)}</div>${i.photo ? `<div class="thumbs"><img data-pid="${i.photo}" data-iss="${i.id}" alt="Fotoğraf"></div>` : ''}<div class="mut">${new Date(i.t).toLocaleDateString('tr-TR')}</div></div><button class="silb" data-issdel="${i.id}">Sil</button></div>`).join('') : '<div class="mut">Kusur, eksik veya sorun kaydı yok.</div>') + `</div>`;
  const hid = hiddenOf(v);
  if (hid.length) h += `<div class="card sec" style="border-left-color:#9aa4b2"><div class="sechead"><span>Kaldırılan işler (${hid.length})</span><button class="addb" data-unhide="*">Hepsini geri getir</button></div>` +
    hid.map(x => `<div class="issue"><div style="flex:1"><div>${esc(x.task)}</div><div class="mut">${esc(x.space)}</div></div><button class="addb" data-unhide="${esc(x.k)}">Geri getir</button></div>`).join('') + `</div>`;
  app.innerHTML = h;
  $('#ren').onclick = () => renameVilla(v);
  $('#grpb').onclick = () => pickGroup(name => { v.group = name; state.villas = flatOrder(groupsOf()); save(); render(); toast(name ? 'Grup: ' + name : 'Gruptan çıkarıldı'); });
  hydratePhotos(app);
  app.querySelectorAll('[data-qty]').forEach(b => b.onclick = () => {
    const k = b.dataset.qty, cur = (v.qty || {})[k];
    const r = prompt('Metraj: miktar, birim, birim fiyat (₺)\nÖrn: 120 m2 450\n(boş bırakırsan silinir)', cur ? `${cur.q} ${cur.u} ${cur.p}` : '');
    if (r === null) return;
    v.qty = v.qty || {};
    if (!r.trim()) delete v.qty[k];
    else {
      const m = r.trim().replace(/,/g, '.').split(/\s+/), q = parseFloat(m[0]), p = parseFloat(m[2]);
      if (!(q >= 0) || m.length < 3 || !(p >= 0)) return toast('Biçim: 120 m2 450');
      v.qty[k] = { q, u: m[1].slice(0, 10), p };
    }
    save(); keepScroll();
  });
  app.querySelectorAll('[data-note]').forEach(b => b.onclick = () => {
    const k = b.dataset.note, n = prompt('Not (boş bırakırsan silinir):', (v.notes || {})[k] || '');
    if (n === null) return;
    v.notes = v.notes || {}; if (n.trim()) v.notes[k] = n.trim().slice(0, 300); else delete v.notes[k];
    save(); keepScroll();
  });
  app.querySelectorAll('[data-photo]').forEach(b => b.onclick = () => pickPhoto(id => { const k = b.dataset.photo; v.photos = v.photos || {}; (v.photos[k] = v.photos[k] || []).push(id); save(); keepScroll(); toast('Fotoğraf eklendi'); }));
  app.querySelectorAll('img[data-k]').forEach(im => im.onclick = () => viewPhoto(im.dataset.pid, () => {
    const k = im.dataset.k; v.photos[k] = v.photos[k].filter(x => x !== im.dataset.pid); if (!v.photos[k].length) delete v.photos[k];
    save(); keepScroll();
  }));
  $('#addiss').onclick = () => {
    const text = (prompt('Sorun / kusur / eksik (örn. "2. kat banyo fayans kırık"):') || '').trim();
    if (!text) return;
    const add = photo => { (v.issues = v.issues || []).unshift({ id: 'i' + Date.now(), text: text.slice(0, 200), photo: photo || null, done: false, t: Date.now() }); save(); keepScroll(); };
    if (confirm('Fotoğraf eklensin mi?')) pickPhoto(add); else add();
  };
  app.querySelectorAll('[data-iss]').forEach(b => { if (b.tagName === 'BUTTON') b.onclick = () => { const i = v.issues.find(x => x.id === b.dataset.iss); i.done = !i.done; save(); keepScroll(); }; });
  app.querySelectorAll('[data-issdel]').forEach(b => b.onclick = () => {
    if (!confirm('Bu kayıt silinsin mi?')) return;
    const i = v.issues.find(x => x.id === b.dataset.issdel); if (i && i.photo) delPhoto(i.photo);
    v.issues = v.issues.filter(x => x.id !== b.dataset.issdel); save(); keepScroll();
  });
  app.querySelectorAll('img[data-iss]').forEach(im => im.onclick = () => viewPhoto(im.dataset.pid));
  app.querySelectorAll('[data-addtask]').forEach(b => b.onclick = () => {
    const g = list[+b.dataset.addtask];
    const t = (prompt(`"${g.name}" başlığına yeni iş:`) || '').trim().replace(/[,:]/g, ' ');
    if (!t) return;
    if (g.tasks.includes(t)) return toast('Bu iş zaten var');
    addExtra(v, { section: g.section, space: g.name, task: t.slice(0, 60) }); save(); keepScroll(); toast('İş eklendi');
  });
  app.querySelectorAll('[data-newgrp]').forEach(b => b.onclick = () => {
    const sec = list[+b.dataset.newgrp].section;
    const n = (prompt(`"${sec}" bölümüne yeni başlık (örn. Havuz, Garaj, Teras):`) || '').trim().replace(/[,:]/g, ' ');
    if (!n) return;
    const t = (prompt(`"${n}" başlığının ilk işi:`) || '').trim().replace(/[,:]/g, ' ');
    if (!t) return;
    addExtra(v, { section: sec, space: n.slice(0, 40), task: t.slice(0, 60) }); save(); keepScroll(); toast('Başlık eklendi');
  });
  app.querySelectorAll('[data-deltask]').forEach(b => b.onclick = () => {
    const g = list[+b.dataset.deltask], t = b.dataset.t;
    if (g.custom.has(t)) {
      if (!confirm(`"${t}" işi silinsin mi? (bu yapıdaki durumu da silinir)`)) return;
      v.extra = (v.extra || []).filter(e => !(e.space === g.name && e.task === t));
      delete v.done[keyOf(g.name, t)]; save(); keepScroll(); return;
    }
    // Hazır iş: silinmez, bu yapıdan gizlenir (yüzdeden çıkar), sayfa altından geri getirilebilir
    if (!confirm(`"${t}" bu yapıdan kaldırılsın mı?\nYüzdeye ve hakedişe girmez. Sayfanın altından geri getirebilirsin.`)) return;
    const k = keyOf(g.name, t), hide = x => { x.hidden = x.hidden || {}; x.hidden[k] = 1; };
    hide(v);
    const others = state.villas.filter(x => x !== v && x.type === v.type && !(x.hidden || {})[k]);
    if (others.length && confirm(`Aynı tipteki (${v.type}) diğer ${others.length} yapıdan da kaldırılsın mı?`)) others.forEach(hide);
    save(); keepScroll(); toast('İş kaldırıldı');
  });
  app.querySelectorAll('[data-unhide]').forEach(b => b.onclick = () => {
    const k = b.dataset.unhide;
    if (k === '*') v.hidden = {}; else delete v.hidden[k];
    if (!Object.keys(v.hidden).length) delete v.hidden;
    save(); keepScroll(); toast('Geri getirildi');
  });
  app.querySelectorAll('.seg button[data-s]').forEach(b => b.onclick = () => { view.sec = b.dataset.s; keepScroll(); });
  app.querySelectorAll('.seg button[data-m]').forEach(b => b.onclick = () => { view.mode = b.dataset.m; keepScroll(); });
  app.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    const k = c.dataset.k, n = +c.dataset.s, i = k.indexOf('|'), old = statusOf(v, k.slice(0, i), k.slice(i + 1));
    const ch = setStatus(v, k, n);
    save(); keepScroll();
    if (ch) undoToast(v, [[k, old, n]], STAT[n].name);
  });
  // Sorumlu / taşeron ata (seçici alttan açılır; başlıktaki atanmamış diğer işlere de atamayı sorar)
  app.querySelectorAll('.whoseg button[data-w]').forEach(b => b.onclick = () => { view.who = b.dataset.w; keepScroll(); });
  app.querySelectorAll('[data-who]').forEach(b => b.onclick = () => {
    const k = b.dataset.who, g = list[+b.dataset.gi], cur = whoOf(v, k);
    const assign = name => {
      setWho(v, k, name);
      const rest = name ? g.tasks.filter(t => keyOf(g.name, t) !== k && !whoOf(v, keyOf(g.name, t))) : [];
      if (rest.length && confirm(`"${g.name}" başlığındaki atanmamış diğer ${rest.length} işe de ${name} atansın mı?`)) rest.forEach(t => setWho(v, keyOf(g.name, t), name));
      save(); keepScroll();
    };
    const addNew = () => {
      const n = (prompt('Kişi / taşeron adı (örn. Ahmet Usta, Elektrikçi Ali):') || '').trim().replace(/\|/g, ' ').slice(0, 30);
      if (!n) return;
      state.people = state.people || []; if (!state.people.includes(n)) state.people.push(n);
      assign(n);
    };
    sheet([...peopleAll().map(n => [n === cur ? '✓' : '👷', n, () => assign(n)]), ['＋', 'Yeni kişi ekle', addNew], ...(cur ? [['↩️', 'Atamayı kaldır', () => assign('')]] : [])]);
  });
  // Bir başlıktaki tüm işleri tek dokunuşla Bitti yap (Geri al ile döner)
  app.querySelectorAll('[data-alldone]').forEach(b => b.onclick = () => {
    const g = list[+b.dataset.alldone], ch = [];
    for (const t of g.tasks) { const old = statusOf(v, g.name, t); if (old !== 4) { const k = keyOf(g.name, t); setStatus(v, k, 4); ch.push([k, old, 4]); } }
    if (!ch.length) return toast('Hepsi zaten bitti');
    save(); keepScroll(); undoToast(v, ch, `${g.name}: ${ch.length} iş bitti`);
  });
  // Yapıdan yapıya geçiş: düğmeler + yana kaydırma
  const goV = x => { view.villa = x.id; scrollTo(0, 0); render(); };
  if ($('#vprev')) $('#vprev').onclick = () => pv && goV(pv);
  if ($('#vnext')) $('#vnext').onclick = () => nx && goV(nx);
  let sx = 0, sy = 0, ok = false;
  swipe.s = e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; ok = e.touches.length === 1 && !e.target.closest('.seg,input,textarea'); };
  swipe.e = e => {
    if (!ok) return; ok = false;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 2) { const x = dx < 0 ? nx : pv; if (x) goV(x); }
  };
}
// Eklenen işi bu yapıya yaz; aynı tipte başka yapı varsa onlara da eklemeyi sor
function addExtra(v, e) {
  const put = x => { x.extra = x.extra || []; if (!x.extra.some(y => y.space === e.space && y.task === e.task)) x.extra.push({ ...e }); };
  put(v);
  const others = state.villas.filter(x => x !== v && x.type === v.type);
  if (others.length && confirm(`Aynı tipteki (${v.type}) diğer ${others.length} yapıya da eklensin mi?`)) others.forEach(put);
}
function renameVilla(v) {
  const n = prompt('Yeni ad (örn. "Marina Biyoloji Merkezi", "B1 29 Butik"):', v.name);
  if (n && n.trim()) { v.name = n.trim().slice(0, 40); save(); render(); toast('Ad güncellendi'); }
}
function keepScroll() { const y = scrollY; render(); scrollTo(0, y); }

function renderAdd(app) {
  $('#title').textContent = 'Yapı ekle';
  let type = TYPES.includes(view.addType) ? view.addType : TYPES[0];
  const nextNo = t => state.villas.filter(v => v.type === t).length + 1;
  app.innerHTML = CATS.map(([cat, list]) => `<div class="catname">${esc(cat)}</div><div class="tiles">` +
    list.filter(t => TYPES.includes(t)).map(t => `<button class="tile" data-t="${esc(t)}"><span class="ico">${TYPE_ICON[t] || '🏗️'}</span><span>${esc(t)}</span></button>`).join('') + `</div>`).join('') +
    `<div class="card" style="margin-top:12px"><label>Ad ön eki</label><input type="text" id="pre">
    <label>Grup (isteğe bağlı)</label><input type="text" id="grp" list="grps" placeholder="örn. Marina, A Blok" maxlength="30"><datalist id="grps">${[...new Set(state.villas.map(v => v.group).filter(Boolean))].map(g => `<option value="${esc(g)}">`).join('')}</datalist>
    <label>Başlangıç no</label><input type="number" id="from">
    <label>Kaç adet?</label><input type="number" id="n" value="1" min="1" max="200">
    <div class="mut">Örn. "Depo ", 1, 3 adet → Depo 1, Depo 2, Depo 3. Eklendikten sonra ✎ ile istediğin adı verebilirsin.</div></div>
    <div class="actions"><button class="btn" id="ok">Ekle</button></div>`;
  const pick = t => {
    type = t; view.addType = t;
    app.querySelectorAll('.tile').forEach(b => b.classList.toggle('on', b.dataset.t === t));
    $('#pre').value = t + ' '; $('#from').value = nextNo(t);
  };
  app.querySelectorAll('.tile').forEach(b => b.onclick = () => pick(b.dataset.t));
  pick(type);
  $('#ok').onclick = () => {
    const pre = $('#pre').value, from = +$('#from').value || 1, n = Math.min(200, +$('#n').value || 1);
    const group = $('#grp').value.trim().slice(0, 30);
    for (let i = 0; i < n; i++) state.villas.push({ id: 'v' + Date.now() + i, name: pre + (from + i), type, group, done: {} });
    state.villas = flatOrder(groupsOf()); save(); view.page = 'home'; render(); toast(n + ' yapı eklendi');
  };
}

function renderTemplate(app) {
  $('#title').textContent = 'İş şablonu';
  app.innerHTML = `<div class="card"><label>Yapı tipi</label>
    <select id="ttype">${TYPES.map(t => `<option ${t === view.tpl ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
    <div class="mut"><b># Başlık</b> satırı yeni bölüm açar (Kaba İşler, İnce İşler). Her satır bir mekân: <b>Mekân: iş, iş, iş</b>. Değişiklik o tipteki tüm yapılara uygulanır, atılan tikler korunur.</div>
    <textarea id="tpl">${esc(state.templates[view.tpl])}</textarea></div>
    <div class="actions"><button class="btn sec" id="rst">Varsayılan</button><button class="btn" id="sv">Kaydet</button></div>`;
  $('#ttype').onchange = () => { view.tpl = $('#ttype').value; render(); };
  $('#rst').onclick = () => { $('#tpl').value = PRESETS[view.tpl]; };
  $('#sv').onclick = () => { state.templates[view.tpl] = $('#tpl').value; save(); view.page = 'home'; render(); toast('Kaydedildi'); };
}

// ---- Yazdırılabilir rapor (PDF olarak kaydedilir) ----
function renderPrint(app) {
  $('#title').textContent = 'Rapor';
  const o = overall(), d = new Date().toLocaleDateString('tr-TR'), tc = todayChanges();
  const all = state.villas.flatMap(moneyRows), T = all.reduce((n, r) => n + r.tot, 0), E = all.reduce((n, r) => n + r.earned, 0);
  const rn = localStorage.getItem('santiye-rapor-ad') || '';
  let h = `<div class="optbox noprint"><label>İsim (isteğe bağlı, sağ alta yazılır)</label><input type="text" id="rname" value="${esc(rn)}" placeholder="Ad Soyad"><label>Not (isteğe bağlı)</label><textarea id="rnote" placeholder="Rapora eklenecek not">${esc(view.rnote || '')}</textarea></div><div class="actions noprint"><button class="btn" id="pr">Yazdır / PDF kaydet</button></div><div class="paper"><h2>Şantiye İlerleme Raporu</h2><div class="mut">${d}</div>
    <div id="pnote" class="pnote" ${view.rnote ? '' : 'hidden'}>${esc(view.rnote || '')}</div>
    <p><b>Genel ilerleme: %${o.pct}</b> (${o.done}/${o.total} iş bitti, ${state.villas.length} yapı)</p>${bar(o.pct)}`;
  if (T) h += `<p><b>Hakediş:</b> ${TL(E)} / ${TL(T)} (kalan ${TL(T - E)})</p>`;
  if (tc.length) h += `<h3>Bugün yapılanlar</h3><ul>` + tc.map(({ v, items }) => `<li><b>${esc(v.name)}</b>: ${items.map(e => esc(e.k.slice(e.k.indexOf('|') + 1)) + ' → ' + STAT[e.b].name.toLowerCase()).join(', ')}</li>`).join('') + `</ul>`;
  h += `<h3>Yapılar</h3><table><tr><th>Yapı</th><th>Tip</th><th>%</th><th>Bölümler</th><th>Açık sorun</th></tr>` + state.villas.map(v => {
    const p = progress(v), sp = sectionProgress(v).filter(s => s.name).map(s => `${esc(s.name)} %${s.pct}`).join(', ');
    return `<tr><td>${esc(v.name)}</td><td>${esc(v.type)}</td><td><b>${p.pct}</b></td><td>${sp}</td><td>${(v.issues || []).filter(i => !i.done).length}</td></tr>`;
  }).join('') + `</table>`;
  const iss = state.villas.flatMap(v => (v.issues || []).filter(i => !i.done).map(i => `<li><b>${esc(v.name)}</b>: ${esc(i.text)}</li>`));
  if (iss.length) h += `<h3>Açık sorunlar</h3><ul>${iss.join('')}</ul>`;
  h += `<div id="psign" class="psign" ${rn ? '' : 'hidden'}>${esc(rn)}</div></div>`;
  app.innerHTML = h;
  $('#rname').oninput = e => { const s = e.target.value.trim(); localStorage.setItem('santiye-rapor-ad', s); $('#psign').textContent = s; $('#psign').hidden = !s; };
  $('#rnote').oninput = e => { view.rnote = e.target.value; $('#pnote').textContent = e.target.value; $('#pnote').hidden = !e.target.value.trim(); };
  $('#pr').onclick = () => window.print();
}

// ---- Rapor ----
function report() {
  const d = new Date().toLocaleDateString('tr-TR');
  const o = overall();
  let r = `Günlük ilerleme ${d}\nGenel: %${o.pct} (${o.done}/${o.total} iş)\n\n`;
  const tc = todayChanges();
  if (tc.length) {
    r += 'BUGÜN YAPILANLAR\n';
    for (const { v, items } of tc) {
      const nm = e => { const i = e.k.indexOf('|'); return e.k.slice(i + 1); };
      r += `${v.name}: ` + items.map(e => `${nm(e)} → ${STAT[e.b].name.toLowerCase()}`).join(', ') + '\n';
    }
    r += '\n';
  }
  const wl = peopleAll().map(n => [n, openTasksOf(n)]).filter(x => x[1].length);
  if (wl.length) {
    r += 'KİŞİ BAZLI KALAN İŞLER\n';
    for (const [n, ts] of wl) {
      const per = new Map(); ts.forEach(x => per.set(x.v.name, (per.get(x.v.name) || 0) + 1));
      r += `${n}: ${ts.length} iş (` + [...per].map(([vn, c]) => `${vn} ${c}`).join(', ') + ')\n';
    }
    r += '\n';
  }
  r += 'GENEL DURUM\n';
  const gl = groupsOf(), showG = gl.length > 1 || !!(gl[0] && gl[0][0]);
  for (const [gname, glist] of gl) {
    if (showG) r += `\n== ${(gname || 'Grupsuz').toUpperCase()} (%${Math.round(glist.reduce((a, x) => a + progress(x).pct, 0) / glist.length)}) ==\n`;
    for (const v of glist) {
    const p = progress(v);
    const cnt = [0, 0, 0, 0, 0], open = {};
    for (const s of spacesOf(v)) for (const t of s.tasks) {
      const st = statusOf(v, s.name, t); cnt[st]++;
      if (st > 0 && st < 4) (open[t] = open[t] || new Set()).add(STAT[st].name.toLowerCase());
    }
    const sp = sectionProgress(v).filter(s => s.name).map(s => `${s.name} %${s.pct}`).join(', ');
    r += `${v.name}: %${p.pct}${sp ? ' [' + sp + ']' : ''} (${cnt[4]} bitti, ${cnt[1] + cnt[2] + cnt[3]} devam, ${cnt[0]} başlanmadı)`;
    const m = Object.keys(open);
    if (m.length) r += `\n   Sürenler: ` + m.map(t => `${t} (${[...open[t]].join('/')})`).join(', ');
    const oi = (v.issues || []).filter(i => !i.done);
    if (oi.length) r += `\n   Açık sorun (${oi.length}): ` + oi.map(i => i.text).join('; ');
    r += '\n';
    }
  }
  return r.trim();
}

// ---- Menü ve geri ----
$('#back').onclick = () => { view.page = view.page === 'villa' && view.from === 'site' ? 'site' : 'home'; render(); };
function deleteVilla(v) {
  if (!confirm(`"${v.name}" silinsin mi? Bu yapının tüm durumları, notları ve fotoğrafları da silinir.`)) return;
  Object.values(v.photos || {}).flat().forEach(delPhoto); (v.issues || []).forEach(i => i.photo && delPhoto(i.photo));
  state.villas = state.villas.filter(x => x !== v); save(); view.page = 'home'; render(); toast('Yapı silindi');
}
function resetAll() {
  if ((prompt('TÜM veriler silinecek. Onaylamak için SIFIRLA yaz:') || '').trim().toUpperCase() !== 'SIFIRLA') return toast('Vazgeçildi');
  state = { templates: { ...PRESETS }, presetVer: PRESET_VER, villas: [] }; save(); view.page = 'home'; render(); toast('Hepsi sıfırlandı');
}
// Kişi listesini yönet: adını değiştir / listeden sil (atamaları da kalkar)
function managePeople() {
  const ppl = peopleAll();
  if (!ppl.length) return toast('Henüz kişi yok. Bir işin yanındaki 👷\'ya dokun.');
  const nUsed = n => state.villas.reduce((a, v) => a + Object.values(v.who || {}).filter(x => x === n).length, 0);
  sheet(ppl.map(n => ['👷', `${n} (${nUsed(n)} iş)`, () => sheet([
    ['✎', `"${n}" adını değiştir`, () => {
      const nn = (prompt('Yeni ad:', n) || '').trim().replace(/\|/g, ' ').slice(0, 30);
      if (!nn || nn === n) return;
      state.people = [...new Set((state.people || []).map(x => x === n ? nn : x).concat(nn))];
      state.villas.forEach(v => { for (const k in v.who || {}) if (v.who[k] === n) v.who[k] = nn; });
      if (view.who === n) view.who = nn; if (view.qwho === n) view.qwho = nn;
      save(); render(); toast('Ad güncellendi');
    }],
    ['🗑️', `"${n}" kişisini sil (atamalar kalkar)`, () => {
      if (!confirm(`"${n}" listeden silinsin mi? ${nUsed(n)} işteki ataması kalkar, işlerin durumu değişmez.`)) return;
      state.people = (state.people || []).filter(x => x !== n);
      state.villas.forEach(v => { for (const k in v.who || {}) if (v.who[k] === n) setWho(v, k, ''); });
      if (view.who === n) view.who = ''; if (view.qwho === n) view.qwho = '';
      save(); render(); toast('Kişi silindi');
    }, 'danger']
  ])]));
}
function openMenu() {
  const v = view.page === 'villa' ? getVilla(view.villa) : null;
  const items = [
    ['📋', 'İş şablonunu düzenle', () => { view.page = 'template'; render(); }],
    ['👷', 'Kişileri / taşeronları yönet', managePeople],
    ['📤', 'Yedeği paylaş (WhatsApp, Drive…)', shareBackup],
    ['💾', 'Yedeği dosya olarak indir (fotoğraflı)', downloadBackup],
    ['📂', 'Yedeği dosyadan yükle', pickBackupFile],
    ['📎', 'Yedeği metin olarak kopyala', () => copy(JSON.stringify(state))],
    ['📥', 'Yedeği metinden yükle', () => { const t = prompt('Yedek metnini yapıştır:'); if (t) restoreText(t); }]
  ];
  if (v) items.push(['🗑️', `"${v.name}" yapısını sil`, () => deleteVilla(v), 'danger']);
  items.push(['⚠️', 'Hepsini sıfırla', resetAll, 'danger']);
  sheet(items);
}
$('#menu').onclick = openMenu;

render();
