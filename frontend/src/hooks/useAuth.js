function useAuth() {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')
    const nom = localStorage.getItem('nom')
    const prenom = localStorage.getItem('prenom')
    const userId = localStorage.getItem('userId')

    return { token, role, nom, prenom, userId }
}

export default useAuth