import axios from "axios";

// Backend'in çalıştığı temel URL — gerekirse portunu güncelle
const BASE_URL = "https://localhost:7009";

// Axios instance: tüm isteklere ortak baseURL ve header ekler
const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

/**
 * Yeni bir RSA anahtar çifti üretir.
 * GET /api/Mail/generate-keys
 * @returns {Promise} { publicKey, privateKey }
 */
export const generateKeys = () => api.get("/api/Mail/generate-keys");

/**
 * Verilen alıcı public key ile mesajı şifreleyip mail gönderir.
 * POST /api/Mail/send-encrypted-mail
 * @param {{ toEmail, subject, plainTextBody, receiverPublicKey }} data
 * @returns {Promise} { encryptedBody, encryptedAesKey, iv }
 */
export const sendEncryptedMail = (data) =>
  api.post("/api/Mail/send-encrypted-mail", data);

/**
 * Şifreli mail içeriğini private key ile çözer.
 * POST /api/Mail/decrypt-mail
 * @param {{ encryptedBody, encryptedAesKey, iv, receiverPrivateKey }} data
 * @returns {Promise} { plainText }
 */
export const decryptMail = (data) => api.post("/api/Mail/decrypt-mail", data);
