import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/api'
import { ROLES } from '../constants'

function LoginPage() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({ email: '', motDePasse: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const response = await login(formData)
            const data = response.data
            localStorage.setItem('token', data.token)
            localStorage.setItem('role', data.role)
            localStorage.setItem('nom', data.nom)
            localStorage.setItem('prenom', data.prenom)
            localStorage.setItem('userId', data.id)

            if (data.role === ROLES.CHARGE_ACTES) {
                navigate('/charge/dossiers')
            } else {
                navigate('/notaire/dossiers')
            }
        } catch (err) {
            setError('Email ou mot de passe incorrect')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <img
                        src="/WI_icon.webp"
                        alt="Wafa Immobilier"
                        style={{ width: '80px', marginBottom: '10px' }}
                    />
                    <h1 style={styles.title}>DocuNotaire</h1>
                    <p style={styles.subtitle}>Wafa Immobilier — Gestion Documentaire</p>
                </div>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="votre@email.com"
                            style={styles.input}
                            required
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Mot de passe</label>
                        <input
                            type="password"
                            name="motDePasse"
                            value={formData.motDePasse}
                            onChange={handleChange}
                            placeholder="••••••••"
                            style={styles.input}
                            required
                        />
                    </div>
                    {error && <p style={styles.error}>{error}</p>}
                    <button type="submit" style={styles.button} disabled={loading}>
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>
            </div>
        </div>
    )
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5'
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        width: '400px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        borderTop: '4px solid #E87722'
    },
    header: { textAlign: 'center', marginBottom: '30px' },
    title: { fontSize: '28px', fontWeight: 'bold', color: '#E87722' },
    subtitle: { fontSize: '13px', color: '#888', marginTop: '5px' },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontSize: '14px', fontWeight: '600', color: '#1A1A2E' },
    input: {
        padding: '12px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none'
    },
    error: { color: 'red', fontSize: '13px', textAlign: 'center' },
    button: {
        padding: '14px',
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer'
    }
}

export default LoginPage