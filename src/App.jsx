import { useState } from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import ServerPanel from './components/ServerPanel'
import BrowserPanel from './components/BrowserPanel'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [sessionId, setSessionId] = useState(null)
  const [step, setStep] = useState(0)

  // ログイン情報が取れているかの確認
  const handleLogin = () => {
    const newSessionId = "sess_" + Math.random().toString(36).slice(2, 10)
    setTimeout(() => setStep(1), 500)
    setTimeout(() => {
      setSessionId(newSessionId)
      setStep(2)
    }, 1500)
    setTimeout(() => setStep(3), 2500)
    setTimeout(() => setStep(4), 3500)
  }
  return (
    <div>
      <LoginForm
        username={username}
        password={password}
        onUsernameChange={setUsername}
        onPasswordChange={setPassword}
        onLogin={handleLogin}
      />
      <div className='panels'>
        <ServerPanel step={step} sessionId={sessionId} />
        <BrowserPanel step={step} sessionId={sessionId} />
      </div>
    </div>
  )

}

export default App
