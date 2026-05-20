import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import Toast from '../components/Toast'
import useAuth from '../hooks/useAuth'
import {
    getDossierById,
    getDocumentsByDossier,
    validerDocument,
    rejeterDocument,
    creerRejet,
    getRejetsByDocument,
    supprimerDocument
} from '../services/api'
import { STATUT_COLORS, MOTIFS_REJET } from '../constants'

function DetailDossier() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { userId } = useAuth()
    const [dossier, setDossier] = useState(null)
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(true)
    const [rejetModal, setRejetModal] = useState(null)
    const [rejetForm, setRejetForm] = useState({ motif: 'DOCUMENT_ILLISIBLE', commentaire: '' })
    const [toast, setToast] = useState({ message: '', type: '' })

    const showToast = (message, type) => {
        setToast({ message, type })
        setTimeout(() => setToast({ message: '', type: '' }), 3000)
    }

    useEffect(() => {
        chargerDonnees()
    }, [])

    const chargerDonnees = async () => {
        try {
            const [dossierRes, documentsRes] = await Promise.all([
                getDossierById(id),
                getDocumentsByDossier(id)
            ])
            setDossier(dossierRes.data)
            setDocuments(documentsRes.data)
        } catch (err) {
            console.error('Erreur chargement', err)
        } finally {
            setLoading(false)
        }
    }

    const handleValider = async (docId) => {
        try {
            await validerDocument(docId)
            showToast('Document validé avec succès', 'success')
            chargerDonnees()
        } catch {
            showToast('Erreur lors de la validation', 'error')
        }
    }

    const handleRejeter = async () => {
        try {
            await rejeterDocument(rejetModal)
            await creerRejet(rejetModal, userId, rejetForm)
            showToast('Document rejeté', 'success')
            setRejetModal(null)
            setRejetForm({ motif: 'DOCUMENT_ILLISIBLE', commentaire: '' })
            chargerDonnees()
        } catch {
            showToast('Erreur lors du rejet', 'error')
        }
    }

    const handleSupprimer = async (docId) => {
        if (window.confirm('Confirmer la suppression ?')) {
            try {
                await supprimerDocument(docId)
                showToast('Document supprimé', 'success')
                chargerDonnees()
            } catch {
                showToast('Erreur lors de la suppression', 'error')
            }
        }
    }

    if (loading) return <Layout><p style={{ padding: '30px' }}>Chargement...</p></Layout>

    return (
        <Layout>
            <div style={styles.content}>

                {/* Bouton retour */}
                <button onClick={() => navigate('/charge/dossiers')} style={styles.backBtn}>
                    ← Retour
                </button>

                {/* Infos dossier */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>📁 Détail du Dossier</h2>
                    <div style={styles.infoGrid}>
                        <div style={styles.infoItem}>
                            <span style={styles.infoLabel}>Référence</span>
                            <span style={styles.infoValue}>{dossier?.reference}</span>
                        </div>
                        <div style={styles.infoItem}>
                            <span style={styles.infoLabel}>Client</span>
                            <span style={styles.infoValue}>{dossier?.nomClient}</span>
                        </div>
                        <div style={styles.infoItem}>
                            <span style={styles.infoLabel}>CIN</span>
                            <span style={styles.infoValue}>{dossier?.cinClient}</span>
                        </div>
                        <div style={styles.infoItem}>
                            <span style={styles.infoLabel}>Montant</span>
                            <span style={styles.infoValue}>{dossier?.montantCredit?.toLocaleString()} MAD</span>
                        </div>
                        <div style={styles.infoItem}>
                            <span style={styles.infoLabel}>Notaire</span>
                            <span style={styles.infoValue}>{dossier?.nomNotaire}</span>
                        </div>
                        <div style={styles.infoItem}>
                            <span style={styles.infoLabel}>Statut</span>
                            <span style={{
                                ...styles.badge,
                                backgroundColor: STATUT_COLORS[dossier?.statut]
                            }}>{dossier?.statut}</span>
                        </div>
                    </div>
                </div>

                {/* Documents */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>📄 Documents</h2>
                    {documents.length === 0 ? (
                        <p style={styles.empty}>Aucun document uploadé</p>
                    ) : (
                        <table style={styles.table}>
                            <thead>
                            <tr style={styles.tableHeader}>
                                <th style={styles.th}>Nom</th>
                                <th style={styles.th}>Type</th>
                                <th style={styles.th}>Statut</th>
                                <th style={styles.th}>Date</th>
                                <th style={styles.th}>Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {documents.map(doc => (
                                <tr key={doc.id} style={styles.tr}>
                                    <td style={styles.td}>{doc.nom}</td>
                                    <td style={styles.td}>{doc.type}</td>
                                    <td style={styles.td}>
                                            <span style={{
                                                ...styles.badge,
                                                backgroundColor: STATUT_COLORS[doc.statut]
                                            }}>
                                                {doc.statut}
                                            </span>
                                    </td>
                                    <td style={styles.td}>
                                        {new Date(doc.createdAt).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td style={styles.td}>
                                        {doc.statut === 'EN_ATTENTE' && (
                                            <>
                                                <button
                                                    onClick={() => handleValider(doc.id)}
                                                    style={styles.validateBtn}>
                                                    ✓ Valider
                                                </button>
                                                <button
                                                    onClick={() => setRejetModal(doc.id)}
                                                    style={styles.rejectBtn}>
                                                    ✗ Rejeter
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Modal Rejet */}
            {rejetModal && (
                <div style={styles.overlay}>
                    <div style={styles.modal}>
                        <h3 style={styles.modalTitle}>Motif de rejet</h3>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Motif</label>
                            <select
                                value={rejetForm.motif}
                                onChange={(e) => setRejetForm({ ...rejetForm, motif: e.target.value })}
                                style={styles.input}>
                                {MOTIFS_REJET.map(m => (
                                    <option key={m.value} value={m.value}>{m.label}</option>
                                ))}
                            </select>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Commentaire</label>
                            <textarea
                                value={rejetForm.commentaire}
                                onChange={(e) => setRejetForm({ ...rejetForm, commentaire: e.target.value })}
                                placeholder="Expliquez pourquoi..."
                                style={{ ...styles.input, height: '80px', resize: 'none' }}
                            />
                        </div>
                        <div style={styles.modalButtons}>
                            <button onClick={() => setRejetModal(null)} style={styles.cancelBtn}>
                                Annuler
                            </button>
                            <button onClick={handleRejeter} style={styles.submitRejetBtn}>
                                Confirmer le rejet
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Toast message={toast.message} type={toast.type} />
        </Layout>
    )
}

const styles = {
    content: { padding: '30px', display: 'flex', flexDirection: 'column', gap: '24px' },
    backBtn: {
        alignSelf: 'flex-start',
        backgroundColor: 'transparent',
        border: '1px solid #ddd',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        color: '#1A1A2E'
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
    },
    cardTitle: { fontSize: '18px', color: '#1A1A2E', marginBottom: '20px' },
    infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' },
    infoItem: { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' },
    infoLabel: { fontSize: '12px', color: '#888', fontWeight: '600' },
    infoValue: { fontSize: '15px', color: '#1A1A2E', fontWeight: '500' },
    badge: {
        padding: '4px 10px',
        borderRadius: '12px',
        color: 'white',
        fontSize: '11px',
        fontWeight: 'bold',
        display: 'inline-block'
    },
    empty: { color: '#888', textAlign: 'center', padding: '20px' },
    table: { width: '100%', borderCollapse: 'collapse' },
    tableHeader: { backgroundColor: '#1A1A2E' },
    th: { padding: '12px', color: 'white', textAlign: 'left', fontSize: '13px' },
    tr: { borderBottom: '1px solid #eee' },
    td: { padding: '12px', fontSize: '13px' },
    validateBtn: {
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        marginRight: '6px',
        fontSize: '12px'
    },
    rejectBtn: {
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '12px'
    },
    overlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
    },
    modal: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        width: '400px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
    },
    modalTitle: { fontSize: '18px', color: '#1A1A2E', marginBottom: '20px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' },
    label: { fontSize: '14px', fontWeight: '600', color: '#1A1A2E' },
    input: {
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none'
    },
    modalButtons: { display: 'flex', gap: '12px', justifyContent: 'flex-end' },
    cancelBtn: {
        padding: '10px 20px',
        backgroundColor: 'white',
        border: '1px solid #ddd',
        borderRadius: '8px',
        cursor: 'pointer'
    },
    submitRejetBtn: {
        padding: '10px 20px',
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold'
    }
}

export default DetailDossier