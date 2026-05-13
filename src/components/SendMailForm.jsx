import { useState } from "react";
import { sendEncryptedMail } from "../services/apiService";

// Formun başlangıç (boş) durumu
const INITIAL_FORM = {
  toEmail: "",
  subject: "",
  plainTextBody: "",
  receiverPublicKey: "",
};

/**
 * SendMailForm bileşeni:
 * Kullanıcının alıcı bilgilerini ve mesajı girerek
 * hibrit şifreleme (RSA + AES) ile mail göndermesini sağlar.
 * Başarılı gönderimde şifreli verileri ekranda gösterir.
 */
function SendMailForm() {
  const [form, setForm] = useState(INITIAL_FORM); // Form alanları
  const [result, setResult] = useState(null); // API'den dönen şifreli veriler
  const [loading, setLoading] = useState(false); // Gönderim durumu
  const [error, setError] = useState(""); // Hata mesajı
  const [copied, setCopied] = useState(""); // Kopyalanan alan etiketi

  // Input veya textarea değişikliğinde ilgili form alanını günceller
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Form gönderildiğinde API isteği yapar
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await sendEncryptedMail(form);
      setResult(res.data);
    } catch (err) {
      setError(
        "Mail gönderilemedi: " +
          (err.response?.data?.message || err.message || "Sunucu hatası"),
      );
    } finally {
      setLoading(false);
    }
  };

  // Metni panoya kopyalar
  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setError("Panoya kopyalanamadı.");
    }
  };

  // Başarılı gönderim sonrası gösterilecek alanlar
  const resultFields = [
    { label: "Şifreli Mesaj (EncryptedBody)", key: "encryptedBody", rows: 4 },
    {
      label: "Şifreli AES Anahtarı (EncryptedAesKey)",
      key: "encryptedAesKey",
      rows: 3,
    },
    { label: "IV Değeri", key: "iv", rows: 2 },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">✉️</span>
        <div>
          <h2>Şifreli Mail Gönder</h2>
          <p className="description">
            Alıcının Public Key'i ile mesajınızı hibrit şifreleme (RSA + AES)
            kullanarak güvenli biçimde gönderin.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {/* Alıcı e-posta adresi */}
        <div className="form-group">
          <label htmlFor="toEmail">Alıcı E-posta Adresi</label>
          <input
            id="toEmail"
            type="email"
            name="toEmail"
            value={form.toEmail}
            onChange={handleChange}
            placeholder="ornek@email.com"
            required
          />
        </div>

        {/* Mail konusu */}
        <div className="form-group">
          <label htmlFor="subject">Konu</label>
          <input
            id="subject"
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Mail konusunu girin..."
            required
          />
        </div>

        {/* Açık metin mesaj */}
        <div className="form-group">
          <label htmlFor="plainTextBody">Mesaj (Açık Metin)</label>
          <textarea
            id="plainTextBody"
            name="plainTextBody"
            value={form.plainTextBody}
            onChange={handleChange}
            placeholder="Göndermek istediğiniz mesajı buraya yazın..."
            rows={4}
            required
          />
        </div>

        {/* Alıcının RSA Public Key'i */}
        <div className="form-group">
          <label htmlFor="receiverPublicKey">Alıcının RSA Public Key'i</label>
          <textarea
            id="receiverPublicKey"
            name="receiverPublicKey"
            value={form.receiverPublicKey}
            onChange={handleChange}
            placeholder="Alıcının public key'ini buraya yapıştırın (PEM formatı)..."
            rows={5}
            required
            spellCheck={false}
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? (
            <>
              <span className="spinner" /> Şifreleniyor ve Gönderiliyor...
            </>
          ) : (
            "🔐 Şifrele & Gönder"
          )}
        </button>
      </form>

      {/* Hata mesajı */}
      {error && <div className="alert-error">{error}</div>}

      {/* Başarılı gönderim sonucu — şifreli değerler */}
      {result && (
        <div className="result-container">
          <div className="result-badge">✅ Mail başarıyla gönderildi!</div>
          <p className="result-hint">
            Aşağıdaki değerleri alıcıyla paylaşın. Alıcı, kendi Private Key'i
            ile mesajı çözebilecek.
          </p>
          {resultFields.map(({ label, key, rows }) => (
            <div className="result-block" key={key}>
              <div className="key-header">
                <span className="key-label">{label}</span>
                <button
                  onClick={() => copyToClipboard(result[key] ?? "", label)}
                  className={`btn-copy ${copied === label ? "copied" : ""}`}
                >
                  {copied === label ? "✓ Kopyalandı" : "Kopyala"}
                </button>
              </div>
              <textarea
                readOnly
                value={result[key] ?? ""}
                rows={rows}
                className="key-textarea"
                spellCheck={false}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SendMailForm;
