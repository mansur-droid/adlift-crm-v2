export default function Header({ title }) {
  return (
    <header className="header">
      <div className="header-content">
        <h2 className="page-title">{title}</h2>
        <div className="header-actions">
          <span className="user-info">Admin</span>
        </div>
      </div>
    </header>
  )
}
