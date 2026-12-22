
export function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="brand"><span className="brand-mark"><svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M8 11.5 18 6l10 5.5L18 17 8 11.5Z" fill="white"/><path d="m8 17 10 5.5L28 17M8 22.5 18 28l10-5.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg></span>{!compact && <span>Recruit<span className="brand-accent">Flow</span></span>}</div>;
}