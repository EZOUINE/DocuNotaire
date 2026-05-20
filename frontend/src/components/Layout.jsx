import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { ROLES } from '../constants'

function Layout({ children }) {
    const navigate = useNavigate()
    const { nom, prenom, role } = useAuth()

    const handleDeconnexion = () => {
        localStorage.clear()
        navigate('/')
    }

    const handleLogoClick = () => {
        if (role === ROLES.CHARGE_ACTES) navigate('/charge/dossiers')
        else navigate('/notaire/dossiers')
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
            <div style={styles.navbar}>
                <div style={styles.navLeft} onClick={handleLogoClick}>
                    <img
                        src="/WI_icon.webp"
                        alt="Wafa Immobilier"
                        style={{ height: '35px', marginRight: '10px' }}
                    />
                <h2 style={styles.navTitle}>DocuNotaire</h2>
                </div>
                <div style={styles.navRight}>
                    <span style={styles.navRole}>
                        {role === ROLES.CHARGE_ACTES ? '👔 Chargé d\'actes' : '⚖️ Notaire'}
                    </span>
                    <span style={styles.navUser}>👤 {prenom} {nom}</span>
                    <button onClick={handleDeconnexion} style={styles.logoutBtn}>
                        Déconnexion
                    </button>
                </div>
            </div>
            <div>{children}</div>
        </div>
    )
}

const styles = {
    navbar: {
        backgroundColor: '#1A1A2E',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    navTitle: {
        color: '#E87722',
        fontSize: '20px',
        cursor: 'pointer'
    },
    navLeft:{
        display :'flex',
        alignItems: 'center',
        cursor: 'pointer'
    },
    navRight: { display: 'flex', alignItems: 'center', gap: '20px' },
    navRole: { color: '#E87722', fontSize: '13px' },
    navUser: { color: 'white', fontSize: '14px' },
    logoutBtn: {
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer'
    }
}

export default Layout