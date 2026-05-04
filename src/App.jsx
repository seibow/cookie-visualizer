import { useState } from 'react'
import './App.css'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // ログイン情報が取れているかの確認
  const handleLogin = () => {
    console.log("ログイン", username, password)
  }

  return (
    <div>
      <h1>ログイン</h1>
      <div>
        <label>ユーザー名</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <label>パスワード</label>
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={handleLogin}>ログイン</button>
    </div>
  )
}

export default App
