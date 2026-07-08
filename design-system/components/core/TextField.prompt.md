Labelled text input used across the email + ward flows.

```jsx
<TextField label="Email address" type="email" placeholder="you@email.com"
  leadingIcon={<Mail size={18} />} size="lg" hint="We only email about sweeping." />
```

Props: `label`, `hint`, `error` (turns border red), `leadingIcon`, `trailingAddon`, `size` (sm|md|lg). Focus shows a sky ring.
