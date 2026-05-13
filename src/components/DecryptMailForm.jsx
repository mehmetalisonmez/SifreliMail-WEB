import { useState } from "react";
import { decryptMail } from "../services/apiService";

// Formun başlangıç (boş) durumu
const INITIAL_FORM = {
  encryptedBody: "",
  encryptedAesKey: "",
  iv: "",
  receiverPrivateKey: "",
};

/**
 * DecryptMailForm bileşeni:
 * Kullanıcının şifreli mesaj, AES anahtarı, IV ve kendi
 * Private Key'ini girerek orijinal mesaja ulaşmasını sağlar.
 */
function DecryptMailForm() {
  const [form, setForm] = useState(INITIAL_FORM); // Form alanları
  const [decryptedMessage, setDecryptedMessage] = useState(""); // Çözülen mesaj
  const [loading, setLoading] = useState(false); // İstek durumu
  const [error, setError] = useState(""); // Hata mesajı
  const [copied, setCopied] = useState(false); // Kopyalandı mı

  // Input / textarea değişikliklerini form state'ine yansıtır
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Şifre çözme isteği gönderir
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDecryptedMessage("");
    try {
      const res = await decryptMail(form);
      // Backend'in döndürdüğü alana göre esneklik sağlanır
      const plain =
        res.data?.plainText ??
        res.data?.message ??
        res.data?.decryptedBody ??
        JSON.stringify(res.data);
      setDecryptedMessage(plain);
    } catch (err) {
      setError(
        "Şifre çözülemedi: " +
          (err.response?.data?.message || err.message || "Sunucu hatası"),
      );
    } finally {
      setLoading(false);
    }
  };

  // Çözülen mesajı panoya kopyalar
  const copyDecrypted = async () => {
    try {
      await navigator.clipboard.writeText(decryptedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Panoya kopyalanamadı.");
    }
  };

  // Formu ve sonucu sıfırlar
  const handleReset = () => {
    setForm(INITIAL_FORM);
    setDecryptedMessage("");
    setError("");
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🔓</span>
        <div>
          <h2>Şifreli Maili Çöz</h2>
          <p className="description">
            Aldığınız şifreli mail içeriğini, şifreli AES anahtarını ve IV
            değerini Private Key'inizle birlikte girerek orijinal mesaja ulaşın.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {/* Şifreli mesaj içeriği */}
        <div className="form-group">
          <label htmlFor="encryptedBody">Şifreli Mesaj (EncryptedBody)</label>
          <textarea
            id="encryptedBody"
            name="encryptedBody"
            value={form.encryptedBody}
            onChange={handleChange}
            placeholder="AES ile şifrelenmiş mesaj içeriği (Base64)..."
            rows={4}
            required
            spellCheck={false}
          />
        </div>

        {/* RSA ile şifrelenmiş AES anahtarı */}
        <div className="form-group">
          <label htmlFor="encryptedAesKey">
            Şifreli AES Anahtarı (EncryptedAesKey)
          </label>
          <textarea
            id="encryptedAesKey"
            name="encryptedAesKey"
            value={form.encryptedAesKey}
            onChange={handleChange}
            placeholder="RSA ile şifrelenmiş AES anahtarı (Base64)..."
            rows={3}
            required
            spellCheck={false}
          />
        </div>

        {/* Başlatma vektörü (IV) */}
        <div className="form-group">
          <label htmlFor="iv">IV Değeri (Initialization Vector)</label>
          <input
            id="iv"
            type="text"
            name="iv"
            value={form.iv}
            onChange={handleChange}
            placeholder="IV değeri (Base64)..."
            required
            spellCheck={false}
          />
        </div>

        {/* Alıcının özel anahtarı */}
        <div className="form-group">
          <label htmlFor="receiverPrivateKey">Kendi RSA Private Key'im</label>
          <textarea
            id="receiverPrivateKey"
            name="receiverPrivateKey"
            value={form.receiverPrivateKey}
            onChange={handleChange}
            placeholder="Private key'inizi buraya yapıştırın (PEM formatı)..."
            rows={6}
            required
            spellCheck={false}
          />
        </div>

        <div className="btn-row">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? (
              <>
                <span className="spinner" /> Çözülüyor...
              </>
            ) : (
              "🔓 Şifreyi Çöz"
            )}
          </button>
          <button type="button" onClick={handleReset} className="btn-secondary">
            Temizle
          </button>
        </div>
      </form>

      {/* Hata mesajı */}
      {error && <div className="alert-error">{error}</div>}

      {/* Çözülen mesaj */}
      {decryptedMessage && (
        <div className="result-container">
          <div className="result-badge">✅ Şifre başarıyla çözüldü!</div>
          <div className="result-block">
            <div className="key-header">
              <span className="key-label">📄 Orijinal Mesaj</span>
              <button
                onClick={copyDecrypted}
                className={`btn-copy ${copied ? "copied" : ""}`}
              >
                {copied ? "✓ Kopyalandı" : "Kopyala"}
              </button>
            </div>
            {/* Mesaj hem textarea hem p olarak gösterilir */}
            <div className="decrypted-message">
              <p>{decryptedMessage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DecryptMailForm;
