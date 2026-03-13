import { useState } from 'react';

const clients = [
  {
    name: 'PSG Glass & Aluminium',
    service: 'Website, digital & social media management · ZW & SA',
    icon: '🏢',
    id: 'psg',
  },
  {
    name: 'Cruzy Projects',
    service: 'Online presence & digital support · Cape Town',
    icon: '🏗️',
    id: 'cruzy',
  },
  {
    name: 'Kaybee Construction',
    service: 'Website & digital administration · Bulawayo',
    icon: '🏘️',
    id: 'kaybee',
  },
  {
    name: 'Mviyo Technologies',
    service: 'Software development & branding',
    icon: '💻',
    id: 'mviyo',
  },
];

function ClientCard({ client }) {
  const [logo, setLogo] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setLogo(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="client-card reveal">
      <div
        className="client-logo-area"
        onClick={() => document.getElementById(`up-${client.id}`)?.click()}
      >
        <span className="default-icon">{client.icon}</span>
        <div className="upload-hint">
          <span>📷</span>
          <span>Upload Logo</span>
        </div>
        <img src={logo ?? ''} alt={`${client.name} logo`} style={{ display: logo ? 'block' : 'none' }} />
      </div>
      <input
        id={`up-${client.id}`}
        type="file"
        className="upload-input"
        accept="image/*"
        onChange={handleFileChange}
      />
      <div className="client-name">{client.name}</div>
      <div className="client-service">{client.service}</div>
    </div>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="section-wrap">
      <div className="container">
        <div className="section-label reveal">Portfolio</div>
        <h2 className="section-title reveal">
          Clients &amp; <span className="g">Organisations</span>
        </h2>
        <p className="reveal" style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '2rem' }}>
          Click the logo circles to upload client logos 📷
        </p>
        <div className="clients-grid">
          {clients.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
