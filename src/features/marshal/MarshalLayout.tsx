import { Outlet } from 'react-router-dom'

export function MarshalLayout() {
  return (
    <div className="marshal-screen">
      <div className="marshal-shell">
        <div className="marshal-shell-header">
          <div className="marshal-shell-title">Маршал · голосовое сообщение</div>
        </div>
        <div className="marshal-shell-main">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

