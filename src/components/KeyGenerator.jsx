import { useState } from "react";
import { generateKeys } from "../services/apiService";

/**
 * KeyGenerator bileşeni:
 * Butona tıklandığında backend'den RSA anahtar çifti üretir
 * ve kullanıcıya kopyalanabilir şekilde gösterir.
 */
function KeyGenerator() {
  const [keys, setKeys] = useState(null); // Üretilen anahtar çifti
  const [loading, setLoading] = useState(false); // Yükleme durumu
  const [error, setError] = useState(""); // Hata mesajı
  const [copied, setCopied] = useState(""); // Hangi alan kopyalandı

  // API'den anahtar üretme isteği gönderir
  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setKeys(null);
    try {
      const res = await generateKeys();
      setKeys(res.data);
    } catch (err) {
      setError(
        "Anahtar üretilemedi: " +
          (err.response?.data?.message || err.message || "Bilinmeyen hata"),
      );
    } finally {
      setLoading(false);
    }
  };

  // Belirtilen metni panoya kopyalar ve kullanıcıya geri bildirim verir
  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setError("Panoya kopyalanamadı.");
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🔑</span>
        <div>
          <h2>RSA Anahtar Üretici</h2>
          <p className="description">
            Hibrit şifreleme için yeni bir RSA anahtar çifti üretin. Public
            Key'i alıcıyla paylaşın, Private Key'i saklayın.
          </p>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="btn-primary"
      >
        {loading ? (
          <>
            <span className="spinner" /> Üretiliyor...
          </>
        ) : (
          "⚡ Yeni Anahtar Çifti Üret"
        )}
      </button>

      {/* Hata mesajı */}
      {error && <div className="alert-error">{error}</div>}

      {/* Üretilen anahtarlar */}
      {keys && (
        <div className="key-container">
          {[
            { label: "Public Key", icon: "🔓", value: keys.publicKey },
            { label: "Private Key", icon: "🔒", value: keys.privateKey },
          ].map(({ label, icon, value }) => (
            <div className="key-block" key={label}>
              <div className="key-header">
                <span className="key-label">
                  {icon} {label}
                </span>
                <button
                  onClick={() => copyToClipboard(value, label)}
                  className={`btn-copy ${copied === label ? "copied" : ""}`}
                >
                  {copied === label ? "✓ Kopyalandı" : "Kopyala"}
                </button>
              </div>
              <textarea
                readOnly
                value={value}
                rows={6}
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

export default KeyGenerator;
