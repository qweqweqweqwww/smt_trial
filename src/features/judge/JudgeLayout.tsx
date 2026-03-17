import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'

export function JudgeLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const isLogin = location.pathname.endsWith('/login')

  return (
    <div className="app-root">
      <header className="page-header">
        <div>
          <div className="page-title">Race Control</div>
          <div className="page-subtitle">Панель судьи</div>
        </div>
        {!isLogin && (
          <nav className="stack-h">
            <NavLink to="/judge/dashboard" className="badge badge--muted">
              Главная
            </NavLink>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/judge/login')}
            >
              Выйти
            </Button>
          </nav>
        )}
      </header>

      <div className="app-shell">
        <main className="app-shell-inner">
          <div className="page-content">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

