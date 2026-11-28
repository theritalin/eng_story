# Google Play Console - Liste Girişi (English Story Pro)

Sırayla Play Console ekranlarına yapıştırılacak değerler. Her şey README.md, PRIVACY.md, app.json ve src/ ile uyumludur. `[BOŞ]` ile işaretli yerleri sahibi doldurur.

Paket adı: `com.bsck.eng_story.pro` - Sürüm: 2.0.0 (versionCode 1) - İzin: yalnız INTERNET.

---

## 1. Uygulama oluştur (Create app)

| Alan | Değer |
|---|---|
| App name (<=30) | `English Story Pro` (17 karakter) |
| Default language | English (United States) - en-US |
| App or game | **App** |
| Free or paid | **Paid** |

UYARI: Free/Paid seçimi KALICIDIR. Ücretsiz bir uygulama sonradan ücretli yapılamaz; ücretli seçimi de geri alınamaz. Bu yüzden bu YENİ bir uygulama ve yeni paket adıdır; eski "English Story" listesini kullanma.

Bildirimler (declarations): Developer Program Policies ve US export laws kutularını işaretle.

---

## 2. Ana mağaza girişi (Main store listing)

Grafik dosyaları `docs/play-store/graphics/` içindedir (bu belge onları oluşturmaz; ayrıca hazırlanacak).

### 2a. en-US (varsayılan dil)

**App name (<=30):** `English Story Pro` (17)

**Short description (<=80):**
```
Read 50 short English stories. Tap any word to translate it. No ads.
```
Karakter sayısı: 68

**Full description (<=4000, düz metin):**
```
English Story Pro is a calm, ad-free way to practise English by reading. Pick a short story, read at your own pace and tap any word you don't know to see its translation right away.

WHAT YOU GET
• 50 original short stories bundled inside the app
• Three levels: Beginner, Intermediate and Advanced
• Filter stories by level or search by title
• Tap any word for an instant translation popup
• Translate a whole page when you want the full meaning
• 10 translation languages: Turkish, Irish, Chinese, Italian, Arabic, Japanese, Russian, French, Spanish and Greek
• The app remembers your language and the last page you read in each story

READ ANYWHERE
• Stories are stored in the app, so reading works offline
• An internet connection is only needed when you ask for a translation
• If a translation cannot be loaded, the app shows a friendly message and you can keep reading

NO DISTRACTIONS
• No ads
• No account or login
• No analytics or tracking
• One-time purchase: pay once, no subscriptions

PRIVACY
• Your language choice and reading progress are stored only on your device
• When you tap a word or translate a page, that word or page of story text is sent over HTTPS to Google Translate to get the translation. Nothing you type and no personal information is sent
• The only permission the app asks for is internet access

Whether you are just starting out or reading advanced texts, English Story Pro helps you learn new words in context, one story at a time.
```

### 2b. tr-TR (Add translation / Çeviri ekle)

**App name (<=30):** `English Story Pro` (17)

**Short description (<=80):**
```
50 kısa İngilizce hikâye oku. Bir kelimeye dokun, çevirisini gör. Reklamsız.
```
Karakter sayısı: 76

**Full description (<=4000, düz metin):**
```
English Story Pro, İngilizceyi okuyarak çalışmanın sakin ve reklamsız yoludur. Kısa bir hikâye seç, kendi hızında oku; bilmediğin kelimeye dokun, çevirisi hemen karşına çıksın.

NELER VAR
• Uygulamanın içinde hazır gelen 50 özgün kısa hikâye
• Üç seviye: Başlangıç (Beginner), Orta (Intermediate) ve İleri (Advanced)
• Hikâyeleri seviyeye göre süz, başlığa göre ara
• Herhangi bir kelimeye dokununca anında çeviri penceresi
• Tüm anlamı görmek istediğinde sayfanın tamamını çevir
• 10 çeviri dili: Türkçe, İrlandaca, Çince, İtalyanca, Arapça, Japonca, Rusça, Fransızca, İspanyolca ve Yunanca
• Seçtiğin dili ve her hikâyede kaldığın son sayfayı hatırlar

HER YERDE OKU
• Hikâyeler uygulamanın içinde durur; okumak internetsiz de çalışır
• İnternet yalnızca çeviri istediğinde gerekir
• Çeviri yüklenemezse uygulama anlaşılır bir mesaj gösterir, okumaya devam edebilirsin

DİKKATİNİ DAĞITMAZ
• Reklam yok
• Hesap ya da giriş yok
• Analiz ya da izleme yok
• Tek seferlik ödeme: bir kez öde, abonelik yok

GİZLİLİK
• Dil seçimin ve okuma ilerlemen yalnızca cihazında saklanır
• Bir kelimeye dokunduğunda ya da sayfayı çevirdiğinde, o kelime veya hikâye sayfasının metni çeviriyi almak için HTTPS ile Google Translate'e gönderilir. Senin yazdığın hiçbir şey ve hiçbir kişisel bilgi gönderilmez
• Uygulamanın istediği tek izin internet erişimidir

Yeni başlıyor da olsan ileri düzey metinler de okusan, English Story Pro yeni kelimeleri bağlam içinde, her seferinde bir hikâyeyle öğrenmene yardım eder.
```

