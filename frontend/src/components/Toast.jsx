function Toast({ message, type }) {
    if (!message) return null
    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            padding: '14px 20px',
            borderRadius: '8px',
            backgroundColor: type === 'success' ? '#4CAF50' : '#f44336',
            color: 'white',
            fontSize: '14px',
            fontWeight: 'bold',
            zIndex: 9999,
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
            {type === 'success' ? '✅' : '❌'} {message}
        </div>
    )
}

export default Toast