Full-width status message. Use for "you're covered", "sweeping tomorrow", and quiet info notes.

```jsx
<Banner tone="protected" title="Next sweep: Tuesday, April 14" icon={<CheckCircle size={22} />}>
  We'll email you the night before.
</Banner>
```

Tones: `protected | alert | info`. Props: `title`, `icon`, `action` (right-aligned node).
