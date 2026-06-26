/* Sweep Dreams UI kit — screens part 2: email, confirm, confirmation, edit. */

function Centered({ children, go }) {
  return (
    <div>
      <SiteHeader go={go} />
      <main style={{ maxWidth: 560, margin: '0 auto', padding: '56px 24px 0' }}>{children}</main>
      <SiteFooter />
    </div>
  );
}

/* ---------------- 3. Enter email ---------------- */
function EnterEmail({ go, state, set }) {
  const [email, setEmail] = React.useState(state.email || '');
  const [err, setErr] = React.useState('');
  const submit = () => {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setErr('Enter a valid email so we can reach you.'); return; }
    set({ email }); go('confirm');
  };
  return (
    <Centered go={go}>
      <a onClick={() => go('search')} style={{ font: '600 14px/1 var(--font-sans)', color: 'var(--ink-500)', cursor: 'pointer' }}>← Back to schedule</a>
      <Card pad={32} style={{ marginTop: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <WardBadge ward={32} size="md" />
          <Badge tone="sky">Tue · 9–12 · even side</Badge>
        </div>
        <h1 style={{ font: '800 32px/1.08 var(--font-sans)', letterSpacing: '-0.03em', color: 'var(--ink-900)', margin: '0 0 8px' }}>Where should we send your alerts?</h1>
        <p style={{ font: '400 16px/1.55 var(--font-sans)', color: 'var(--ink-600)', margin: '0 0 24px' }}>You'll get an email the night before each sweep, and a nudge the morning of. That's it.</p>
        <TextField label="Email address" type="email" placeholder="you@email.com" value={email}
          onChange={(e) => { setEmail(e.target.value); setErr(''); }} error={err}
          leadingIcon={<Mail size={18} />} size="lg" autoFocus onKeyDown={(e) => e.key === 'Enter' && submit()} />
        <div style={{ marginTop: 20 }}>
          <Button variant="primary" size="lg" full onClick={submit}>Start my sweep alerts</Button>
        </div>
        <p style={{ font: '500 13px/1.5 var(--font-sans)', color: 'var(--ink-400)', margin: '16px 0 0', textAlign: 'center' }}>
          Free, no account. We never share your email or send anything but sweeping reminders.
        </p>
      </Card>
    </Centered>
  );
}

/* ---------------- 4. Confirm email (double opt-in) ---------------- */
function ConfirmEmail({ go, state }) {
  return (
    <Centered go={go}>
      <Card pad={36} style={{ marginTop: 20, textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--sky-50)', color: 'var(--sky-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>
          <Mail size={32} />
        </div>
        <h1 style={{ font: '800 30px/1.1 var(--font-sans)', letterSpacing: '-0.03em', color: 'var(--ink-900)', margin: '0 0 10px' }}>Check your inbox</h1>
        <p style={{ font: '400 16px/1.55 var(--font-sans)', color: 'var(--ink-600)', margin: '0 auto 4px', maxWidth: 380 }}>
          We sent a confirmation link to
        </p>
        <p style={{ font: '700 16px/1.4 var(--font-mono)', color: 'var(--ink-900)', margin: '0 0 24px' }}>{state.email || 'you@email.com'}</p>
        <p style={{ font: '400 15px/1.55 var(--font-sans)', color: 'var(--ink-500)', margin: '0 auto 28px', maxWidth: 400 }}>
          Tap the link to switch on alerts for Ward 32. It keeps the bots out and makes sure we've got the right address.
        </p>
        <Button variant="primary" size="lg" full onClick={() => go('tearing')}>I clicked the link</Button>
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <span style={{ font: '500 14px/1 var(--font-sans)', color: 'var(--ink-400)' }}>Didn't get it?</span>
          <a style={{ font: '600 14px/1 var(--font-sans)', color: 'var(--sky-700)', cursor: 'pointer' }}>Resend email</a>
        </div>
      </Card>
    </Centered>
  );
}

/* ---------------- 4b. Tear loader (the moment) ---------------- */
function TearLoader({ go, state }) {
  const [torn, setTorn] = React.useState(false);
  React.useEffect(() => {
    const t1 = setTimeout(() => setTorn(true), 1100);
    const t2 = setTimeout(() => go('done'), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <div>
      <SiteHeader go={go} />
      <main style={{ maxWidth: 560, margin: '0 auto', padding: '40px 24px', minHeight: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ height: 26, marginBottom: 26, font: '600 15px/1 var(--font-mono)', letterSpacing: '0.04em', color: torn ? 'var(--green-600)' : 'var(--ink-500)', transition: 'color 300ms' }}>
          {torn ? 'No ticket. Ever.' : 'Tearing up your ticket\u2026'}
        </div>
        <TicketTear torn={torn} variant="violation" ward={state.ward || 32} location={state.address || '1833 W Evergreen Ave'} width={320}>
          <div>
            <StarMark size={44} color="var(--gold-400)" style={{ margin: '0 auto 12px' }} />
            <div style={{ font: '800 30px/1.05 var(--font-sans)', letterSpacing: '-0.03em', color: 'var(--ink-900)' }}>You're covered.</div>
          </div>
        </TicketTear>
      </main>
    </div>
  );
}

/* ---------------- 5. Confirmation / success ---------------- */
function Confirmation({ go, state }) {
  return (
    <Centered go={go}>
      <div style={{ textAlign: 'center', marginTop: 4 }}>
        <Badge tone="protected" dot>Confirmed</Badge>
        <h1 style={{ font: '800 36px/1.05 var(--font-sans)', letterSpacing: '-0.03em', color: 'var(--ink-900)', margin: '16px 0 8px' }}>You're all set.</h1>
        <p style={{ font: '400 17px/1.55 var(--font-sans)', color: 'var(--ink-600)', margin: '0 auto 28px', maxWidth: 420 }}>
          Ward {state.ward || 32} is covered. Here's the only street-cleaning notice you'll ever want — keep it.
        </p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
        <TicketStub variant="protected" ward={state.ward || 32} location={state.address || '1833 W Evergreen Ave'} width={340} />
      </div>
      <Banner tone="protected" title="Next sweep: Tuesday, April 14" icon={<CheckCircle size={22} />}>
        We'll email {state.email || 'you'} on Mon Apr 13 at 7 PM, and again Tue at 7 AM.
      </Banner>
      <Card pad={24} style={{ marginTop: 16, marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'var(--sky-50)', color: 'var(--sky-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bell size={20} /></div>
            <div>
              <div style={{ font: '700 15px/1.2 var(--font-sans)', color: 'var(--ink-900)' }}>3 alerts scheduled this season</div>
              <div style={{ font: '500 13px/1.3 var(--font-sans)', color: 'var(--ink-500)' }}>Apr · May · Jun · running through November</div>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => go('edit')} leftIcon={<Pencil size={16} />}>Manage</Button>
        </div>
      </Card>
    </Centered>
  );
}

/* ---------------- 6. Edit sweep alerts ---------------- */
function EditAlerts({ go, state, set }) {
  const [nightBefore, setNB] = React.useState(true);
  const [morningOf, setMO] = React.useState(true);
  const [secondHome, setSH] = React.useState(false);
  return (
    <div>
      <SiteHeader go={go} current="edit" />
      <main style={{ maxWidth: 720, margin: '0 auto', padding: '40px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <Eyebrow>Your sweep alerts</Eyebrow>
            <h1 style={{ font: '800 32px/1.05 var(--font-sans)', letterSpacing: '-0.03em', color: 'var(--ink-900)', margin: '10px 0 0' }}>Manage reminders</h1>
          </div>
          <Badge tone="protected" dot>Active</Badge>
        </div>

        <Card pad={0} style={{ marginTop: 24, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 20, background: 'var(--ink-900)' }}>
            <WardBadge ward={32} size="md" tone="night" />
            <span style={{ font: '500 14px/1.3 var(--font-mono)', color: 'rgba(255,255,255,0.7)' }}>{state.email || 'you@email.com'}</span>
          </div>
          {[
            { t: 'Night before, 7 PM', d: 'The reminder that saves you — move the car before bed.', v: nightBefore, set: setNB },
            { t: 'Morning of, 7 AM', d: 'A last nudge in case you forgot overnight.', v: morningOf, set: setMO },
            { t: 'Also watch a second address', d: 'Partner\u2019s place, your folks\u2019, the in-laws in Ward 47.', v: secondHome, set: setSH },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ flex: 1 }}>
                <div style={{ font: '700 15px/1.3 var(--font-sans)', color: 'var(--ink-900)' }}>{r.t}</div>
                <div style={{ font: '500 13px/1.4 var(--font-sans)', color: 'var(--ink-500)' }}>{r.d}</div>
              </div>
              <Switch checked={r.v} onChange={r.set} />
            </div>
          ))}
        </Card>

        <h3 style={{ font: '700 16px/1 var(--font-sans)', color: 'var(--ink-900)', margin: '28px 0 14px' }}>Upcoming sweeps</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SWEEPS.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: '#fff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-xs)' }}>
              <Calendar size={18} color="var(--sky-600)" />
              <div style={{ flex: 1, font: '600 15px/1.2 var(--font-sans)', color: 'var(--ink-900)' }}>{s.day}, {s.date} <span style={{ color: 'var(--ink-400)', fontWeight: 500 }}>· {s.win}</span></div>
              {s.soon ? <Badge tone="alert" dot>In 3 days</Badge> : <Badge tone="neutral">Scheduled</Badge>}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 28, padding: '18px 20px', background: 'var(--red-50)', border: '1px solid var(--red-100)', borderRadius: 'var(--radius-md)' }}>
          <div>
            <div style={{ font: '700 15px/1.3 var(--font-sans)', color: 'var(--red-600)' }}>Stop all alerts</div>
            <div style={{ font: '500 13px/1.4 var(--font-sans)', color: 'var(--ink-500)' }}>Unsubscribe from Ward 32. You can always come back.</div>
          </div>
          <Button variant="danger" size="sm" onClick={() => go('landing')}>Unsubscribe</Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

Object.assign(window, { EnterEmail, ConfirmEmail, TearLoader, Confirmation, EditAlerts });
