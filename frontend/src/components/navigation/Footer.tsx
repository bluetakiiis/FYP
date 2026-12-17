export function Footer() {
  return (
    <footer className="border-t border-border bg-background/85 text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-semibold text-text">LeafLine</span>
          <span aria-hidden="true" className="mx-2 text-primary">
            ·
          </span>
          A little more confidence in every growing season.
        </p>
        <p>For guidance, not a final diagnosis.</p>
      </div>
    </footer>
  );
}
