import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export function LoginPage() {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    navigate('/judge/dashboard')
  }

  return (
    <div className="page-main" style={{ maxWidth: 420, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8 }}>Вход для судьи</h1>
      <p className="page-subtitle" style={{ marginBottom: 24 }}>
        Авторизация моковая — введите любые данные или оставьте поля пустыми.
      </p>

      <form onSubmit={handleSubmit} className="stack-v">
        <Input
          label="Логин"
          placeholder="judge@example.com"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />
        <Input
          label="Пароль"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" variant="primary" size="lg" fullWidth>
          Войти
        </Button>
      </form>
    </div>
  )
}

