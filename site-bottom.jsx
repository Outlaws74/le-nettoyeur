// Zone, Testimonials, FAQ, Booking + CTA, Footer, WhatsApp
(() => {
const { Badge, MonoLabel, Card, Testimonial, FaqItem } = window.LN_NS;

function Zone() {
  const sectors = [
    ['Annecy & agglo', 'Seynod · Cran-Gevrier · Meythet', 'Forte'],
    ['Genevois', 'Annemasse · Gaillard · Saint-Julien', 'Forte'],
    ['Lac Léman', 'Évian · Thonon · Douvaine', 'Forte'],
    ['Vallée de l\'Arve', 'Cluses · Bonneville · Sallanches', 'Moyenne'],
    ['Mont-Blanc', 'Chamonix · Megève · Sallanches', 'Moyenne'],
    ['Stations de ski', 'Les Gets · Morzine · Avoriaz', 'Saisonnier'],
  ];
  const tone = (p) => p === 'Forte' ? 'var(--accent)' : p === 'Moyenne' ? 'var(--text-body)' : 'var(--text-faint)';
  return (
    <Section id="zone">
      <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'center' }} className="ln-hero-grid">
        <Reveal>
          <MonoLabel accent>Zone d'intervention</MonoLabel>
          <h2 style={{ margin: '14px 0 18px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--fs-display-lg)', lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Haute-Savoie · Tout le 74</h2>
          <p style={{ margin: '0 0 24px', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-lead)', lineHeight: 1.5, color: 'var(--text-body)', maxWidth: '460px' }}>
            Déplacement inclus dans un rayon de 20–25 km. Au-delà, un léger supplément kilométrique s'applique.
          </p>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=5.85%2C45.65%2C7.15%2C46.45&layer=mapnik&marker=46.0613%2C6.5806"
              style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
              title="Zone d'intervention Haute-Savoie 74"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border-subtle)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }} className="ln-stats-grid">
            {sectors.map(([t, d, p], i) => (
              <div key={i} style={{ background: 'var(--surface-raised)', padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-strong)' }}>{t}</span>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: tone(p) }} />
                </div>
                <p style={{ margin: '0 0 10px', fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{d}</p>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: tone(p) }}>{p}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Testimonials() {
  const data = [
    [5, "Résultat bluffant, ma voiture est comme neuve. Ponctuel, soigné, et zéro déplacement pour moi.", 'Sophie M.', 'Annecy · Premium SUV'],
    [5, "Canapé d'angle en tissu sauvé ! Les taches ont disparu, et l'odeur de neuf est revenue.", 'Thomas R.', 'Thonon · Canapé 3 places'],
    [5, "Vitres et baies impeccables, sans une trace. Je reprends rendez-vous chaque trimestre.", 'Camille D.', 'Annemasse · Vitres villa'],
  ];
  return (
    <Section id="avis" tone="raised">
      <Reveal><div style={{ marginBottom: '44px' }}>
        <MonoLabel accent>Avis clients</MonoLabel>
        <h2 style={{ margin: '14px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--fs-display-lg)', lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Ils ont retrouvé le neuf</h2>
      </div></Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="ln-services-grid">
        {data.map(([r, q, n, m], i) => (
          <Reveal key={i} delay={i * 90}><Testimonial rating={r} quote={q} name={n} meta={m} /></Reveal>
        ))}
      </div>
      <Reveal><div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Icon name="Instagram" size={18} color="var(--accent)" />
        <a href="https://instagram.com/lenettoyeur740" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-body)', textDecoration: 'none', letterSpacing: '0.06em' }}>@lenettoyeur740 — voir les avant / après</a>
      </div></Reveal>
    </Section>
  );
}

function Faq() {
  const [open, setOpen] = React.useState(0);
  const qa = [
    ["Dois-je être présent pendant la prestation ?", "Pas nécessairement. Un accès au véhicule ou au logement suffit. Vous recevez une photo du résultat et réglez le solde une fois satisfait."],
    ["Apportez-vous votre propre eau et électricité ?", "Oui. Le matériel est 100% professionnel et autonome — réserve d'eau, batterie et produits inclus. Aucune contrainte côté client."],
    ["Combien de temps dure une prestation ?", "De 1h30 pour un nettoyage Essentiel à 5h30 pour un Complet intérieur + extérieur. La durée estimée est indiquée sur chaque formule."],
    ["Comment fonctionne le crédit d'impôt à 50% ?", "En tant que service à la personne, 50% du montant payé vous est remboursé via votre déclaration. Une prestation à 99€ revient réellement à 49,50€."],
    ["Intervenez-vous le week-end et les jours fériés ?", "Oui, 7j/7 — week-ends et jours fériés compris, sur réservation."],
  ];
  return (
    <Section id="faq">
      <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="ln-hero-grid">
        <Reveal>
          <MonoLabel accent>FAQ</MonoLabel>
          <h2 style={{ margin: '14px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--fs-display-lg)', lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Les questions fréquentes</h2>
        </Reveal>
        <Reveal delay={100}>
          <div>
            {qa.map(([q, a], i) => (
              <FaqItem key={i} question={q} open={open === i} onToggle={(v) => setOpen(v ? i : -1)}>{a}</FaqItem>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function BookingCTA() {
  const WA_LINK = "https://wa.me/33619824828?text=Bonjour%2C%20je%20voudrais%20obtenir%20un%20devis%20pour%20votre%20service%20de%20nettoyage.%20Pourriez-vous%20m%27indiquer%20vos%20disponibilit%C3%A9s%20%3F";

  return (
    <Section id="reserver" tone="raised">
      <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
        <Reveal>
          <Badge variant="solid">Réponse en moins d'1h</Badge>
          <h2 style={{ margin: '20px 0 16px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--fs-display-lg)', lineHeight: 0.98, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>Prêt pour un résultat impeccable ?</h2>
          <p style={{ margin: '0 0 40px', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-lead)', lineHeight: 1.5, color: 'var(--text-body)' }}>
            Décrivez votre besoin sur WhatsApp en quelques mots. Disponibilités et devis précis en moins d'1h. Disponible 7j/7, week-ends et jours fériés compris.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              padding: '18px 36px', borderRadius: 'var(--radius-pill)', textDecoration: 'none',
              background: '#25D366', color: '#fff',
              fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.05rem',
              boxShadow: '0 12px 40px rgba(37,211,102,0.35)',
              transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 18px 48px rgba(37,211,102,0.45)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(37,211,102,0.35)'; }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Écrire sur WhatsApp
            </a>
            <a href="tel:0619824828" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '14px 28px', borderRadius: 'var(--radius-pill)', textDecoration: 'none',
              border: '1px solid var(--border-strong)', color: 'var(--text-strong)',
              fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.95rem',
              transition: 'background var(--dur-fast) var(--ease-out)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-raised)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <Icon name="Phone" size={17} color="var(--accent)" />
              Appeler le 06 19 82 48 28
            </a>
          </div>
          <p style={{ margin: '28px 0 0', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-faint)' }}>
            Disponible 7j/7 · Devis gratuit · Réponse en moins d'1h
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ background: 'var(--ln-black)', borderTop: '1px solid var(--border-subtle)', padding: 'clamp(48px,6vw,72px) var(--section-pad-x) 40px' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: '40px', paddingBottom: '40px', borderBottom: '1px solid var(--border-subtle)' }} className="ln-footer-grid">
          <div>
            <div style={{ marginBottom: '14px' }}>
              <img src="logo.png" alt="Le Nettoyeur" style={{ height: '64px', width: 'auto', display: 'block' }} />
            </div>
            <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px', lineHeight: 1.6 }}>Nettoyage professionnel mobile · Haute-Savoie 74. Auto · Vitres · Canapé & Tissus.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 14px', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-faint)' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[['Services', '#services'], ['Tarifs', '#tarifs'], ['Réservation', '#reserver'], ['FAQ', '#faq']].map(([t, h]) => (
                <li key={h}><a href={h} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'var(--text-body)', textDecoration: 'none' }}>{t}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ margin: '0 0 14px', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-faint)' }}>Contact</h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><a href="tel:0619824828" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'var(--text-strong)', textDecoration: 'none', fontWeight: 600 }}><Icon name="Phone" size={15} color="var(--accent)" />06 19 82 48 28</a></li>
              <li><a href="https://instagram.com/lenettoyeur740" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'var(--text-body)', textDecoration: 'none' }}><Icon name="Instagram" size={15} color="var(--accent)" />@lenettoyeur740</a></li>
              <li><a href="https://wa.me/33619824828?text=Bonjour%2C%20je%20souhaite%20un%20devis%20pour%20votre%20service%20de%20nettoyage." style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'var(--text-body)', textDecoration: 'none' }}><Icon name="MessageCircle" size={15} color="#25D366" />WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div style={{ paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Auto-entrepreneur · Éligible crédit d'impôt services à la personne</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>© 2025 Le Nettoyeur</span>
        </div>
      </div>
    </footer>
  );
}

// Bouton WhatsApp flottant
function WhatsAppButton() {
  const [hovered, setHovered] = React.useState(false);
  return (
    <a
      href="https://wa.me/33619824828?text=Bonjour%2C%20je%20souhaite%20un%20devis%20pour%20votre%20service%20de%20nettoyage."
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'fixed', bottom: '28px', right: '28px', zIndex: 100,
        display: 'flex', alignItems: 'center', gap: '10px',
        background: '#25D366', color: '#fff',
        borderRadius: 'var(--radius-pill)',
        padding: hovered ? '14px 22px 14px 18px' : '14px',
        boxShadow: '0 8px 30px rgba(37,211,102,0.4)',
        textDecoration: 'none',
        transition: 'all var(--dur-base) var(--ease-out)',
        overflow: 'hidden',
        maxWidth: hovered ? '220px' : '52px',
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span style={{
        fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.875rem',
        whiteSpace: 'nowrap', opacity: hovered ? 1 : 0,
        transition: 'opacity var(--dur-base) var(--ease-out)',
      }}>Écrire sur WhatsApp</span>
    </a>
  );
}

Object.assign(window, { Zone, Testimonials, Faq, BookingCTA, Footer, WhatsAppButton });
})();
