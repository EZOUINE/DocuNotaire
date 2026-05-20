import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import Toast from '../components/Toast'
import { creerDossier, getNotaires } from '../services/api'

function NouveauDossier() {
    const navigate = useNavigate()
    const [notaires, setNotaires] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState({ message: '', type: '' })
    const [formData, setFormData] = useState({
        nomClient: '',
        cinClient: '',
        montantCredit: '',
        notaireId: ''
    })

    const showToast = (message, type) => {
        setToast({ message, type })
        setTimeout(() => setToast({ message: '', type: '' }), 3000)
    }

    useEffect(() => {
        chargerNotaires()
    }, [])

    const chargerNotaires = async () => {
        try {
            const response = await getNotaires()
            setNotaires(response.data)
        } catch (err) {
            console.error('Erreur chargement notaires', err)
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            await creerDossier({
                ...formData,
                montantCredit: parseFloat(formData.montantCredit),
                notaireId: parseInt(formData.notaireId)
            })
            showToast('Dossier créé avec succès !', 'success')
            setTimeout(() => navigate('/charge/dossiers'), 1500)
        } catch (err) {
            setError(err.response?.data || 'Erreur lors de la création')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Layout>
            <div style={styles.content}>
                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <h2 style={styles.title}>Nouveau Dossier</h2>
                        <button
                            onClick={() => navigate('/charge/dossiers')}
                            style={styles.backBtn}>
                            ← Retour
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Nom du client</label>
                            <input
                                name="nomClient"
                                value={formData.nomClient}
                                onChange={handleChange}
                                placeholder="Nom complet du client"
                                style={styles.input}
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>CIN du client</label>
                            <input
                                name="cinClient"
                                value={formData.cinClient}
                                onChange={handleChange}
                                placeholder="Ex: AB123456"
                                style={styles.input}
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Montant du crédit (MAD)</label>
                            <input
                                name="montantCredit"
                                type="number"
                                value={formData.montantCredit}
                                onChange={handleChange}
                                placeholder="Ex: 500000"
                                style={styles.input}
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Notaire assigné</label>
                            <select
                                name="notaireId"
                                value={formData.notaireId}
                                onChange={handleChange}
                                style={styles.input}
                                required>
                                <option value="">-- Sélectionner un notaire --</option>
                                {notaires.map(n => (
                                    <option key={n.id} value={n.id}>
                                        {n.prenom} {n.nom}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {error && <p style={styles.error}>{error}</p>}

                        <div style={styles.buttons}>
                            <button
                                type="button"
                                onClick={() => navigate('/charge/dossiers')}
                                style={styles.cancelBtn}>
                                Annuler
                            </button>
                            <button
                                type="submit"
                                style={styles.submitBtn}
                                disabled={loading}>
                                {loading ? 'Création...' : 'Créer le dossier'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <Toast message={toast.message} type={toast.type} />
        </Layout>
    )
}

const styles = {
    content: { padding: '30px', display: 'flex', justifyContent: 'center' },
    card: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        width: '500px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        borderTop: '4px solid #E87722'
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px'
    },
    title: { fontSize: '22px', color: '#1A1A2E' },
    backBtn: {
        backgroundColor: 'transparent',
        border: '1px solid #ddd',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        color: '#1A1A2E'
    },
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
    error: { color: 'red', fontSize: '13px' },
    buttons: { display: 'flex', gap: '12px', justifyContent: 'flex-end' },
    cancelBtn: {
        padding: '12px 24px',
        backgroundColor: 'white',
        border: '1px solid #ddd',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px'
    },
    submitBtn: {
        padding: '12px 24px',
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold'
    }
}

export default NouveauDossier