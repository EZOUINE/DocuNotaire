import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function PrivateRoute({ children, role }) {
    const { token, role: userRole } = useAuth()

    if (!token) return <Navigate to="/" />
    if (role && userRole !== role) return <Navigate to="/" />

    return children
}

export default PrivateRoute