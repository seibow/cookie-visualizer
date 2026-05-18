function BrowserPanel({step, sessionId}) {
     return (
      <div className="panel">
        <h2>🌐 ブラウザ</h2>
        <hr/>
        { step >= 3 && (
            <div>
                <h3>③ Cookieを受け取る</h3>
                <p>sessionID={sessionId}</p>
            </div>
        )}
        { step >= 4 && (
            <div>
                <h3>④ Cookie保存</h3>
                <p>sessionID={sessionId}</p>
            </div>
        )}
      </div>
    )
    
}   

export default BrowserPanel