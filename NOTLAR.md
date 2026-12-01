# Şantiye Takip (civilhelper): proje notları

Yeni oturumda önce bu dosyayı oku. Son güncelleme: 2026-12-01.

## Amaç
Babam inşaat teknikeri. Şantiyede yapıları gezip "hangi iş bitti, ne kaldı" bilgisini kafasında tutuyor, gruba sadece fotoğraf atıyor.
Bunun yerine telefondan kullanılan, yapı bazlı bir iş takip aracı yapıyoruz: tek dokunuşla durum, yüzde, eksik işler, günlük rapor, hakediş ve oyunumsu 3D saha görünümü.

Kullanıcı kuralları (global CLAUDE.md): Türkçe konuş, dosyaları Edit/Write ile düzenle, en küçük değişikliği yap, derlenip çalıştığını doğrulamadan "çalışıyor" deme, onaysız silme yok, commit yalnızca istenince. İnce ayarları toplu yap.

## Karar ve kısıtlar
- **Web uygulaması (PWA)**, native değil: kurulum yok, tek kod, çevrimdışı.
- **Veri telefonda (localStorage + fotoğraflar IndexedDB)**, sunucu yok. Başka cihazla senkron yok.
- **C-Island Site Plan.dwg gizli dosya**: kullanıcı yalnızca fikir için paylaştı. İçeriği okunmadı, uygulamaya veri olarak girmedi. Gerçek koordinat, isim, plan verisi kullanma. 3D sahne tamamen örnek/otomatik yerleşim.
- Herkese açık bir adrese (Netlify, public GitHub vb.) gizli plan, isim ya da koordinat koyma. GitHub deposu **private** olmalı.

## Dosyalar
```
civilhelper/
  index.html        iskelet; manifest, apple meta, sw kaydı (yalnızca http/https'de)
  style.css         krem/kahverengi tema, mobil öncelikli (alt menü, yazdırma stili dahil)
  app.js            veri modeli, şablonlar, tüm ekranlar (~900 satır)
  site3d.js         Three.js diorama: window.Site3D.mount(el, items, onPick)
  sw.js             çevrimdışı önbellek (önce ağ, olmazsa önbellek). Dosya değişince CACHE sürümünü artır (şu an v2)
  manifest.json, icon-192.png, icon-512.png
  vendor/three.min.js   three r160 UMD (konsolda "deprecated" uyarısı normal)
  .claude/launch.json   npx http-server, port 5173
  NOTLAR.md         bu dosya
```
Derleme aracı yok. Geliştirme: `npx http-server . -p 5173 -c-1` (PWA/service worker için http gerekir).

## Git
Yerelde `main` dalında bir commit var (`ef52a2b`, ilk sürüm). Bu dosyanın güncellenmiş hali ve sonraki değişiklikler commit EDİLMEDİ. **GitHub'a gönderilmedi**: bilgisayarda `gh` yok, uzak depo adresi yok. Kullanıcı GitHub'da boş **private** depo açıp adresi verecek; sonra `git remote add origin <adres>` + `git push -u origin main`. Giriş isteyebilir, onu kullanıcı girer.

