The signature Sweep Dreams loading/success animation — a ticket rips down a jagged line and flings the halves away, revealing what's behind. Controlled via `torn`.

```jsx
const [torn, setTorn] = React.useState(false);
React.useEffect(() => { const t = setTimeout(() => setTorn(true), 700); return () => clearTimeout(t); }, []);

<TicketTear torn={torn} ward={32}>
  <div>You're covered.</div>
</TicketTear>
```

Accepts all `TicketStub` props. Reveal content fades in ~0.5s after the tear. Use once per flow — it's a moment, not a pattern.
