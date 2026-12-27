import './admin.css';

export default function AdminLayout({ children }) {
  return (
    <div className="admin-shell">
      <div className="admin-shell-glow admin-shell-glow-one" aria-hidden="true" />
      <div className="admin-shell-glow admin-shell-glow-two" aria-hidden="true" />
      <div className="admin-stage">
        <header className="admin-topbar">
          <div>
            <span className="admin-topbar-kicker">Operations workspace</span>
            <p className="admin-topbar-title">EntreSkill Hub control center</p>
          </div>
          <div className="admin-topbar-status">
            <span className="admin-status-dot" aria-hidden="true" />
            <span>System online</span>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