## Veri modeli (app.js)
`localStorage['santiye-takip-v1']`:
```js
{
  presetVer: 3,                        // hazır şablon sürümü
  templates: { 'Villa': '<şablon metni>', ... },
  villas: [                            // adı eski kalıntı, aslında tüm YAPILAR (yedek formatı için dokunma)
    { id, name, type, group,           // group: '' = grupsuz
      done:  { 'Grup|İş': 1..4 },      // 0 = anahtar yok. Eski zaman damgası (>4) = Bitti sayılır
      extra: [ { section, space, task } ],   // bu yapıya eklenen işler
      notes:  { 'Grup|İş': 'metin' },
      photos: { 'Grup|İş': ['p123', ...] },  // id'ler; görsel IndexedDB'de
      qty:    { 'Grup|İş': { q, u, p } },    // metraj: miktar, birim, birim fiyat
      issues: [ { id, text, photo, done, t } ] }
  ],
  log:  [ { t, v, k, a, b } ],         // durum değişiklik günlüğü (son 4000)
  snap: { 'YYYY-MM-DD': genelYüzde },  // günlük ilerleme (grafik)
  lastBackup: ms
}
```
- **Durumlar** (`STAT`): 0 Başlanmadı %0, 1 Yeni başlandı %25, 2 Devam ediyor %50, 3 Az kaldı %75, 4 Bitti %100. Yapı yüzdesi = iş yüzdelerinin düz ortalaması.
- **Şablon metni**: `# Bölüm` yeni bölüm açar, `Grup: iş, iş` bir grup. İş ve grup adında `,` `:` (ve `|`) olmamalı.
- **`PRESET_VER` artırmak tüm kayıtlı şablonları hazırlarla ezer.** Sadece gerçekten gerekirse artır.
- `hidden: { 'Grup|İş': 1 }` (yapı bazında): bu yapıdan kaldırılan HAZIR işler. `spacesOf` bunları eler (yüzde/hakediş/rapor dışında kalır); villa ekranı altında "Kaldırılan işler" kartından geri gelir. Kendi eklenen iş ise `extra`'dan kalıcı silinir.
- Fotoğraflar IndexedDB `santiye-foto` / store `p`. **Yedek dosyasına DAHİL** (`photos: { id: dataURL }`, `buildBackup`/`restoreText`); fotoğrafsız eski yedekler de yüklenir. Menüde "Yedeği paylaş" (Web Share, olmazsa indirir).
- Sorumlu/taşeron: `state.people = ['Ali', ...]` (seçici listesi) + yapı bazında `who: { 'Grup|İş': 'Ali' }`. Yardımcılar `whoOf`, `peopleAll`, `setWho`, `openTasksOf`. İş satırında 👷 düğmesi (alttan seçici, başlığın atanmamış diğer işlerine de atamayı sorar), yapı ekranında kişi filtre şeridi (`view.who`), Ara'da kişi seçimi (`view.qwho`, sorgu boş olabilir), WhatsApp raporunda "KİŞİ BAZLI KALAN İŞLER", ⋮ menüsünde "Kişileri yönet" (yeniden adlandır/sil).
- Geri al: `undoToast(v, [[k,eski,yeni]], msg)`, durum düğmesi ve "✓ Hepsi" sonrası 5 sn çıkar; günlükten o kaydı da siler. Yapı ekranında ‹ › düğmeleri + yana kaydırma (`swipe` kancaları; `ontouch*` değil `addEventListener`).