### 2c. Grafikler (her iki dil için aynı)

| Alan | Dosya | Şart |
|---|---|---|
| App icon | `docs/play-store/graphics/icon-512.png` | 512x512 PNG, <=1 MB |
| Feature graphic | `docs/play-store/graphics/feature-graphic-1024x500.png` | 1024x500 PNG/JPEG |
| Phone screenshots (en az 2, önerilen 4-8) | `docs/play-store/graphics/screenshot-*.png` (ör. ana liste, okuma ekranı, kelime çevirisi, dil seçimi) | 16:9 ya da 9:16, kenar 320-3840 px |

Ekran görüntüleri gerçek uygulamadan alınmalı; uydurma derecelendirme, kullanıcı sayısı ya da ödül yazısı eklenmemeli. `[BOŞ]` Dosyalar hazır olunca yolları doğrula.

---

## 3. Mağaza ayarları (Store settings)

| Alan | Değer |
|---|---|
| App category | **Application > Education** (alternatif: Books & Reference) |
| Tags (öneri, en çok 5) | Language learning, Reading, Education, Stories, Translation (Console listesinden en yakın olanları seç) |
| Contact email | `[BOŞ - sahibi doldurur: destek e-postası]` (PRIVACY.md içindeki iletişim satırına da aynısı yazılmalı) |
| Website (isteğe bağlı) | `[BOŞ - isteğe bağlı]` |
| Phone (isteğe bağlı) | boş bırak |
| Privacy policy URL | `https://github.com/theritalin/eng_story/blob/master/PRIVACY.md` |

Not: PRIVACY.md sonundaki "Contact: add your support email here" satırı yayından önce doldurulmalı.

---

## 4. Uygulama içeriği (App content)

### 4.1 Privacy policy
URL: `https://github.com/theritalin/eng_story/blob/master/PRIVACY.md`

### 4.2 Ads
**No, my app does not contain ads.**

### 4.3 App access
**All functionality in my app is available without any access restrictions.** (Giriş/hesap yok.)

