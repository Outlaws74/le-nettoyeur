// Shared helpers for the Le Nettoyeur website UI kit.
const NS = window.LeNettoyeurDesignSystem_8fc767;

// Lucide icon renderer
function Icon({ name, size = 24, stroke = 1.75, color = 'currentColor', style = {} }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide && window.lucide[name]) {
      ref.current.innerHTML = '';
      const n = window.lucide.createElement(window.lucide[name]);
      n.setAttribute('width', size); n.setAttribute('height', size);
      n.setAttribute('stroke-width', stroke); n.setAttribute('stroke', color);
      ref.current.appendChild(n);
    }
  }, [name, size]);
  return <span ref={ref} style={{ display: 'inline-flex', ...style }} />;
}

// Section wrapper with consistent rhythm
function Section({ id, tone = 'dark', children, style = {}, innerStyle = {} }) {
  const bg = tone === 'light' ? 'var(--surface-light)' : tone === 'raised' ? 'var(--surface-sunken)' : 'var(--ln-black)';
  return (
    <section id={id} style={{ background: bg, padding: 'var(--section-pad-y) var(--section-pad-x)', ...style }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', ...innerStyle }}>{children}</div>
    </section>
  );
}

// Photo placeholder — honest, on-brand (no fake imagery)
function Photo({ label = 'Visuel', ratio = '16 / 10', icon = 'Camera', style = {}, accent = false }) {
  return (
    <div style={{
      position: 'relative', aspectRatio: ratio, width: '100%',
      background: 'radial-gradient(120% 120% at 70% 0%, #232323 0%, #121212 55%, #0c0c0c 100%)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '12px', ...style,
    }}>
      <span style={{
        width: '52px', height: '52px', borderRadius: '50%',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: accent ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
        color: accent ? 'var(--on-accent)' : 'var(--text-muted)',
      }}><Icon name={icon} size={22} /></span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--text-faint)' }}>[ {label} ]</span>
      {accent ? <span style={{ position: 'absolute', top: 0, right: 0, width: '40px', height: '40px', background: 'var(--accent)', clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} /> : null}
    </div>
  );
}

// Reveal-on-scroll: base state is VISIBLE; JS arms the hidden state then reveals,
// so content can never get stuck invisible if the observer doesn't fire.
function Reveal({ children, delay = 0, style = {} }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    el.classList.add('ln-reveal');
    const reveal = () => el.classList.add('is-visible');
    if (el.getBoundingClientRect().top < window.innerHeight + 40) { requestAnimationFrame(reveal); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { reveal(); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    const t = setTimeout(reveal, 1400);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</div>;
}

Object.assign(window, { LN_NS: NS, Icon, Section, Photo, Reveal });
