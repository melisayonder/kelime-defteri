# 📒 Kelime Defteri

İngilizce öğrenirken karşılaştığın yeni kelimeleri kaydedebileceğin, telaffuzlarını dinleyebileceğin ve testlerle kendini sınayabileceğin bir web uygulaması. Bütün veriler tarayıcının **LocalStorage**'ında saklanır, yani hesap ya da sunucu gerekmez.

🔗 **Canlı demo:** [kelime-defteri-2ywv.netlify.app](https://kelime-defteri-2ywv.netlify.app)

![Kelime Defteri ana ekranı](docs/ekran-defter.png)

## ✨ Özellikler

- **Kelime ekleme ve düzenleme:** İngilizce kelime, Türkçe anlam, örnek cümle ve zorluk seviyesi (Kolay / Orta / Zor)
- **Aynı kelime kontrolü:** bir kelime iki kez eklenemez, boş alanlar için uyarı verilir
- **Arama ve filtreleme:** kelimeye ya da anlama göre arama; "Öğrenilecek" / "Öğrenildi" filtreleri
- **🔊 Telaffuz:** tarayıcının ses motoruyla (Web Speech API) kelimeyi İngilizce okuma
- **📝 Çoktan seçmeli test:** İngilizce kelime gösterilir, 4 Türkçe seçenekten doğrusu seçilir
- **🃏 Bilgi kartları:** kartı çevirince anlam ve örnek cümle görünür; "Bildim / Bilemedim" ile kendini değerlendirme
- **Otomatik öğrenme takibi:** testte 3 kez doğru bilinen kelime otomatik olarak "öğrenildi" sayılır
- **İstatistikler:** toplam / öğrenilen kelime, ilerleme çubuğu ve test başarı yüzdesi
- **Kalıcı veri:** sayfa yenilense ya da tarayıcı kapansa bile kelimeler kaybolmaz
- **Mobil uyumlu** tasarım

| Çoktan seçmeli test | Bilgi kartları |
|---|---|
| ![Test ekranı](docs/ekran-test.png) | ![Bilgi kartı ekranı](docs/ekran-kart.png) |

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| [React 19](https://react.dev) | Bileşen tabanlı arayüz |
| [Vite](https://vite.dev) | Geliştirme sunucusu ve derleme |
| [Tailwind CSS 4](https://tailwindcss.com) | Stil ve duyarlı (responsive) tasarım |
| LocalStorage | Verilerin tarayıcıda saklanması (`useLocalStorage` özel hook'u) |
| Web Speech API | Kelimelerin sesli okunması |
| Netlify | Canlıya alma (yayınlama) |

## 🚀 Kurulum

Bilgisayarında [Node.js](https://nodejs.org) (18 veya üzeri) kurulu olmalıdır.

```bash
# 1. Depoyu klonla
git clone https://github.com/melisayonder/kelime-defteri.git
cd kelime-defteri

# 2. Bağımlılıkları kur
npm install

# 3. Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

Yayına hazır sürümü oluşturmak için:

```bash
npm run build     # dist/ klasörü oluşur
npm run preview   # derlenmiş sürümü yerelde dene
```

## 📁 Proje Yapısı

```
src/
├── App.jsx                 # Ana bileşen: sekmeler, kelime ekleme/silme/güncelleme mantığı
├── components/
│   ├── StatsBar.jsx        # İstatistik kartları ve ilerleme çubuğu
│   ├── WordForm.jsx        # Kelime ekleme / düzenleme formu
│   ├── WordList.jsx        # Arama, filtre ve kelime kartları
│   └── Quiz.jsx            # Çoktan seçmeli test ve bilgi kartları
├── hooks/
│   └── useLocalStorage.js  # State'i LocalStorage ile senkron tutan hook
├── data/
│   └── sampleWords.js      # İlk açılıştaki örnek kelimeler
└── utils.js                # Seslendirme, karıştırma, renk yardımcıları
```

## 🤖 Yapay Zekanın Kullanımı

Bu proje geliştirilirken yapay zeka asistanı olarak **Claude** (Anthropic) kullanıldı. Yapay zeka aşağıdaki aşamalarda destek verdi:

| Aşama | Yapay zeka nasıl kullanıldı? |
|---|---|
| **Fikir ve teknoloji seçimi** | Proje yönergesine göre farklı fikirler (harcama takibi, kitap kanbanı, kelime defteri, alışkanlık takibi) karşılaştırıldı; kelime defteri seçildi. React + Vite + Tailwind CSS + LocalStorage yığını önerildi. |
| **Planlama** | Ekranlar (Defterim, Kendini Sına), veri modeli (`word`, `meaning`, `example`, `level`, `learned`, `correct`, `wrong`, `createdAt`) ve bileşen yapısı birlikte planlandı. |
| **Bileşen üretimi** | Form, liste, istatistik ve test bileşenlerinin ilk taslakları yapay zekayla üretildi, ardından gözden geçirilip düzenlendi. |
| **Mantık ve özellikler** | Çoktan seçmeli soruların rastgele seçenek üretimi (Fisher–Yates karıştırma), "3 doğru = öğrenildi" kuralı ve LocalStorage hook'u yapay zeka desteğiyle yazıldı. |
| **Hata ayıklama** | Linter, form bileşeninde `useEffect` içinde state güncellemenin gereksiz yeniden render'a yol açtığını bildirdi. Yapay zekanın önerisiyle effect kaldırıldı ve bileşen `key` prop'u ile yeniden oluşturulacak şekilde düzenlendi. |
| **Test** | Kelime ekleme, aynı kelime uyarısı, arama, düzenleme, test, bilgi kartları ve sayfa yenilendikten sonra verilerin korunması tarayıcıda otomatik olarak denendi. |
| **Stil önerileri** | Renk paleti, seviye rozetleri, kart çevirme animasyonu ve mobil uyumlu düzen için öneriler alındı. |
| **Dokümantasyon** | Bu README dosyasının taslağı yapay zekayla hazırlandı. |

**Örnek istemler:**

- *"React ve Tailwind ile bir kelime defteri uygulaması planla: ekranlar, veri modeli ve bileşenler neler olmalı?"*
- *"Kelime listesinden 4 seçenekli çoktan seçmeli test üreten bir React bileşeni yaz; doğru ve yanlış cevaplar renklensin."*
- *"State'i LocalStorage ile senkron tutan bir useLocalStorage hook'u yaz."*

Yapay zekanın ürettiği kod olduğu gibi kullanılmadı; her bileşen çalıştırılarak test edildi, linter uyarıları giderildi ve metinler Türkçeye uyarlandı.

## 👩‍💻 Geliştirici

**Melisa Yönder**: Maltepe Üniversitesi, Yazılım Mühendisliği
