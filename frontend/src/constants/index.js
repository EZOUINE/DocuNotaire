export const ROLES = {
    CHARGE_ACTES: 'CHARGE_ACTES',
    NOTAIRE: 'NOTAIRE'
}

export const STATUTS = {
    EN_ATTENTE: 'EN_ATTENTE',
    VALIDE: 'VALIDE',
    REJETE: 'REJETE',
    EN_COURS: 'EN_COURS',
    COMPLET: 'COMPLET'
}

export const STATUT_COLORS = {
    EN_ATTENTE: '#E87722',
    VALIDE: '#4CAF50',
    REJETE: '#f44336',
    EN_COURS: '#E87722',
    COMPLET: '#4CAF50'
}

export const MOTIFS_REJET = [
    { value: 'DOCUMENT_ILLISIBLE', label: 'Document illisible' },
    { value: 'DOCUMENT_INCOMPLET', label: 'Document incomplet' },
    { value: 'DOCUMENT_NON_CONFORME', label: 'Document non conforme' },
    { value: 'SIGNATURE_NON_CONFORME', label: 'Signature non conforme' },
    { value: 'CACHET_NON_CONFORME', label: 'Cachet non conforme' },
    { value: 'DATE_DOCUMENT_EXPIREE', label: 'Date expirée' },
    { value: 'TF_INCORRECT', label: 'TF incorrect' },
    { value: 'AUTRE', label: 'Autre' }
]

export const TYPES_DOCUMENT = [
    { value: 'COMPROMIS_VENTE', label: 'Compromis de vente' },
    { value: 'CERTIFICAT_PROPRIETE', label: 'Certificat de propriété' },
    { value: 'CIN', label: 'CIN' },
    { value: 'ACTE_NOTARIE', label: 'Acte notarié' },
    { value: 'AUTRE', label: 'Autre' }
]