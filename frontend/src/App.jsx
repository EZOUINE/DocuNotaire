import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardCharge from './pages/DashboardCharge'
import DashboardNotaire from './pages/DashboardNotaire'
import DetailDossier from './pages/DetailDossier'
import DetailDossierNotaire from './pages/DetailDossierNotaire'
import NouveauDossier from './pages/NouveauDossier'
import NotFound from './pages/NotFound'
import PrivateRoute from './components/PrivateRoute'
import { ROLES } from './constants'
import ModifierDossier from "./pages/ModifierDossier.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginPage />} />

                {/* Routes Chargé d'actes */}
                <Route path="/charge/dossiers" element={
                    <PrivateRoute role={ROLES.CHARGE_ACTES}>
                        <DashboardCharge />
                    </PrivateRoute>
                } />
                <Route path="/charge/dossiers/nouveau" element={
                    <PrivateRoute role={ROLES.CHARGE_ACTES}>
                        <NouveauDossier />
                    </PrivateRoute>
                } />
                <Route path="/charge/dossiers/:id" element={
                    <PrivateRoute role={ROLES.CHARGE_ACTES}>
                        <DetailDossier />
                    </PrivateRoute>
                } />

                {/* Routes Notaire */}
                <Route path="/notaire/dossiers" element={
                    <PrivateRoute role={ROLES.NOTAIRE}>
                        <DashboardNotaire />
                    </PrivateRoute>
                } />
                <Route path="/notaire/dossiers/:id" element={
                    <PrivateRoute role={ROLES.NOTAIRE}>
                        <DetailDossierNotaire />
                    </PrivateRoute>
                } />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
                <Route path="/charge/dossiers/:id/modifier" element={
                    <PrivateRoute role={ROLES.CHARGE_ACTES}>
                        <ModifierDossier />
                    </PrivateRoute>
                } />
            </Routes>
        </BrowserRouter>
    )
}

export default App