import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import MotDePasseOublie from './pages/auth/MotDePasseOublie';
import ReinitialiserMotDePasse from './pages/auth/ReinitialiserMotDePasse';
import ClientDashboard from './pages/client/Dashboard';
import ClientPrestations from './pages/client/Prestations';
import ClientMesDemandes from './pages/client/MesDemandes';
import ClientNouvelleDemande from './pages/client/NouvelleDemande';
import ClientDetailDemande from './pages/client/DetailDemande';
import ClientPaiement from './pages/client/Paiement';
import ClientProfil from './pages/client/Profil';
import AdminDashboard from './pages/admin/Dashboard';
import AdminPrestations from './pages/admin/Prestations';
import AdminAjouterPrestation from './pages/admin/AjouterPrestation';
import AdminModifierPrestation from './pages/admin/ModifierPrestation';
import AdminDemandes from './pages/admin/Demandes';
import AdminDetailDemande from './pages/admin/DetailDemande';
import AdminUtilisateurs from './pages/admin/Utilisateurs';
import AdminDetailUtilisateur from './pages/admin/DetailUtilisateur';
import AdminAjouterUtilisateur from './pages/admin/AjouterUtilisateur';
import AdminEnvoyerFacture from './pages/admin/EnvoyerFacture';
import AdminUploadFacture from './pages/admin/UploadFacture';
import AdminProfil from './pages/admin/Profil';
import ControleurMesVisites from './pages/controleur/MesVisites';
import ControleurSoumettreRapport from './pages/controleur/SoumettreRapport';
import ControleurProfil from './pages/controleur/Profil';
import TractoristeMesPrestations from './pages/tractoriste/MesPrestations';
import TractoristeDetailPrestation from './pages/tractoriste/DetailPrestation';
import TractoristeProfil from './pages/tractoriste/Profil';
import Notifications from './pages/Notifications';
import ClientDetailPrestation from './pages/client/DetailPrestation';
import ProfilGuard from './components/ProfilGuards';

const RedirectByRole = () => {
    const { user } = useAuth();
    
    if (!user) return <Navigate to="/login" />;

    switch (user.role) {
        case 'admin':
            return <Navigate to="/admin/dashboard" />;
        case 'client':
            return <Navigate to="/client/dashboard" />;
        case 'controleur':
            return <Navigate to="/controleur/visites" />;
        case 'tractoriste':
            return <Navigate to="/tractoriste/prestations" />;
        default:
            return <Navigate to="/login" />;
    }
};


function App() {
    return (
        <AuthProvider>
            <Router>
                <ProfilGuard>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
                    <Route path="/reinitialiser-mot-de-passe/:token" element={<ReinitialiserMotDePasse />} />

                    <Route path="/notifications" element={
                        <PrivateRoute roles={['admin', 'client', 'controleur', 'tractoriste']}>
                            <Notifications />
                        </PrivateRoute>
                    } /> 

                    <Route path="/" element={<RedirectByRole />} />           

                    <Route path="/client/dashboard" element={
                        <PrivateRoute roles={['client']}>
                            <ClientDashboard />
                        </PrivateRoute>
                    } />

                    <Route path="/client/prestations" element={
                        <PrivateRoute roles={['client']}>
                            <ClientPrestations />
                        </PrivateRoute>
                    } />

                    <Route path="/client/prestations/:id" element={
                        <PrivateRoute roles={['client']}>
                            <ClientDetailPrestation />
                        </PrivateRoute>
                    } />

                    <Route path="/client/demandes" element={
                        <PrivateRoute roles={['client']}>
                            <ClientMesDemandes />
                        </PrivateRoute>
                    } />

                    <Route path="/client/demandes/nouvelle" element={
                        <PrivateRoute roles={['client']}>
                            <ClientNouvelleDemande />
                        </PrivateRoute>
                    } />

                    <Route path="/client/demandes/:id" element={
                        <PrivateRoute roles={['client']}>
                            <ClientDetailDemande />
                        </PrivateRoute>
                    } />

                    <Route path="/client/paiement/:id" element={
                        <PrivateRoute roles={['client']}>
                            <ClientPaiement />
                        </PrivateRoute>
                    } />

                    <Route path="/client/profil" element={
                        <PrivateRoute roles={['client']}>
                            <ClientProfil />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/dashboard" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminDashboard />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/prestations" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminPrestations />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/prestations/ajouter" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminAjouterPrestation />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/demandes" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminDemandes />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/demandes/:id" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminDetailDemande />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/utilisateurs" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminUtilisateurs />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/utilisateurs/ajouter" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminAjouterUtilisateur />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/factures/:demande_id" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminEnvoyerFacture />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/factures/:id/upload" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminUploadFacture />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/profil" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminProfil />
                        </PrivateRoute>
                    } />


                    <Route path="/controleur/visites" element={
                        <PrivateRoute roles={['controleur']}>
                            <ControleurMesVisites />
                        </PrivateRoute>
                    } />

                    <Route path="/controleur/rapport/:id" element={
                        <PrivateRoute roles={['controleur']}>
                            <ControleurSoumettreRapport />
                        </PrivateRoute>
                    } />

                    <Route path="/controleur/profil" element={
                        <PrivateRoute roles={['controleur']}>
                            <ControleurProfil />
                        </PrivateRoute>
                    } />
                    

                    <Route path="/tractoriste/prestations" element={
                        <PrivateRoute roles={['tractoriste']}>
                            <TractoristeMesPrestations />
                        </PrivateRoute>
                    } />

                    <Route path="/tractoriste/prestations/:id" element={
                        <PrivateRoute roles={['tractoriste']}>
                            <TractoristeDetailPrestation />
                        </PrivateRoute>
                    } />

                    <Route path="/tractoriste/profil" element={
                        <PrivateRoute roles={['tractoriste']}>
                            <TractoristeProfil />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/prestations/:id/modifier" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminModifierPrestation />
                        </PrivateRoute>
                    } />

                    <Route path="/admin/utilisateurs/:id" element={
                        <PrivateRoute roles={['admin']}>
                            <AdminDetailUtilisateur />
                        </PrivateRoute>
                    } />

                </Routes>
                </ProfilGuard>
            </Router>
        </AuthProvider>
    );
}

export default App;
