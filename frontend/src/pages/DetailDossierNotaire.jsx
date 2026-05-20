import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import Toast from '../components/Toast'
import {
    getDossierById,
    getDocumentsByDossier,
    ajouterDocument,
    getRejetsByDocument,
    supprimerDocument
} from '../services/api'
import { STATUT_COLORS, TYPES_DOCUMENT } from '../constants'

function DetailDossierNotaire() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [dossier, setDossier] = useState(null)
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(true)
    const [uploadForm, setUploadForm] = useState({ nom: '', type: 'COMPROMIS_VENTE' })
    const [rejets, setRejets] = useState({})
    const [uploading, setUploading] = useState(false)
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

            const rejetsData = {}
            for (const doc of documentsRes.data) {
                if (doc.statut === 'REJETE') {
                    const rejetsRes = await getRejetsByDocument(doc.id)
                    rejetsData[doc.id] = rejetsRes.data
                }
            }
            setRejets(rejetsData)
        } catch (err) {
            console.error('Erreur chargement', err)
        } finally {
            setLoading(false)
        }
    }

    const handleUpload = async (e) => {
        e.preventDefault()
        setUploading(true)
        try {
            await ajouterDocument({
                nom: uploadForm.nom,
                type: uploadForm.type,
                dossierId: parseInt(id)
            })
            setUploadForm({ nom: '', type: 'COMPROMIS_VENTE' })
            showToast('Document uploadé avec succès !', 'success')
            chargerDonnees()
        } catch (err) {
            showToast(err.response?.data || 'Erreur lors de l\'upload', 'error')
        } finally {
            setUploading(false)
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
                <button onClick={() => navigate('/notaire/dossiers')} style={styles.backBtn}>
                    ← Retour
                </button>

                {/* Infos dossier */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>📁 Dossier {dossier?.reference}</h2>
                    <div style={styles.infoGrid}>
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
                            <span style={styles.infoLabel}>Statut</span>
                            <span style={{
                                ...styles.badge,
                                backgroundColor: STATUT_COLORS[dossier?.statut]
                            }}>{dossier?.statut}</span>
                        </div>
                    </div>
                </div>

                {/* Formulaire upload */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>⬆️ Uploader un document</h2>
                    <form onSubmit={handleUpload} style={styles.uploadForm}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Nom du document</label>
                            <input
                                value={uploadForm.nom}
                                onChange={(e) => setUploadForm({ ...uploadForm, nom: e.target.value })}
                                placeholder="Ex: Compromis de vente signé"
                                style={styles.input}
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Type</label>
                            <select
                                value={uploadForm.type}
                                onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })}
                                style={styles.input}>
                                {TYPES_DOCUMENT.map(t => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" style={styles.uploadBtn} disabled={uploading}>
                            {uploading ? 'Upload...' : '⬆️ Uploader'}
                        </button>
                    </form>
                </div>

                {/* Liste documents */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>📄 Mes Documents</h2>
                    {documents.length === 0 ? (
                        <p style={styles.empty}>Aucun document uploadé</p>
                    ) : (
                        documents.map(doc => (
                            <div key={doc.id} style={styles.docItem}>
                                <div style={styles.docHeader}>
                                    <div>
                                        <p style={styles.docNom}>{doc.nom}</p>
                                        <p style={styles.docType}>{doc.type}</p>
                                    </div>
                                    <span style={{
                                        ...styles.badge,
                                        backgroundColor: STATUT_COLORS[doc.statut]
                                    }}>
                                        {doc.statut}
                                    </span>
                                </div>

                                {/* Rejets */}
                                {doc.statut === 'REJETE' && rejets[doc.id]?.map(rejet => (
                                    <div key={rejet.id} style={styles.rejetBox}>
                                        <p style={styles.rejetMotif}>⚠️ Motif : {rejet.motif}</p>
                                        <p style={styles.rejetComment}>{rejet.commentaire}</p>
                                    </div>
                                ))}

                                {/* Bouton supprimer — seulement pour les documents rejetés */}
                                {doc.statut === 'REJETE' && (
                                    <button
                                        onClick={() => handleSupprimer(doc.id)}
                                        style={styles.deleteBtn}>
                                        🗑 Supprimer et re-uploader
                                    </button>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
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
    infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' },
    infoItem: { display: 'flex', flexDirection: 'column', gap: '4px' },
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
    uploadForm: { display: 'flex', flexDirection: 'column', gap: '16px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontSize: '14px', fontWeight: '600', color: '#1A1A2E' },
    input: {
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none'
    },
    uploadBtn: {
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        padding: '12px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
        alignSelf: 'flex-start'
    },
    empty: { color: '#888', textAlign: 'center', padding: '20px' },
    docItem: {
        border: '1px solid #eee',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px'
    },
    docHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    docNom: { fontSize: '15px', fontWeight: '600', color: '#1A1A2E' },
    docType: { fontSize: '12px', color: '#888', marginTop: '4px' },
    rejetBox: {
        backgroundColor: '#FFF3E8',
        border: '1px solid #E87722',
        borderRadius: '6px',
        padding: '10px',
        marginTop: '10px'
    },
    rejetMotif: { fontSize: '13px', fontWeight: 'bold', color: '#E87722' },
    rejetComment: { fontSize: '13px', color: '#555', marginTop: '4px' },
    deleteBtn: {
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        marginTop: '10px',
        fontSize: '13px'
    }
}

export default DetailDossierNotaire