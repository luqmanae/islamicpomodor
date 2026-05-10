export function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[var(--app-border)]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'var(--app-accent)' }}>
            <span className="text-[var(--app-accent-fg)] text-[10px] font-bold">FB</span>
          </div>
          <span className="text-sm font-semibold text-[var(--app-text)]">FocusBarakah</span>
        </div>

        <p className="text-xs text-[var(--app-text-muted)] text-center">
          Built with intention for the Muslim community. May your work be blessed.
        </p>

        <div className="flex items-center gap-4">
          <a href="/app" className="text-xs text-[var(--app-text-muted)] hover:text-[var(--app-text)] transition-colors">
            Open App
          </a>
        </div>
      </div>
    </footer>
  );
}
