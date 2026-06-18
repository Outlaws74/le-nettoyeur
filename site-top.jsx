// Nav, Hero, Stats, Services
(() => {
const { Button, Badge, MonoLabel, StatBlock, ServiceCard } = window.LN_NS;

function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(function() {
    function onScroll() { setScrolled(window.scrollY > 20); }
    window.addEventListener('scroll', onScroll);
    return function() { window.removeEventListener('scroll', onScroll); };
  }, []);

  var links = [['Services','#services'],['Tarifs','#tarifs'],['Zone','#zone'],['FAQ','#faq']];

  function close() { setOpen(false); document.body.style.overflow = ''; }
  function openMenu() { setOpen(true); document.body.style.overflow = 'hidden'; }

  return (
    <div style={{ position: 'relative' }}>
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: scrolled ? 'rgba(10,10,10,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
        transition: 'background 0.3s, border-color 0.3s',
      }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '14px var(--section-pad-x)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
          <a href="#top" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="logo.png" alt="Le Nettoyeur" style={{ height: '52px', width: 'auto', display: 'block' }} />
          </a>
          <nav style={{ display: 'flex', gap: '36px' }} className="ln-navlinks">
            {links.map(function(item) {
              return (
                <a key={item[1]} href={item[1]} style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.875rem', color: 'var(--text-muted)', textDecoration: 'none', letterSpacing: '0.02em' }}>{item[0]}</a>
              );
            })}
          </nav>
          <a href="https://wa.me/33619824828?text=Bonjour%2C%20je%20souhaite%20r%C3%A9server%20une%20prestation." target="_blank" rel="noopener noreferrer" className="ln-nav-cta-desktop" style={{
            display: 'inline-flex', alignItems: 'center', padding: '10px 20px',
            background: 'var(--accent)', color: 'var(--on-accent)', borderRadius: 'var(--radius-pill)',
            fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none',
          }}>Réserver</a>
          <button className="ln-hamburger" onClick={openMenu}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      {open ? (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 200,
          background: '#0a0a0a',
          display: 'flex', flexDirection: 'column',
          padding: '16px 24px 40px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '48px' }}>
            <img src="logo.png" alt="Le Nettoyeur" style={{ height: '52px', width: 'auto' }} />
            <button onClick={close} style={{ background: 'none', border: '1px solid #333', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {links.map(function(item) {
              return (
                <a key={item[1]} href={item[1]} onClick={close} style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: '2.5rem', lineHeight: 1.2,
                  color: '#fff', textDecoration: 'none',
                  borderBottom: '1px solid #222',
                  padding: '16px 0', display: 'block',
                }}>{item[0]}</a>
              );
            })}
          </nav>
          <a href="https://wa.me/33619824828?text=Bonjour%2C%20je%20souhaite%20r%C3%A9server%20une%20prestation." target="_blank" rel="noopener noreferrer" onClick={close} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            padding: '18px', borderRadius: '50px',
            background: '#25D366', color: '#fff',
            fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1rem',
            textDecoration: 'none', marginTop: '24px',
          }}>
            Réserver sur WhatsApp
          </a>
        </div>
      ) : null}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" style={{ background: 'var(--ln-black)', minHeight: '92vh', display: 'flex', alignItems: 'center' }}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto',
        padding: 'clamp(60px,8vw,120px) var(--section-pad-x)',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(40px,6vw,80px)', alignItems: 'center',
      }} className="ln-hero-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '36px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--text-faint)' }}>Haute-Savoie · 7j/7</span>
          </div>
          <h1 style={{
            margin: '0 0 28px',
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(1.9rem, 7vw, 4.2rem)',
            lineHeight: 1.08, letterSpacing: '-0.025em',
            color: 'var(--text-strong)',
          }}>
            Le nettoyage<br />
            professionnel,<br />
            <span style={{ color: 'var(--accent)' }}>livré chez vous.</span>
          </h1>
          <p style={{ margin: '0 0 44px', fontFamily: 'var(--font-sans)', fontSize: '1rem', lineHeight: 1.75, color: 'var(--text-body)', maxWidth: '380px' }}>
            Automobile, vitres et canapés. Matériel autonome, résultat impeccable. Éligible crédit d'impôt 50%.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#reserver" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
              background: 'var(--accent)', color: 'var(--on-accent)', borderRadius: 'var(--radius-pill)',
              fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.925rem', textDecoration: 'none',
              transition: 'opacity var(--dur-fast)',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Réserver maintenant
            </a>
            <a href="#tarifs" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 26px',
              border: '1px solid var(--border-default)', color: 'var(--text-body)', borderRadius: 'var(--radius-pill)',
              fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.925rem', textDecoration: 'none',
              transition: 'border-color var(--dur-fast), color var(--dur-fast)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--text-muted)'; e.currentTarget.style.color = 'var(--text-strong)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.color = 'var(--text-body)'; }}
            >
              Voir les tarifs
            </a>
          </div>
          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginTop: '40px', paddingTop: '32px', borderTop: '1px solid var(--border-subtle)' }}>
            {[['BadgePercent','Crédit d\'impôt 50%'],['Wrench','Matériel pro autonome']].map(([ic, t]) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: 'var(--text-faint)' }}>
                <Icon name={ic} size={14} color="var(--accent)" />{t}
              </span>
            ))}
          </div>
        </div>
        <div className="ln-hero-photo" style={{ position: 'relative' }}>
          <img src="apres-1.jpg" alt="Intérieur véhicule nettoyé" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', display: 'block', borderRadius: 'var(--radius-lg)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }} />
          <div style={{
            position: 'absolute', bottom: '24px', left: '24px', right: '24px',
            background: 'rgba(10,10,10,0.82)', backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
            padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div>
              <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-strong)' }}>Disponible cette semaine</p>
              <p style={{ margin: '2px 0 0', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>7j/7 · Haute-Savoie</p>
            </div>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#25D366', boxShadow: '0 0 0 3px rgba(37,211,102,0.2)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    ['3', 'Services en 1 prestataire'],
    ['7j/7', 'Week-ends et jours fériés'],
    ['50%', 'Remboursés crédit d\'impôt'],
    ['74', 'Toute la Haute-Savoie'],
  ];
  return (
    <section style={{ background: 'var(--surface-sunken)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--section-pad-x)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="ln-stats-grid">
        {stats.map(([v, l], i) => (
          <div key={i} style={{ padding: 'clamp(28px,3vw,40px) 0', borderRight: i < 3 ? '1px solid var(--border-subtle)' : 'none', paddingLeft: i > 0 ? 'clamp(24px,3vw,40px)' : '0' }}>
            <StatBlock value={v} label={l} accent={i === 2} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const items = [
    { idx: '01', ic: 'Car',     t: 'Nettoyage Automobile', d: 'Intérieur complet, shampoing sièges, désodorisation, traitement cuir. Résultat professionnel à votre domicile.', href: '#tarifs' },
    { idx: '02', ic: 'Grid2x2', t: 'Nettoyage Vitres',     d: 'Maison, appartement, baies vitrées. Sans traces, sans calcaire.',                                             href: '#tarifs-vitres' },
    { idx: '03', ic: 'Sofa',    t: 'Canapé & Tissus',      d: 'Injection-extraction professionnelle. Canapé, matelas, tapis. Élimine 99% des acariens.',                        href: '#tarifs-canape' },
  ];
  return (
    <Section id="services">
      <Reveal>
        <div style={{ marginBottom: '56px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--text-faint)' }}>Services</span>
          </div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 3rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--text-strong)', maxWidth: '500px' }}>Trois métiers, un seul prestataire</h2>
        </div>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--border-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }} className="ln-services-grid">
        {items.map(({ idx, ic, t, d, href }, i) => (
          <Reveal key={idx} delay={i * 80}>
            <a href={href} style={{ display: 'block', padding: 'clamp(28px,3vw,40px)', background: 'var(--ln-black)', textDecoration: 'none', transition: 'background var(--dur-fast)', position: 'relative', height: '100%' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-raised)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--ln-black)'}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-faint)', letterSpacing: '0.1em' }}>{idx}</span>
                <span style={{ color: 'var(--accent)' }}><Icon name={ic} size={22} /></span>
              </div>
              <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-strong)' }}>{t}</h3>
              <p style={{ margin: '0 0 24px', fontFamily: 'var(--font-sans)', fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--text-body)' }}>{d}</p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.82rem', color: 'var(--accent)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-pill)', padding: '7px 16px' }}>Voir les formules →</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

Object.assign(window, { Nav, Hero, Stats, Services });
})();
