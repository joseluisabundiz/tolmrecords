export function InstagramFab() {
  return (
    <a
      href="https://www.instagram.com/tolmrecords/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram Tölm Records"
      className="fixed bottom-4 right-4 z-[120] inline-flex items-center gap-2 border-2 border-accent bg-background/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent shadow-lg backdrop-blur transition hover:bg-accent hover:text-ink md:bottom-6 md:right-6 md:text-[11px]"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
      @tolmrecords
    </a>
  );
}
