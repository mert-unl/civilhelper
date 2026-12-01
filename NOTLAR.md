# Şantiye Takip (civilhelper): proje notları

Yeni oturumda önce bu dosyayı oku. Son güncelleme: 2026-12-01.

## Amaç
Babam inşaat teknikeri. Şantiyede yapıları gezip "hangi iş bitti, ne kaldı" bilgisini kafasında tutuyor, gruba sadece fotoğraf atıyor.
Bunun yerine telefondan kullanılan, yapı bazlı bir iş takip aracı yapıyoruz: tek dokunuşla durum, yüzde, eksik işler, günlük rapor ve oyunumsu 3D saha görünümü.

Kullanıcı kuralları (global CLAUDE.md): Türkçe konuş, dosyaları Edit/Write ile düzenle, en küçük değişikliği yap, derlenip çalıştığını doğrulamadan "çalışıyor" deme, onaysız silme yok, commit yalnızca istenince. İnce ayarları toplu yap.

## Karar ve kısıtlar
- **Web uygulaması (PWA hedefi)**, native değil: kurulum yok, tek kod, çevrimdışı.
- **Veri telefonda (localStorage)**, sunucu yok. Başka cihazla senkron yok.
- **C-Island Site Plan.dwg gizli dosya**: kullanıcı yalnızca fikir için paylaştı. İçeriği okunmadı, uygulamaya veri olarak girmedi. Gerçek koordinat, isim, plan verisi kullanma. 3D sahne tamamen örnek/otomatik yerleşim.
- Herkese açık bir adrese (Netlify vb.) gizli plan, isim ya da koordinat koyma.

## Dosyalar
```
civilhelper/
  index.html        iskelet (başlık, #app, #toast; vendor/three.min.js, site3d.js, app.js sırayla yüklenir)
  style.css         krem/kahverengi tema, mobil öncelikli
  app.js            veri modeli, şablonlar, tüm ekranlar (~450 satır)
  site3d.js         Three.js diorama sahnesi: window.Site3D.mount(el, items, onPick)
  vendor/three.min.js   three r160 UMD (file:// ile de çalışır, konsolda "deprecated" uyarısı normal)
  .claude/launch.json   npx http-server, port 5173
  NOTLAR.md         bu dosya
```
Derleme aracı yok. `index.html`'e çift tıklamak yeterli.

## Veri modeli (app.js)
`localStorage['santiye-takip-v1']`:
```js
{
  presetVer: 3,                       // hazır şablon sürümü
  templates: { 'Villa': '<şablon metni>', ... },   // tip -> metin
  villas: [                           // not: "villas" adı eski kalıntı, aslında tüm YAPILAR
    { id, name, type,
      done:  { 'Grup|İş': 1..4 },     // 0 = anahtar yok. Eski zaman damgası (>4) = Bitti sayılır
      extra: [ { section, space, task } ] }   // kullanıcının bu yapıya eklediği işler
  ]
}
```
- **Durumlar** (`STAT`): 0 Başlanmadı %0, 1 Yeni başlandı %25, 2 Devam ediyor %50, 3 Az kaldı %75, 4 Bitti %100. Yapı yüzdesi = iş yüzdelerinin ortalaması. "X/Y iş bitti" = durumu 4 olanlar.
- **Şablon metni**: `# Bölüm` satırı yeni bölüm açar (Kaba İşler / İnce İşler), `Grup: iş, iş, iş` satırı bir grup. İş ve grup adında `,` ve `:` olmamalı.
- Hazır şablonlar `PRESETS` içinde düz yazılır, `sectioned()` + `KABA_GROUPS` kümesi grupları otomatik Kaba/İnce bölümlerine koyar. Tesisat ince sayılıyor (istenirse değiştir).
- `load()`: eksik tipleri otomatik ekler (yeni tip eklemek için `PRESET_VER` artırmaya gerek yok). **`PRESET_VER` artırmak tüm kayıtlı şablonları hazırlarla ezer**, kullanıcının şablon düzenlemelerini siler. Sadece gerçekten gerekirse artır.

