// Pricing tabs (Auto / Vitres / Canapé), Crédit d'impôt, Process
(() => {
const { MonoLabel, Card, PriceCard } = window.LN_NS;

const WA = '33619824828';
const wa = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

// ─── Bouton WhatsApp partagé ──────────────────────────────────────────────────

function WaButton({ msg, label = 'Réserver sur WhatsApp', primary = false }) {
  return (
    <a href={wa(msg)} target="_blank" rel="noopener noreferrer" style={{
      display: 'inline-flex', alignItems: 'center', gap: '10px',
      padding: primary ? '14px 28px' : '12px 22px',
      borderRadius: 'var(--radius-pill)', textDecoration: 'none',
      background: primary ? '#25D366' : 'transparent',
      border: primary ? 'none' : '1px solid var(--border-default)',
      color: primary ? '#fff' : 'var(--text-body)',
      fontFamily: 'var(--font-sans)', fontWeight: 600,
      fontSize: primary ? '0.925rem' : '0.85rem',
      transition: 'opacity var(--dur-fast)',
    }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >
      <svg width={primary ? 18 : 15} height={primary ? 18 : 15} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {label}
    </a>
  );
}

// ─── Sélecteur véhicule ───────────────────────────────────────────────────────

const VEHICLES = [
  { key: 'citadine',  label: 'Citadine',  ex: 'Clio, 208, C3' },
  { key: 'berline',   label: 'Berline',   ex: 'A4, Classe C, 508' },
  { key: 'suv',       label: 'SUV / 4x4', ex: '3008, Tiguan, GLC' },
  { key: 'monospace', label: 'Monospace', ex: 'Espace, Zafira' },
];

const AUTO_PRICES = {
  essentiel: { citadine: '49€', berline: '69€', suv: '89€',  monospace: '99€'  },
  premium:   { citadine: '79€', berline: '99€', suv: '119€', monospace: '139€' },
  cuir:      { citadine: '89€', berline: '109€',suv: '129€', monospace: '149€' },
};

function VehicleSelector({ selected, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}>
      {VEHICLES.map(({ key, label, ex }) => {
        const active = selected === key;
        return (
          <button key={key} onClick={() => onChange(key)} title={ex} style={{
            padding: '8px 18px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
            border: `1px solid ${active ? 'var(--accent)' : 'var(--border-default)'}`,
            background: active ? 'var(--accent)' : 'transparent',
            color: active ? 'var(--on-accent)' : 'var(--text-muted)',
            fontFamily: 'var(--font-sans)', fontWeight: active ? 600 : 400, fontSize: '0.875rem',
            transition: 'all var(--dur-fast) var(--ease-out)',
          }}>{label}</button>
        );
      })}
      <span style={{ alignSelf: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        ex : {VEHICLES.find(v => v.key === selected)?.ex}
      </span>
    </div>
  );
}

// ─── Onglet Auto ──────────────────────────────────────────────────────────────

function AutoTab() {
  const [vehicle, setVehicle] = React.useState('citadine');
  const vLabel = VEHICLES.find(v => v.key === vehicle).label;

  const formulas = [
    { key: 'essentiel', name: 'Essentiel',      subtitle: 'Intérieur de base',  duration: '1h30 · 2h',   featured: false,
      features: ['Aspiration complète', 'Plastiques & tableau de bord', 'Vitres intérieures', 'Tapis à la main'] },
    { key: 'premium',   name: 'Premium',         subtitle: 'Intérieur complet',  duration: '2h30 · 3h30', featured: true,
      features: ['Tout Essentiel', 'Shampoing sièges & moquette', 'Extraction humide', 'Désodorisation incluse'] },
    { key: 'cuir',      name: 'Traitement Cuir', subtitle: 'Protection longue durée', duration: '2h · 3h', featured: false,
      features: ['Nettoyage doux adapté cuir', 'Nourrissage & hydratation', 'Protection longue durée'] },
  ];

  const options = [
    ["Poils d'animaux", "+39€"],
    ["Désodorisation renforcée", "+19€"],
    ["Protection cuir & plastiques", "+25€"],
    ["Coffre & rangements", "+15€"],
  ];

  return (
    <div>
      <VehicleSelector selected={vehicle} onChange={setVehicle} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignItems: 'start' }} className="ln-services-grid">
        {formulas.map(({ key, name, subtitle, duration, features, featured }, i) => {
          const price = AUTO_PRICES[key][vehicle];
          const msg = `Bonjour, je suis intéressé par la formule *${name}* pour ma ${vLabel} (${price}). Quelles sont vos disponibilités ?`;
          const cta = <WaButton msg={msg} label="Réserver" primary={featured} />;
          return (
            <Reveal key={`${key}-${vehicle}`} delay={i * 70}>
              <PriceCard name={name} subtitle={subtitle} featured={featured}
                duration={duration} features={features} price={price} cta={cta} />
            </Reveal>
          );
        })}
      </div>
      <Reveal>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-faint)', marginRight: '4px' }}>Options</span>
          {options.map(([t, p], i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border-subtle)', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {t} <b style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{p}</b>
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

// ─── Onglet Vitres ────────────────────────────────────────────────────────────

function PriceLine({ label, price, accent }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--text-body)' }}>{label}</span>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: accent ? 'var(--accent)' : 'var(--text-strong)' }}>{price}</span>
    </div>
  );
}

function VitresTab() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="ln-stats-grid">
      <Reveal>
        <Card pad="lg" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ color: 'var(--accent)' }}><Icon name="Home" size={20} /></span>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-strong)' }}>Maison & Appartement</h3>
          </div>
          <PriceLine label="Studio / T2 (≤6 fenêtres)" price="49€" />
          <PriceLine label="Appartement T3/T4 (6-12)" price="75€" />
          <PriceLine label="Grande maison / Villa (12+)" price="110€" />
          <PriceLine label="Baie vitrée simple (1 face)" price="25€" />
          <PriceLine label="Baie complète (2 faces + rails)" price="39€" />
          <PriceLine label="Pack 2 baies vitrées" price="65€" accent />
          <PriceLine label="Véranda (≤10m²)" price="79€" />
          <div style={{ marginTop: '24px' }}>
            <WaButton msg="Bonjour, je suis intéressé par un nettoyage de vitres pour ma maison/appartement. Quelles sont vos disponibilités ?" label="Demander un devis" />
          </div>
        </Card>
      </Reveal>
      <Reveal delay={100}>
        <Card pad="lg" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ color: 'var(--accent)' }}><Icon name="Car" size={20} /></span>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-strong)' }}>Vitres Automobile</h3>
          </div>
          <PriceLine label="Citadine" price="29€" />
          <PriceLine label="Berline" price="35€" />
          <PriceLine label="SUV / 4x4" price="39€" />
          <PriceLine label="Monospace / Utilitaire" price="45€" />
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
            <p style={{ margin: '0 0 16px', fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'var(--text-faint)' }}>Options disponibles</p>
            {[["Hydrophobe maison", "+20€"], ["Anti-calcaire renforcé", "+15€"]].map(([t, p], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t}</span>
                <b style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{p}</b>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '24px' }}>
            <WaButton msg="Bonjour, je suis intéressé par un traitement vitres pour mon véhicule. Quelles sont vos disponibilités ?" label="Demander un devis" />
          </div>
        </Card>
      </Reveal>
    </div>
  );
}

