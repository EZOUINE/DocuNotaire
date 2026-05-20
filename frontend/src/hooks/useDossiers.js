import { useState, useEffect } from 'react'
import { getTousDossiers, getDossiersByNotaire } from '../services/api'

function useDossiers(role, userId) {
    const [dossiers, setDossiers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        charger()
    }, [])

    const charger = async () => {
        try {
            const response = role === 'CHARGE_ACTES'
                ? await getTousDossiers()
                : await getDossiersByNotaire(userId)
            setDossiers(response.data)
        } catch (err) {
            setError('Erreur chargement dossiers')
        } finally {
            setLoading(false)
        }
    }

    return { dossiers, loading, error, recharger: charger }
}

export default useDossiers