## Ana fonksiyonlar (app.js)
- `spaces(type)` şablondan gruplar. `spacesOf(v)` = şablon + `v.extra` (gruplarda `custom` kümesi). Yüzde/rapor/ekran hep `spacesOf(v)` kullanır.
- `progress(v)`, `sectionProgress(v)`, `overall()`, `report()` (WhatsApp'a yapıştırılacak metin; bölüm yüzdeleri dahil).
- Ekranlar: `renderHome` (Liste: özet, yapı kartları, ▲▼ sıralama), `renderSite` (Saha 3D), `renderVilla` (Hepsi/Kaba/İnce + Tümü/Eksik işler, 5 durumlu düğmeler, `+ İş`, `+ Başlık`, ✕ ekleneni sil, ✎ yeniden adlandır), `renderAdd` (simgeli kutularla yapı ekle: `CATS`, `TYPE_ICON`), `renderTemplate`.
- Menü (⋮) `prompt` ile numara: 1 şablon düzenle, 2 yedeği kopyala, 3 yedek yükle, 4 yapıyı sil, 5 hepsini sıfırla.
- `addSample()`: "Örnek saha oluştur" (rastgele ilerlemeli sahte yapılar).
- `view` nesnesi: `page` (home|site|villa|add|template), `mode` (space|todo), `sec`, `from`, `tpl`, `addType`.

## 3D saha (site3d.js)
- Krem oyuncak ev/diorama: toprak ve çim taban, kumlu parsel, ortada yol, çit, ağaçlar, yumuşak gölge.
- Yerleşim = **listedeki sıra**: ilk yarısı yolun bir yanına, ikinci yarısı öbür yanına soldan sağa. Liste sırası değişince sahada da değişir.
- Her yapı kendi taş plakası üzerinde. **Durum rengi çatıda ve plakanın ön şeridinde**, etikette ad + ilerleme çubuğu. Renkler: gri 0, mavi 1-33, sarı 34-66, turuncu 67-99, yeşil 100.
- Tipler: Villa, Apartman, Triplex, Dubleks, Müstakil Ev, Biyoloji Merkezi, Butik, Kids Club, Havuz ve Mekanik Oda, Arıtma Tesisi, Peyzaj, Depo, Güvenlik Kulübesi, Otopark, Çardak, Trafo ve Jeneratör, Spor Sahası, Diğer Yapı. Bilinmeyen tip `Villa` görseline düşer.
- Kendi orbit kamerası (tek parmak döndür, iki parmak yakınlaştır, tekerlek), dokunma = seçim (yapı hafif kalkar, alt kartta özet + ✎ + Aç). Sadece gerektiğinde çizer (pil dostu).
- **Yeni tip eklemek için dört yer**: `PRESETS` (+ gerekirse `KABA_GROUPS`), `CATS`, `TYPE_ICON` (app.js) ve `WALL` rengi + `builders[...]` (site3d.js).

## Yapılanlar
Liste ve 5 durumlu takip, bölüm yüzdeleri, 18 hazır yapı şablonu (babanın grup mesajlarından çıkan kaba işler dahil: tesviye kotları, grobeton, temel izolasyonu, demir donatısı, kalıp, grout, survey...), yapı ekle ekranı, yeniden adlandırma, `+ İş` / `+ Başlık`, ▲▼ sıralama, günlük rapor, yedek al/yükle, 3D saha.

## Doğrulama durumu (dürüst)
- Tarayıcı paneli yerel adrese erişemedi: **ekran hiç gerçek tarayıcıda/telefonda görülmedi**. Test yalnızca `node --check` ve sahte DOM/WebGL ile Node'da yapıldı (mantık, render çıktısı, 3D sahne kurulumu). Görsel, renk, oran, dokunma davranışı doğrulanmadı.
- İlk iş: `index.html`'i gerçek tarayıcıda aç, sonra telefonda dene.
- Arka planda bir `http-server` (port 5173) açık kalmış olabilir. Oturum kapanınca durur.

## Eklenenler (2026-12-01, tarayıcı panelinde mantık ve ekran denendi, telefonda denenmedi)
- **Ara sekmesi + toplu işlem**: işe/gruba/yapıya göre ara, sonuçlara tek dokunuşla durum ver. `+ İş` / `+ Başlık` aynı tipteki yapılara da ekleme sorar (`addExtra`).
- **Geçmiş**: `state.log` (son 4000 değişiklik) ve `state.snap` (günlük genel %). Durum değiştirmenin TEK yolu `setStatus()`. Ana ekranda grafik, raporda "BUGÜN YAPILANLAR".
- **Not (📝), fotoğraf (📷), metraj (📐)** iş satırında; **Sorunlar** kartı yapı ekranının altında. Fotoğraflar IndexedDB'de (`santiye-foto`), **yedek dosyasına dahil DEĞİL**. Yapı silince fotoğrafları IDB'de kalır (temizlenmiyor).
- **Hakediş sekmesi**: metraj x birim fiyat x durum yüzdesi, metin kopyala, Excel (CSV, `;` ayraçlı) indir.
- **PDF**: ana ekranda PDF düğmesi, yazdırılabilir rapor sayfası (tarayıcının "PDF olarak kaydet"i).
- Service worker bu panelde kayıt olmadı (panel kısıtı olabilir): gerçek Chrome/telefonda dene.

## Gruplama ve 3D gezinme (2026-12-01)
- `v.group` (metin, '' = grupsuz). Listede grup başlıkları (daralt/aç, grup ▲▼, yapı ▲▼ grup içinde); "Gruplandır" ile çoklu seçip gruba ata, yapı ekranında 📁 düğmesi, yapı eklerken grup alanı. Sıra: `groupsOf()` ilk görünme sırası, `state.villas` her değişiklikte `flatOrder()` ile gruplu sıraya normalize edilir.
- 3D: her grup kendi alanı (çit, yollar, tabela: ad, yapı sayısı, %). Alanlar satır satır (raf) dizilir, her alan kendi içinde ızgara (en fazla 5 sütun, iki satır bir yolun iki yanı). Sahne artık tek yöne uzamaz.
- Kamera: tek parmak döndür, iki parmak yakınlaştır + kaydır (fare: sağ tuş/Shift ile kaydır), yapıya dokununca ona uçar, düğmeler: Tümü, Üstten, ⟳ (90° döndür).
- `sheet(items)` genel alt menü bileşeni (⋮ menüsü ve grup seçici kullanır).

## Yapılacaklar
1. Telefonda dene, görsel/ince ayarları toplu yap (etiket boyutu, kamera, renk doygunluğu, dokunma hedefleri).
2. ~~PWA~~ YAZILDI ama tarayıcıda denenmedi: `manifest.json`, `sw.js` (önce ağ, olmazsa önbellek; dosya değişince `CACHE` sürümünü artır), `icon-192/512.png`. SW yalnızca http(s)'de kayıt olur, file://'de olmaz. Yedek: menü 2/3 dosya indir/yükle, 6/7 metin; ana ekranda 7 günde bir yedek uyarısı; `storage.persist()` çağrılıyor. Henüz denenmedi: SW kaydı, çevrimdışı açılış, dosya yedeği.
3. Yayınlama: Netlify Drop (`app.netlify.com/drop`) ile klasörü sürükle. Kullanıcı onayı al, gizli veri koyma.
4. Sürükleyerek yapı konumlandırma (şu an yalnızca liste sırası).
5. `+ İş`'i "tüm aynı tipteki yapılara ekle" seçeneğiyle genişlet (şu an yalnızca o yapıya).
6. Fotoğraf ekleme (iş kalemine kanıt), not/tarih.
7. İş ağırlıkları (alçı ile boya aynı yüzdeyi saymasın), `STAT` ağırlıkları `app.js` başında.
8. Birden çok kişi için senkron (sunucu), Excel/PDF dışa aktarma.
9. Menüdeki `prompt` tabanlı seçimleri düzgün arayüze çevir.
10. Şablonun hazır (non-custom) işlerini yapı bazında gizleme/silme.

## Kullanıcı tercihleri (bu projeden)
- Görünüm: krem renkli küçük kutular, oyuncak ev/Sims havası, tipe göre farklı görsel.
- "Villa illa olmak zorunda değil": depo, havuz, güvenlik kulübesi gibi bahçe yapıları da olsun.
- Kaba ve ince işler ayrı başlıklarda, kontrolü kolay.
- Bina/yapılar kullanıcı tarafından isimlendirilebilsin, listedeki yer değişince sahada da değişsin.
