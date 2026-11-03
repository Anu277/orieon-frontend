export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="ambient-root">
      <div className="ambient-grid" />
      <div className="ambient-glow ambient-glow-a" />
      <div className="ambient-glow ambient-glow-b" />
      <div className="ambient-grain" />
    </div>
  );
}
