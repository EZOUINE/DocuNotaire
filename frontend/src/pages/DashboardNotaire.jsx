import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuth from '../hooks/useAuth'
import useDossiers from '../hooks/useDossiers'
import { STATUT_COLORS } from '../constants'

function DashboardNotaire() {
    const navigate = useNavigate()
    const { role, userId } = useAuth()
    const { dossiers, loading } = useDossiers(role, userId)

    return (
        <Layout>
            <div style={styles.content}>
                <h1 style={styles.pageTitle}>Mes Dossiers</h1>

                {loading ? (
                    <p>Chargement...</p>
                ) : dossiers.length === 0 ? (
                    <p style={styles.empty}>Aucun dossier assigné</p>
                ) : (
                    <table style={styles.table}>
                        <thead>
                        <tr style={styles.tableHeader}>
                            <th style={styles.th}>Référence</th>
                            <th style={styles.th}>Client</th>
                            <th style={styles.th}>CIN</th>
                            <th style={styles.th}>Montant</th>
                            <th style={styles.th}>Statut</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {dossiers.map(dossier => (
                            <tr key={dossier.id} style={styles.tr}>
                                <td style={styles.td}>{dossier.reference}</td>
                                <td style={styles.td}>{dossier.nomClient}</td>
                                <td style={styles.td}>{dossier.cinClient}</td>
                                <td style={styles.td}>{dossier.montantCredit?.toLocaleString()} MAD</td>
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
                                        onClick={() => navigate(`/notaire/dossiers/${dossier.id}`)}
                                        style={styles.viewBtn}>
                                        Voir / Uploader
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    )
}

const styles = {
    content: { padding: '30px' },
    pageTitle: { fontSize: '24px', color: '#1A1A2E', marginBottom: '20px' },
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
        backgroundColor: '#E87722',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '12px'
    }
}

export default DashboardNotaire