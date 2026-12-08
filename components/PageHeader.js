export default function PageHeader({ emoji, title, subtitle }) {
  return (
    <header className="page-header">
      <div className="page-emoji">{emoji}</div>
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </header>
  );
}
