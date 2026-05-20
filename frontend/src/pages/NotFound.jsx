import { useNavigate } from 'react-router-dom'

function NotFound() {
    const navigate = useNavigate()
    return (
        <div style={{ textAlign: 'center', padding: '100px' }}>
            <h1 style={{ fontSize: '80px', color: '#E87722' }}>404</h1>
            <p style={{ fontSize: '20px', color: '#888' }}>Page non trouvée</p>
            <button
                onClick={() => navigate('/')}
                style={{
                    marginTop: '20px',
                    padding: '12px 24px',
                    backgroundColor: '#E87722',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '16px'
                }}>
                Retour à l'accueil
            </button>
        </div>
    )
}

export default NotFound