### 4.4 Content rating (IARC anketi)
- E-posta: `[BOŞ - destek e-postası]`
- Category: **Reference, News, or Educational**
- Violence: No
- Sexual content / nudity: No
- Profanity / crude humor: No
- Controlled substances (drugs, alcohol, tobacco): No
- Gambling / simulated gambling: No
- Fear / horror: No
- User interaction / user-generated content sharing: No (kullanıcılar arası etkileşim, sohbet, paylaşım yok)
- Shares user's location with others: No
- Digital purchases inside the app: No (ücret Play'de indirme sırasında alınır; uygulama içi satın alma yok)
- Unrestricted internet access / web browsing: No (yalnız çeviri isteği; serbest tarayıcı yok)
- Beklenen sonuç: düşük yaş sınırı (IARC 3+ / Everyone). `[BOŞ]` 50 hikâyenin içeriğini göndermeden önce bir kez gözden geçir; şiddet/korku içeren hikâye varsa ilgili soruyu buna göre cevapla.

### 4.5 Target audience and content
- Target age groups: **13-15, 16-17, 18+** (13 yaş ve üstü).
- Neden: 12 yaş ve altını hedef seçersen Families Policy ve ek inceleme gereksinimleri devreye girer. Uygulama çocuklara özel tasarlanmadı (README: "not designed for children"); hesap ve veri toplama yok. 13+ en sade seçimdir.
- Appeals to children: No (bu soruyu dürüstçe cevapla; hikâye içeriği çocuk çekiciliği taşıyorsa yeniden değerlendir).

### 4.6 News app
**No.**

### 4.7 Data safety

Genel sorular:
- Does your app collect or share any of the required user data types? **Yes** (aşağıdaki gerekçeyle)
- Is all of the user data collected by your app encrypted in transit? **Yes** (çeviri isteği HTTPS ile gider: `https://translate.googleapis.com/...`)
- Do you provide a way for users to request that their data be deleted? **No / Not applicable.** Hesap yok, sunucumuzda hiçbir şey saklanmaz; dil ve sayfa bilgisi yalnız cihazdadır ve uygulama kaldırılınca silinir.

Veri türü beyanı (en doğru ve temkinli yaklaşım):
- Dokunulan kelime ya da çevrilen sayfa metni, üçüncü taraf bir hizmete (Google Translate) cihaz dışına gönderilir. Bu metin kullanıcının yazdığı şey değil, hikâye metnidir; ama Play, cihazdan çıkan veriyi "collected" sayar. Sözleşmeli resmi bir hizmet sağlayıcı ilişkisi (API anahtarı, sözleşme) olmayan, belgelenmemiş bir uç nokta kullanıldığı için "service provider" muafiyetine güvenme; paylaşım olarak beyan et.
- Seçilecek tür: **App activity > Other user-generated content** (README'deki öneriyle aynı; formdaki tanıma en yakın olanı seç, "Other actions" de uygun olabilir).
  - Collected: **Yes**
  - Shared: **Yes** (Google'a, yalnız çeviri için)
  - Processed ephemerally: **Yes** (biz saklamıyoruz, kendi sunucumuz yok)
  - Required or optional: **Optional** (okuma çeviri olmadan da çalışır; çeviri kullanıcı isteğiyle yapılır)
  - Purposes: **App functionality**
- Diğer tüm türler (konum, kişisel bilgi, finansal, sağlık, mesajlar, fotoğraf/video, ses, dosyalar, takvim, kişiler, web geçmişi, cihaz/diğer kimlikler, çökme günlükleri, tanılama): **Collected: No**.
- Analytics, reklam kimliği, izleme: yok.

Gerekçe: formu gerçekte olandan hafif göstermektense hafifçe fazla beyan etmek daha güvenlidir. Form sonunda önizlemeyi PRIVACY.md ile karşılaştır; ikisi tutarlı olmalı. Nihai doğruluk için formdaki güncel tanımları sahibi kontrol eder `[BOŞ]`.

### 4.8 Government apps
**No.**

### 4.9 Financial features
**My app doesn't provide any financial features.** (Uygulama ücretli indirilir; içinde ödeme, kredi, cüzdan yok.)

### 4.10 Health
**No** (sağlık uygulaması değil, sağlık özelliği yok).

Diğer sorular (varsa): Advertising ID: **No** (kullanılmıyor). COVID-19, Foreground services, Exact alarms: uygulanmaz.

---

## 5. Fiyatlandırma (Pricing)

| Alan | Değer |
|---|---|
| Free/Paid | Paid |
| Default price | **USD 2.00** |
| Diğer ülkeler | Play'in yerel fiyata çevirmesine izin ver ("Convert prices") |
| Countries / regions | **Tüm ülkeler** (mevcut tüm ülkeleri seç) |
| Ödeme profili | `[BOŞ - sahibi: Payments profile / satıcı hesabı tamamlanmalı]` |

---

## 6. Sürüm (Release)

Öneri: önce **Internal testing** (kendi cihazında 1 tur dene), sorun yoksa aynı paketi **Production**'a terfi ettir. Yeni kişisel geliştirici hesaplarında Play ek kapalı test şartı koyabilir; Console'daki "Production access" ekranına bak `[BOŞ]`.

| Alan | Değer |
|---|---|
| AAB kaynağı | GitHub Actions çalıştırmasındaki artifact **`english-story-pro-aab`** (içinde `*.aab`) |
| İmza | Play-yüklenebilir olması için repo secret'ları gerekir: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. Secret yoksa paket debug-imzalıdır ve Play reddeder. Play App Signing'e katıl. |
| Release name | `2.0.0 (1)` |
| Sürüm / versionCode | 2.0.0 / 1 |

**Release notes en-US (<=500):**
```
<en-US>
First release of English Story Pro.
• 50 original short stories (Beginner, Intermediate, Advanced)
• Tap any word to translate it into 10 languages
• Translate a whole page
• Read offline; internet only needed for translation
• No ads, no login, no tracking
</en-US>
```

**Release notes tr-TR (<=500):**
```
<tr-TR>
English Story Pro ilk sürüm.
• 50 özgün kısa hikâye (Başlangıç, Orta, İleri)
• Bir kelimeye dokun, 10 dile çevir
• Sayfanın tamamını çevir
• İnternetsiz oku; internet yalnız çeviri için gerekir
• Reklam yok, giriş yok, izleme yok
</tr-TR>
```

---

## 7. Kontrol listesi

- [ ] Yeni uygulama oluşturuldu: Paid, App, en-US (kalıcı seçim onaylandı)
- [ ] en-US ve tr-TR kısa/uzun açıklamalar yapıştırıldı
- [ ] icon-512.png, feature-graphic-1024x500.png ve en az 2 telefon ekran görüntüsü yüklendi
- [ ] Kategori Education; iletişim e-postası `[BOŞ]` dolduruldu
- [ ] PRIVACY.md içindeki iletişim satırı gerçek e-posta ile güncellendi
- [ ] Gizlilik politikası URL'si eklendi
- [ ] Ads: No; App access: kısıtsız; News: No; Government: No; Financial: yok; Health: No
- [ ] IARC anketi dolduruldu, derecelendirme alındı
- [ ] Target audience 13+ seçildi
- [ ] Data safety formu 4.7'ye göre dolduruldu ve PRIVACY.md ile karşılaştırıldı
- [ ] Ödeme profili tamamlandı; fiyat USD 2.00, tüm ülkeler
- [ ] CI imza secret'ları eklendi, imzalı AAB üretildi (`english-story-pro-aab`)
- [ ] Internal testing denendi, sonra Production sürümü "2.0.0 (1)" ve sürüm notlarıyla hazırlandı
- [ ] İncelemeye gönder (canlıya açma sahibin onayıyla)
