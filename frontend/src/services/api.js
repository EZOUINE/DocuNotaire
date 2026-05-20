import axios from 'axios'

// ── URL de base du backend ──
const API = axios.create({
    baseURL: 'http://localhost:8080/api'
})

// ── Ajouter le token JWT automatiquement à chaque requête ──
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// ── Gérer le token expiré ──
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.clear()
            window.location.href = '/'
        }
        return Promise.reject(error)
    }
)

// ── Auth ──
export const login = (data) => API.post('/auth/login', data)
export const register = (data) => API.post('/auth/register', data)

// ── Dossiers ──
export const getTousDossiers = () => API.get('/dossiers')
export const getDossiersByNotaire = (notaireId) => API.get(`/dossiers/notaire/${notaireId}`)
export const getDossierById = (id) => API.get(`/dossiers/${id}`)
export const creerDossier = (data) => API.post('/dossiers', data)
export const modifierDossier = (id, data) => API.put(`/dossiers/${id}`, data)
export const supprimerDossier = (id) => API.delete(`/dossiers/${id}`)
export const rechercherDossiers = (query) => API.get(`/dossiers/recherche?query=${query}`)
// ── Documents ──
export const getDocumentsByDossier = (dossierId) => API.get(`/documents/dossier/${dossierId}`)
export const ajouterDocument = (data) => API.post('/documents', data)
export const validerDocument = (id) => API.put(`/documents/${id}/valider`)
export const rejeterDocument = (id) => API.put(`/documents/${id}/rejeter`)
export const supprimerDocument = (id) => API.delete(`/documents/${id}`)

// ── Rejets ──
export const creerRejet = (documentId, chargeId, data) => API.post(`/rejets/document/${documentId}/charge/${chargeId}`, data)
export const getRejetsByDocument = (documentId) => API.get(`/rejets/document/${documentId}`)

// ── Utilisateurs ──
export const getNotaires = () => API.get('/utilisateurs/notaires')