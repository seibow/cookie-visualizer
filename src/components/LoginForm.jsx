function LoginForm({ username, password, onUsernameChange, onPasswordChange, onLogin }) {
  return (
    <div>
      <h1>ログイン</h1>
      <div>
        <label>ユーザー名</label>
        <input
          type="text"
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
        />
      </div>
      <div>
        <label>パスワード</label>
        <input
          type="password"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
        />
      </div>
      <button onClick={onLogin}>ログイン</button>
    </div>
  )
}

export default LoginForm