## Ana fonksiyonlar (app.js)
- Durum: `setStatus(v,k,n)` TEK giriş noktası (günlüğe yazar, `dirtySnap`). `save()` günlük snapshot'ı da alır. `progress`, `sectionProgress`, `overall`, `spacesOf(v)` (şablon + extra).
- Gruplar: `groupsOf()` (ilk görünme sırası), `flatOrder()`, `pickGroup(cb)`. Her grup değişikliğinde `state.villas = flatOrder(groupsOf())` ile normalize.
- Ekranlar (`render()` -> `view.page`): `home` (özet+grafik, yedek uyarısı, gruplu liste, Gruplandır/seçim modu), `site` (3D), `search` (Ara + toplu işlem), `money` (Hakediş), `villa` (iş listesi, not 📝, foto 📷, metraj 📐, Sorunlar kartı, 📁 grup), `add`, `template`, `print` (PDF rapor). Üstte 4 sekme: Liste, Saha (3D), Ara, Hakediş.
- Alt menü bileşeni `sheet(items)`: ⋮ menüsü (`openMenu`) ve grup seçici kullanır. Sıfırlama "SIFIRLA" yazdırır.
- Yedek: `downloadBackup`, `pickBackupFile`, `restoreText` (doğrulamalı), `storage.persist()`, 7 gün uyarısı.
- Fotoğraf: `pickPhoto` (900px JPEG %70'e küçültür), `idb`, `hydratePhotos`, `viewPhoto`, `delPhoto`.
- Metraj/hakediş: `moneyRows`, `renderMoney` (metin kopyala, CSV `;` ayraçlı, BOM'lu).
- Rapor: `report()` (WhatsApp metni: BUGÜN YAPILANLAR, grup bölümleri, açık sorunlar), `renderPrint()`.
- Dikkat: villa ekranında `.chip` sınıfı durum düğmeleri içindir (hepsine toplu onclick bağlanır); başka düğmeler için farklı sınıf kullan (sorun işareti `.ischk`).

## 3D saha (site3d.js)
- Krem oyuncak diorama. Yerleşim: öğeler `group`'a göre alanlara (zone) ayrılır; her alan kendi içinde ızgara (en çok 5 sütun, iki satır bir yolun iki yanı), alanlar rafa dizilir (tek yöne uzamaz). Birden çok grup varsa tabela (ad, yapı sayısı, %).
- Kamera: tek parmak döndür; iki parmak yakınlaştır+kaydır; fare sağ tuş/Shift kaydır; dokununca yapıya uçar; düğmeler Tümü / Üstten / ⟳.
- Durum rengi çatıda ve ön şeritte: gri 0, mavi 1-33, sarı 34-66, turuncu 67-99, yeşil 100.
- **Yeni yapı tipi eklemek için dört yer**: `PRESETS` (+`KABA_GROUPS`), `CATS`, `TYPE_ICON` (app.js) ve `WALL` + `builders[...]` (site3d.js).

## Doğrulama durumu (dürüst)
- Tarayıcı panelinde (localhost:5173, mobil boyut) denendi: durum/geçmiş/grafik, arama ve toplu işlem, not, metraj, hakediş, sorun, sentetik fotoğraf (IndexedDB), yedek indir/geri yükle mantığı, alt menü, gruplama (liste+3D), kaydırma, yapıya uçuş. Konsol hatası yok.
- **Denenmedi**: gerçek telefon (dokunma, kamera ile fotoğraf, performans), `window.print()` ile gerçek PDF, CSV'nin Excel'de açılışı, **service worker** (Claude'un tarayıcı panelinde kayıt hatası verdi; Claude in Chrome da bağlanamadı). Gerçek Chrome'da: DevTools > Application > Service Workers "activated" mı, sonra Offline işaretleyip yenile.
- Arka planda `http-server` (5173) açık kalmış olabilir (oturum kapanınca durur).

## Yapılacaklar (öncelik sırasıyla)
1. **GitHub'a gönder** (yukarıdaki Git bölümü) ve bu NOTLAR güncellemesini commit et.
2. **Telefonda dene**: gerçek cihazda görsel/ince ayar, dokunma hedefleri, etiket boyutu, 3D performans. Service worker + çevrimdışı + "Ana ekrana ekle". Yayınlama gerekirse private/yetkili bir adres (Netlify Drop vb.), gizli veri koyma, kullanıcıdan onay al.
3. (YAPILDI: fotoğraflı yedek, paylaş, geri al, toplu bitir, yapıdan yapıya geçiş.) Kalan: yapı silinince IDB'de yetim fotoğraf (eski veriler için tarama yok); paylaşım gerçek telefonda denenmedi (kullanıcı dokunuşu zaman aşımı olursa dosya iner).
4. Kalan `prompt` tabanlı girişleri düzgün forma çevir: `+ İş`, `+ Başlık`, not, metraj, sorun, yeniden adlandırma, yeni grup adı.
5. İş ağırlıkları (alçı ile boya aynı yüzdeyi saymasın). `STAT` ağırlıkları app.js başında.
6. Şablon düzenlenince yetim kalan durumlar (grup/iş yeniden adlandırınca eski durum kaybolur): sabit id ya da kayıt öncesi uyarı. Şablon metni doğrulaması yok. Hazır işleri yapı bazında gizleme/silme.
7. Her dokunuşta tüm ekran yeniden çiziliyor (`keepScroll`): iş listesi büyürse sadece ilgili satırı güncelle. Durum değişikliği için "Geri al".
8. Önerilip yapılmayanlar (taşeron/sorumlu + filtre YAPILDI): hedef tarih + gecikme uyarısı, haftalık özet kartı, QR kod, sesle not, koyu tema/büyük yazı, çoklu şantiye, tek yönlü paylaşım, gerçek senkron (sunucu/hesap, en sona), 3D'de sürükleyerek konumlandırma / ısı haritası / zaman oynatma, Excel/PDF dışa aktarmanın zenginleştirilmesi (fotoğraflı PDF).
9. Kod yapısı: `app.js` tek dosyada büyüyor (~900 satır); şablonlar `presets.js`, durum/yüzde mantığı ayrı dosya olabilir. Hazır şablon güncellemesini kullanıcı düzenlemesinden ayrı katmanda tut (PRESET_VER tuzağı).

## Kullanıcı tercihleri (bu projeden)
- Görünüm: krem renkli küçük kutular, oyuncak ev/Sims havası, tipe göre farklı görsel.
- "Villa illa olmak zorunda değil": depo, havuz, güvenlik kulübesi gibi bahçe yapıları da olsun.
- Kaba ve ince işler ayrı başlıklarda, kontrolü kolay.
- Yapılar kullanıcı tarafından isimlendirilebilsin, listedeki yer değişince sahada da değişsin.
- Numara yazdırmalı menüler istemiyor: düzgün dokunmatik arayüz.
- 3D sahne yana doğru uzamasın, rahat gezilsin; kalabalık şantiyede gruplar halinde düzenli olsun (listede gruplanınca sahada da gruplansın).
- Önerilen özelliklerin hepsini sırayla yapmamı istedi (arama/toplu işlem, geçmiş, not/foto/sorun, hakediş, PDF) ve yapıldı.
