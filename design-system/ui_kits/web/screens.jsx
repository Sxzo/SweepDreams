/* Sweep Dreams UI kit — screens. Read primitives + icons from window. */

const SWEEPS = [
  { day: 'Tue', date: 'Apr 14', win: '9 AM – 12 PM', side: 'Even side', soon: true },
  { day: 'Tue', date: 'May 12', win: '9 AM – 12 PM', side: 'Even side', soon: false },
  { day: 'Tue', date: 'Jun 9',  win: '9 AM – 12 PM', side: 'Even side', soon: false },
];

function SiteHeader({ go, current }) {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(244,248,251,0.82)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', height: 68, padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a onClick={() => go('landing')} style={{ cursor: 'pointer' }}><Logo size={22} tone="night" /></a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <a onClick={() => go('landing')} style={{ font: '600 15px/1 var(--font-sans)', color: current === 'landing' ? 'var(--ink-900)' : 'var(--ink-500)', cursor: 'pointer' }}>How it works</a>
          <a onClick={() => go('edit')} style={{ font: '600 15px/1 var(--font-sans)', color: 'var(--ink-500)', cursor: 'pointer' }}>Edit alerts</a>
          <Button variant="primary" size="sm" onClick={() => go('search')}>Find my ward</Button>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', marginTop: 64 }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '28px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <Logo size={18} tone="night" />
        <p style={{ font: '500 13px/1.5 var(--font-sans)', color: 'var(--ink-400)', margin: 0 }}>A free, unofficial neighbor project for Chicago. We only email about sweeping.</p>
      </div>
    </footer>
  );
}

function Eyebrow({ children }) {
  return <div style={{ font: '700 12px/1 var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sky-700)' }}>{children}</div>;
}

/* ---------------- 1. Landing ---------------- */
function Landing({ go, state, set }) {
  const [addr, setAddr] = React.useState(state.address || '');
  const submit = () => { set({ address: addr || '2100 W Belmont Ave' }); go('search'); };
  return (
    <div>
      <SiteHeader go={go} current="landing" />
      <main style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px' }}>
        <section style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 56, alignItems: 'center', padding: '64px 0 48px' }}>
          <div>
            <Eyebrow>Chicago street sweeping · April–November</Eyebrow>
            <h1 style={{ font: '800 60px/1.02 var(--font-sans)', letterSpacing: '-0.035em', color: 'var(--ink-900)', margin: '18px 0 0' }}>
              Sweep dreams,<br />not <span style={{ color: 'var(--sky-500)' }}>tickets.</span>
            </h1>
            <p style={{ font: '400 18px/1.55 var(--font-sans)', color: 'var(--ink-600)', margin: '20px 0 0', maxWidth: 460 }}>
              Tell us your address. We'll email you the night before street sweeping comes down your block — and again the morning of. Move the car, go back to bed.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 28, maxWidth: 480 }}>
              <div style={{ flex: 1 }}>
                <TextField placeholder="Enter your Chicago address" value={addr} onChange={(e) => setAddr(e.target.value)}
                  leadingIcon={<MapPin size={18} />} size="lg" onKeyDown={(e) => e.key === 'Enter' && submit()} />
              </div>
              <Button variant="primary" size="lg" onClick={submit} rightIcon={<ArrowRight size={18} />}>Find my ward</Button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 18 }}>
              <Badge tone="protected" dot>Free forever</Badge>
              <span style={{ font: '500 14px/1 var(--font-sans)', color: 'var(--ink-400)' }}>No account · No spam · Unsubscribe anytime</span>
            </div>
          </div>
          <div><WardMap ward={32} height={400} /></div>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, paddingBottom: 24 }}>
          {[
            { icon: <Search size={22} />, t: 'Find your ward', d: 'We match your address to its ward and street-sweep calendar — no looking up signs.' },
            { icon: <Mail size={22} />, t: 'Add your email', d: 'One field, one click. Confirm once and you\u2019re on the list for the season.' },
            { icon: <Moon size={22} />, t: 'Sleep easy', d: 'A heads-up the night before and the morning of. The car\u2019s moved before signs go up.' },
          ].map((s, i) => (
            <Card key={i} pad={24}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--sky-50)', color: 'var(--sky-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
              <h3 style={{ font: '700 19px/1.2 var(--font-sans)', letterSpacing: '-0.01em', color: 'var(--ink-900)', margin: '16px 0 6px' }}>{s.t}</h3>
              <p style={{ font: '400 15px/1.5 var(--font-sans)', color: 'var(--ink-600)', margin: 0 }}>{s.d}</p>
            </Card>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------- 2. Zone search result ---------------- */
function ZoneSearch({ go, state, set }) {
  return (
    <div>
      <SiteHeader go={go} current="search" />
      <main style={{ maxWidth: 1140, margin: '0 auto', padding: '40px 24px' }}>
        <a onClick={() => go('landing')} style={{ font: '600 14px/1 var(--font-sans)', color: 'var(--ink-500)', cursor: 'pointer' }}>← Back</a>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 32, marginTop: 20, alignItems: 'start' }}>
          <WardMap ward={32} height={460} />
          <Card pad={28}>
            <Eyebrow>Match found</Eyebrow>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0 4px' }}>
              <WardBadge ward={32} size="lg" />
            </div>
            <p style={{ font: '500 15px/1.5 var(--font-sans)', color: 'var(--ink-600)', margin: '8px 0 0', display: 'flex', alignItems: 'center', gap: 7 }}>
              <MapPin size={16} color="var(--ink-400)" /> {state.address || '2100 W Belmont Ave'}
            </p>
            <div style={{ height: 1, background: 'var(--border-subtle)', margin: '22px 0' }} />
            <h3 style={{ font: '700 16px/1 var(--font-sans)', color: 'var(--ink-900)', margin: '0 0 14px' }}>Upcoming sweeps</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {SWEEPS.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: s.soon ? 'var(--red-50)' : 'var(--cloud-100)', borderRadius: 'var(--radius-md)', border: `1px solid ${s.soon ? 'var(--red-100)' : 'var(--border-subtle)'}` }}>
                  <div style={{ textAlign: 'center', minWidth: 44 }}>
                    <div style={{ font: '700 12px/1 var(--font-mono)', color: s.soon ? 'var(--red-500)' : 'var(--ink-400)', textTransform: 'uppercase' }}>{s.day}</div>
                    <div style={{ font: '800 18px/1.1 var(--font-sans)', color: 'var(--ink-900)' }}>{s.date.split(' ')[1]}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ font: '600 14px/1.2 var(--font-sans)', color: 'var(--ink-900)' }}>{s.win}</div>
                    <div style={{ font: '500 13px/1.2 var(--font-sans)', color: 'var(--ink-500)' }}>{s.side}</div>
                  </div>
                  {s.soon && <Badge tone="alert">Next up</Badge>}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <Button variant="primary" size="lg" full onClick={() => go('email')} rightIcon={<ArrowRight size={18} />}>Get email alerts for Ward 32</Button>
            </div>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

window.Landing = Landing;
window.ZoneSearch = ZoneSearch;
window.SWEEPS = SWEEPS;
window.Eyebrow = Eyebrow;
window.SiteHeader = SiteHeader;
window.SiteFooter = SiteFooter;
