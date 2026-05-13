import { useState } from "react";
import KeyGenerator from "./components/KeyGenerator";
import SendMailForm from "./components/SendMailForm";
import DecryptMailForm from "./components/DecryptMailForm";
import "./App.css";

// Sekme tanımları — id, etiket ve simge
const TABS = [
  { id: "keys", label: "Anahtar Uret", icon: "🔑" },
  { id: "send", label: "Mail Gonder", icon: "✉️" },
  { id: "decrypt", label: "Mail Coz", icon: "🔓" },
];

function App() {
  const [activeTab, setActiveTab] = useState("keys");

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <h1>🔐 SifreliMail</h1>
          <p>Hibrit Sifreleme (RSA + AES) ile Guvenli Mail Sistemi</p>
        </div>
      </header>

      <nav className="tab-nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === "keys" && <KeyGenerator />}
        {activeTab === "send" && <SendMailForm />}
        {activeTab === "decrypt" && <DecryptMailForm />}
      </main>

      <footer className="app-footer">
        <p>
          Kriptografi Dersi Final Projesi &mdash; Hibrit Sifreleme (RSA + AES)
        </p>
      </footer>
    </div>
  );
}

export default App;