// ─── Onglet Canapé ────────────────────────────────────────────────────────────

function CanapeTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="ln-stats-grid">
        <Reveal>
          <Card pad="lg" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ color: 'var(--accent)' }}><Icon name="Sofa" size={20} /></span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-strong)' }}>Canapé Tissu</h3>
            </div>
            <PriceLine label="Fauteuil" price="39€" />
            <PriceLine label="2 places" price="69€" />
            <PriceLine label="3 places" price="89€" accent />
            <PriceLine label="Canapé d'angle" price="129€" />
            <PriceLine label="Convertible" price="139€" />
            <div style={{ marginTop: '24px' }}>
              <WaButton msg="Bonjour, je suis intéressé par le nettoyage d'un canapé tissu. Quelles sont vos disponibilités ?" label="Demander un devis" />
            </div>
          </Card>
        </Reveal>
        <Reveal delay={90}>
          <Card pad="lg" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ color: 'var(--accent)' }}><Icon name="Sofa" size={20} /></span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-strong)' }}>Canapé Cuir</h3>
            </div>
            <PriceLine label="Fauteuil cuir" price="49€" />
            <PriceLine label="2 places cuir" price="79€" />
            <PriceLine label="3 places cuir" price="99€" accent />
            <PriceLine label="Angle cuir" price="149€" />
            <div style={{ marginTop: '24px' }}>
              <WaButton msg="Bonjour, je suis intéressé par le nettoyage d'un canapé cuir. Quelles sont vos disponibilités ?" label="Demander un devis" />
            </div>
          </Card>
        </Reveal>
      </div>
      <Reveal delay={160}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="ln-stats-grid">
          <Card pad="md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border-subtle)' }}>
            <div style={{ background: 'var(--surface-raised)', padding: '20px' }}>
              <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-faint)' }}>Matelas</p>
              {[["1 pers. (90cm)", "49€"], ["2 pers. (140/160)", "65€"], ["King Size (180+)", "79€"]].map(([l, p], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{l}</span>
                  <b style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-strong)' }}>{p}</b>
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--surface-raised)', padding: '20px' }}>
              <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-faint)' }}>Tapis</p>
              {[["Petit (<2m²)", "29€"], ["Standard (2-4m²)", "49€"], ["Grand (4m²+)", "69€"]].map(([l, p], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{l}</span>
                  <b style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-strong)' }}>{p}</b>
                </div>
              ))}
            </div>
          </Card>
          <Card pad="md" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-faint)' }}>Options canapé & tissus</p>
              {[["Anti-acariens renforcé", "+15€"], ["Imperméabilisation", "+20€"], ["Désodorisation", "+19€"], ["Poils d'animaux", "+29€"], ["Taches incrustées", "+15€"]].map(([t, p], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t}</span>
                  <b style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>{p}</b>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px' }}>
              <WaButton msg="Bonjour, je suis intéressé par un nettoyage de matelas ou tapis. Quelles sont vos disponibilités ?" label="Demander un devis" />
            </div>
          </Card>
        </div>
      </Reveal>
    </div>
  );
}

