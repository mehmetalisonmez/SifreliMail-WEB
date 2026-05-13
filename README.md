# 🔐 SifreliMail — Hibrit Şifreleme ile Güvenli Mail Sistemi

Bu proje, **Kriptografi Dersi Final Ödevi** kapsamında geliştirilmiştir. RSA ve AES algoritmalarını birleştiren **hibrit şifreleme** yöntemiyle uçtan uca güvenli e-posta gönderimi ve çözümü yapan sistemin **React (Vite)** tabanlı kullanıcı arayüzüdür.

---

## 🚀 Kullanılan Teknolojiler

| Katman | Teknoloji |
|---|---|
| Frontend Framework | React.js (Vite) |
| Stil | Custom CSS (CSS Variables) |
| HTTP İstemcisi | Axios |
| Backend API | ASP.NET Core Web API |

---

## 🔑 Hibrit Şifreleme Nasıl Çalışır?

```
Gönderici                          Alıcı
────────                           ─────
1. Rastgele AES anahtarı üret
2. Mesajı AES ile şifrele          4. RSA Private Key ile AES anahtarını çöz
3. AES anahtarını alıcının         5. Çözülen AES anahtarıyla mesajı oku
   RSA Public Key'i ile şifrele
```

> **Neden Hibrit?** RSA büyük verilerde yavaştır. AES hızlı ama anahtar paylaşımı güvensizdir. İkisini birleştirerek hem **hız** hem **güvenlik** elde edilir.

---

## 📋 Adım Adım Kullanım Kılavuzu

### Adım 1 — RSA Anahtar Çifti Üret

Uygulamayı ilk açtığınızda **"Anahtar Üret"** sekmesine gelirsiniz. **"Yeni Anahtar Çifti Üret"** butonuna tıklayarak backend'den benzersiz bir RSA Public/Private Key çifti alırsınız.

- 🔓 **Public Key** → Mesaj gönderecek kişiyle paylaşılır  
- 🔒 **Private Key** → Yalnızca sizde kalır, kimseyle paylaşılmaz  

Her iki anahtar da tek tıkla **panoya kopyalanabilir**.

![Anahtar Üretimi](./resimler/birinci.png)

---

### Adım 2 — Şifreli Mail Gönder

**"Mail Gönder"** sekmesinde dört alan doldurulur:

| Alan | Açıklama |
|---|---|
| Alıcı E-posta | Mailin gönderileceği adres |
| Konu | Mail konusu |
| Mesaj (Açık Metin) | Şifrelenecek orijinal mesaj |
| Alıcının Public Key'i | Adım 1'de alıcının ürettiği Public Key |

Gönder butonuna tıklandığında backend şu işlemleri yapar:  
1. Rastgele **AES anahtarı** üretir  
2. Mesajı **AES-CBC** ile şifreler  
3. AES anahtarını alıcının **RSA Public Key**'i ile şifreler  
4. Şifreli mail içeriğini gerçek adrese gönderir  

![Mail Gönderme Formu](./resimler/ikinci.png)

---

### Adım 3 — Gelen Şifreli Mail

Alıcının e-posta kutusuna gelen mail tamamen şifreli görünür. Ham metin okunaksız karakterlerden oluşur — bu **AES ile şifrelenmiş** içeriktir.

![Gelen Şifreli Mail](./resimler/ucuncu.png)

---

### Adım 4 — Şifreli Maili Çöz

**"Mail Çöz"** sekmesinde alıcı dört değeri girer:

| Alan | Nereden Gelir |
|---|---|
| Şifreli Mesaj (EncryptedBody) | Gönderim sonucu veya gelen mail |
| Şifreli AES Anahtarı | Gönderim sonucu ekranda gösterilir |
| IV Değeri | Gönderim sonucu ekranda gösterilir |
| Kendi Private Key'im | Adım 1'de üretilen, yalnızca alıcıda saklanan key |

Backend şu adımları uygular:  
1. RSA Private Key ile **AES anahtarını** çözer  
2. AES anahtarı ve IV ile **şifreli mesajı** çözer  
3. Orijinal düz metin ekranda gösterilir  

![Şifre Çözme Ekranı](./resimler/dorduncu.png)

---

## 📁 Proje Yapısı

```
src/
├── services/
│   └── apiService.js        ← Axios ile API iletişimi
├── components/
│   ├── KeyGenerator.jsx     ← RSA anahtar üretici
│   ├── SendMailForm.jsx     ← Şifreli mail gönderme
│   └── DecryptMailForm.jsx  ← Şifre çözme
├── App.jsx                  ← Sekmeli ana kapsayıcı
└── App.css                  ← Tasarım sistemi
```

---

## ⚙️ Kurulum ve Çalıştırma

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

> Backend URL'i değiştirmek için `src/services/apiService.js` içindeki `BASE_URL` sabitini güncelleyin.

---

*Kriptografi Dersi Final Projesi — Hibrit Şifreleme (RSA + AES)*

