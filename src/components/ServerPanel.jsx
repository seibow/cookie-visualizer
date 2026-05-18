function ServerPanel({step, sessionId}) {
    return (
      <div className="panel">
        <h2>🖥️ サーバー</h2>
        <hr/>
        { step >= 1 && (
            <div>
                <h3>① sessionId発行</h3>
                <p>{sessionId || '生成中...'}</p>
            </div>
        )}
        { step >= 2 && (
            <div>
                <h3>② Set-Cookie</h3>
                <p>sessionID={sessionId}</p>
            </div>
        )}
      </div>
    )
    
}

export default ServerPanel