// ─── Tabs principal ───────────────────────────────────────────────────────────

const TABS = [
  { key: 'auto',   label: 'Automobile',     icon: 'Car'     },
  { key: 'vitres', label: 'Vitres',         icon: 'Grid2x2' },
  { key: 'canape', label: 'Canapé & Tissus',icon: 'Sofa'    },
];

function PricingTabs() {
  const getTabFromHash = () => {
    const h = window.location.hash;
    if (h === '#tarifs-vitres') return 'vitres';
    if (h === '#tarifs-canape') return 'canape';
    return 'auto';
  };
  const [active, setActive] = React.useState(getTabFromHash);
  React.useEffect(() => {
    const onHash = () => setActive(getTabFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <Section id="tarifs">
      <span id="tarifs-vitres" style={{ visibility: 'hidden', display: 'block', height: 0 }} />
      <span id="tarifs-canape" style={{ visibility: 'hidden', display: 'block', height: 0 }} />
      <Reveal>
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--text-faint)' }}>Tarifs</span>
          </div>
          <h2 style={{ margin: '0 0 36px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 3rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Choisissez votre service</h2>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)', overflowX: 'auto', overflowY: 'hidden', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {TABS.map(({ key, label, icon }) => {
              const isActive = active === key;
              return (
                <button key={key} onClick={() => setActive(key)} style={{
                  display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0,
                  padding: '14px 20px', background: 'transparent', cursor: 'pointer',
                  border: 'none',
                  borderBottom: `2px solid ${isActive ? 'var(--accent)' : 'transparent'}`,
                  marginBottom: '-1px',
                  color: isActive ? 'var(--text-strong)' : 'var(--text-faint)',
                  fontFamily: 'var(--font-sans)', fontWeight: isActive ? 600 : 400, fontSize: '0.875rem',
                  whiteSpace: 'nowrap',
                  transition: 'color var(--dur-fast), border-color var(--dur-fast)',
                }}>
                  <Icon name={icon} size={16} color={isActive ? 'var(--accent)' : 'currentColor'} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>
      {active === 'auto'   && <AutoTab   key="auto"   />}
      {active === 'vitres' && <VitresTab key="vitres" />}
      {active === 'canape' && <CanapeTab key="canape" />}
    </Section>
  );
}

// ─── Crédit d'impôt ───────────────────────────────────────────────────────────

function CreditImpot() {
  return (
    <section style={{ background: 'var(--accent)', padding: 'var(--section-pad-y) var(--section-pad-x)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 'clamp(32px,5vw,80px)', alignItems: 'center' }} className="ln-hero-grid">
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
            <span style={{ width: '28px', height: '1px', background: 'rgba(10,10,10,0.3)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(10,10,10,0.5)' }}>Service à la personne</span>
          </div>
          <h2 style={{ margin: '0 0 18px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 3.2rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--ln-black)' }}>Vos prestations remboursées à 50%</h2>
          <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: '1rem', lineHeight: 1.7, color: 'rgba(10,10,10,0.7)', maxWidth: '480px' }}>
            Toutes nos prestations sont éligibles au crédit d'impôt service à la personne. Une prestation à 99€ vous revient réellement à 49,50€.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div style={{ background: 'var(--ln-black)', borderRadius: 'var(--radius-lg)', padding: '32px', boxShadow: '0 24px 60px rgba(0,0,0,0.3)' }}>
            {[['Prestation', '99€', 'var(--text-body)'], ['Crédit d\'impôt (50%)', '−49,50€', 'var(--accent)']].map(([l, v, c], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--text-body)' }}>{l}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: c }}>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '20px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>Votre coût réel</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.5rem', color: 'var(--accent)' }}>49,50€</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Process ─────────────────────────────────────────────────────────────────

function Process() {
  const steps = [
    ['01', 'MessageCircle', 'Contactez sur WhatsApp', 'Décrivez votre besoin en quelques mots. Réponse rapide avec disponibilités et devis précis.'],
    ['02', 'Truck',         'Le Nettoyeur se déplace', 'Il arrive avec tout son matériel professionnel autonome. Zéro contrainte côté client.'],
    ['03', 'Sparkles',      'Résultat garanti',        'Impeccable ou on recommence. Règlement sur place une fois satisfait.'],
  ];
  return (
    <Section id="process" tone="raised">
      <Reveal>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
          <span style={{ width: '28px', height: '1px', background: 'var(--accent)', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--text-faint)' }}>Comment ça marche</span>
        </div>
        <h2 style={{ margin: '0 0 56px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 3rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Réserver, c'est simple</h2>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--border-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }} className="ln-services-grid">
        {steps.map(([n, ic, t, d], i) => (
          <Reveal key={n} delay={i * 100}>
            <div style={{ padding: 'clamp(28px,3vw,40px)', background: 'var(--ln-black)', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-faint)', letterSpacing: '0.1em' }}>{n}</span>
                <span style={{ color: 'var(--accent)' }}><Icon name={ic} size={22} /></span>
              </div>
              <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-strong)' }}>{t}</h3>
              <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--text-body)' }}>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ─── Avant / Après ───────────────────────────────────────────────────────────

function AvantApres() {
  const pairs = [
    { avant: 'avant-1.jpg', apres: 'apres-1.jpg', label: 'Sol & tapis · Dacia Spring' },
    { avant: 'avant-2.jpg', apres: 'apres-2.jpg', label: 'Banquette arrière · Dacia Spring' },
    { avant: 'avant-3.jpg', apres: 'apres-3.jpg', label: 'Banquette arrière · BMW Série 5' },
  ];
  return (
    <Section id="avant-apres">
      <Reveal>
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--text-faint)' }}>Résultats réels</span>
          </div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 3rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Avant / Après</h2>
        </div>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="ln-services-grid">
        {pairs.map(function(pair, i) {
          return (
            <Reveal key={i} delay={i * 80}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                  <div style={{ position: 'relative' }}>
                    <img src={pair.avant} alt="Avant" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
                    <span style={{ position: 'absolute', top: '8px', left: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#fff', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', padding: '3px 7px', borderRadius: '4px' }}>Avant</span>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <img src={pair.apres} alt="Après" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
                    <span style={{ position: 'absolute', top: '8px', left: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--on-accent)', background: 'var(--accent)', padding: '3px 7px', borderRadius: '4px' }}>Après</span>
                  </div>
                </div>
                <div style={{ padding: '12px 16px', background: 'var(--surface-raised)', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{pair.label}</span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

Object.assign(window, { PricingTabs, CreditImpot, Process, AvantApres });
})();
