import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import Toast from '../components/Toast'
import useAuth from '../hooks/useAuth'
import useDossiers from '../hooks/useDossiers'
import { supprimerDossier, rechercherDossiers } from '../services/api'
import { STATUT_COLORS, ROLES } from '../constants'

function DashboardCharge() {
    const navigate = useNavigate()
    const { role } = useAuth()
    const { dossiers, loading, recharger } = useDossiers(role)
    const [toast, setToast] = useState({ message: '', type: '' })
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState(null)
    const [searching, setSearching] = useState(false)

    const showToast = (message, type) => {
        setToast({ message, type })
        setTimeout(() => setToast({ message: '', type: '' }), 3000)
    }

    const handleSearch = async (e) => {
        const value = e.target.value
        setSearchQuery(value)

        if (value.trim() === '') {
            setSearchResults(null)
            return
        }

        setSearching(true)
        try {
            const response = await rechercherDossiers(value)
            setSearchResults(response.data)
        } catch {
            setSearchResults([])
        } finally {
            setSearching(false)
        }
    }

    const handleSupprimer = async (id) => {
        if (window.confirm('Confirmer la suppression ?')) {
            try {
                await supprimerDossier(id)
                showToast('Dossier supprimé avec succès', 'success')
                recharger()
                setSearchResults(null)
                setSearchQuery('')
            } catch {
                showToast('Erreur lors de la suppression', 'error')
            }
        }
    }

    const dossiersAffiches = searchResults !== null ? searchResults : dossiers

    const renderTable = (liste) => (
        <table style={styles.table}>
            <thead>
            <tr style={styles.tableHeader}>
                <th style={styles.th}>Référence</th>
                <th style={styles.th}>Client</th>
                <th style={styles.th}>CIN</th>
                <th style={styles.th}>Montant</th>
                <th style={styles.th}>Notaire</th>
                <th style={styles.th}>Statut</th>
                <th style={styles.th}>Actions</th>
            </tr>
            </thead>
            <tbody>
            {liste.map(dossier => (
                <tr key={dossier.id} style={styles.tr}>
                    <td style={styles.td}>{dossier.reference}</td>
                    <td style={styles.td}>{dossier.nomClient}</td>
                    <td style={styles.td}>{dossier.cinClient}</td>
                    <td style={styles.td}>{dossier.montantCredit?.toLocaleString()} MAD</td>
                    <td style={styles.td}>{dossier.nomNotaire}</td>
                    <td style={styles.td}>
                            <span style={{
                                ...styles.badge,
                                backgroundColor: STATUT_COLORS[dossier.statut]
                            }}>
                                {dossier.statut}
                            </span>
                    </td>
                    <td style={styles.td}>
                        <button
                            onClick={() => navigate(`/charge/dossiers/${dossier.id}`)}
                            style={styles.viewBtn}>
                            Consulter
                        </button>
                        <button
                            onClick={() => navigate(`/charge/dossiers/${dossier.id}/modifier`)}
                            style={styles.editBtn}>
                            Modifier
                        </button>
                        <button
                            onClick={() => handleSupprimer(dossier.id)}
                            style={styles.deleteBtn}>
                            Supprimer
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    )

    return (
        <Layout>
            <div style={styles.content}>
                <div style={styles.titleRow}>
                    <h1 style={styles.pageTitle}>Gestion des Dossiers</h1>
                    <button
                        onClick={() => navigate('/charge/dossiers/nouveau')}
                        style={styles.addBtn}>
                        + Nouveau Dossier
                    </button>
                </div>

                {/* Barre de recherche */}
                <div style={styles.searchRow}>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder="🔍 Rechercher par nom, CIN, référence, notaire ou montant..."
                        style={styles.searchInput}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => { setSearchQuery(''); setSearchResults(null) }}
                            style={styles.clearBtn}>
                            ✕
                        </button>
                    )}
                </div>

                {/* Résultats */}
                {searching ? (
                    <p>Recherche en cours...</p>
                ) : loading ? (
                    <p>Chargement...</p>
                ) : dossiersAffiches.length === 0 ? (
                    <p style={styles.empty}>
                        {searchQuery ? 'Aucun résultat trouvé' : 'Aucun dossier trouvé'}
                    </p>
                ) : (
                    <>
                        {searchQuery && (
                            <p style={styles.resultCount}>
                                {dossiersAffiches.length} résultat(s) pour "{searchQuery}"
                            </p>
                        )}
                        {renderTable(dossiersAffiches)}
                    </>
                )}
            </div>
            <Toast message={toast.message} type={toast.type} />
        </Layout>
    )
}

const styles = {
    content: { padding: '30px' },
    titleRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
    },
    pageTitle: { fontSize: '24px', color: '#1A1A2E' },
    addBtn: {
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px'
    },
    searchRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '20px'
    },
    searchInput: {
        flex: 1,
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
    },
    clearBtn: {
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        padding: '10px 14px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px'
    },
    resultCount: {
        fontSize: '13px',
        color: '#888',
        marginBottom: '10px'
    },
    empty: { textAlign: 'center', color: '#888', marginTop: '50px' },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: 'white',
        borderRadius: '8px',
        overflow: 'hidden'
    },
    tableHeader: { backgroundColor: '#1A1A2E' },
    th: { padding: '14px', color: 'white', textAlign: 'left', fontSize: '13px' },
    tr: { borderBottom: '1px solid #eee' },
    td: { padding: '12px 14px', fontSize: '13px' },
    badge: {
        padding: '4px 10px',
        borderRadius: '12px',
        color: 'white',
        fontSize: '11px',
        fontWeight: 'bold'
    },
    viewBtn: {
        backgroundColor: '#1A1A2E',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        marginRight: '6px',
        fontSize: '12px'
    },
    editBtn: {
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        marginRight: '6px',
        fontSize: '12px'
    },
    deleteBtn: {
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '12px'
    }
}

export default DashboardCharge