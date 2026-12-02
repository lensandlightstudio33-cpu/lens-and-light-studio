type RoutePlaceholderProps = { title: string };

export function RoutePlaceholder({ title }: RoutePlaceholderProps) {
  return (
    <main className="site-placeholder">
      <p className="eyebrow">Lens &amp; Light Studio</p>
      <h1>{title}</h1>
      <p>This page is reserved for its planned phase.</p>
    </main>
  );
}
