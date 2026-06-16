import React, { useState, useEffect } from 'react';
import logoSonama from '../assets/logo_couleur.png';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiBell, FiUser, FiLogOut, FiClock, FiArrowRight,
        FiGrid, FiFileText, FiClipboard, FiUsers, FiTruck, FiHome,
 } from 'react-icons/fi';
import API from '../api/axios';
import Tooltip from './Tooltip';

const Navbar = () => {

    const { user, deconnexion } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [notifCount, setNotifCount] = useState(0);
    const [showNotifModal, setShowNotifModal] = useState(false);
    const [dernieresNotifs, setDernieresNotifs] = useState([]);
    const [showProfilModal, setShowProfilModal] = useState(false);

    // ─────────────────────────────────────
    // NOTIFICATIONS
    // ─────────────────────────────────────

    useEffect(() => {
        const fetchNotifs = async () => {
            try {
                const responseCount = await API.get('/notifications/non-lues');
                setNotifCount(responseCount.data.non_lues);

                const responseAll = await API.get('/notifications');
                setDernieresNotifs(responseAll.data.notifications.slice(0, 3));
            } catch (error) {
                console.log('Erreur notifications');
            }
        };

        fetchNotifs();
        const interval = setInterval(fetchNotifs, 30000);
        return () => clearInterval(interval);
    }, []);

    const getTempsEcoule = (date) => {
        const diff = new Date() - new Date(date);
        const minutes = Math.floor(diff / 60000);
        const heures = Math.floor(diff / 3600000);
        const jours = Math.floor(diff / 86400000);

        if (minutes < 1) return "A l'instant";
        if (minutes < 60) return `Il y a ${minutes} min`;
        if (heures < 24) return `Il y a ${heures}h`;
        if (jours < 7) return `Il y a ${jours}j`;
        return new Date(date).toLocaleDateString('fr-FR');
    };

    const handleMarquerLu = async (id) => {
        try {
            await API.put(`/notifications/${id}/lu`);
            setDernieresNotifs(dernieresNotifs.map(n =>
                n.id === id ? { ...n, lu: true } : n
            ));
            setNotifCount(prev => Math.max(0, prev - 1));
        } catch (error) {}
    };

    const handleNotifClick = async (notif) => {
        if (!notif.lu) await handleMarquerLu(notif.id);
        setShowNotifModal(false);

        if (notif.demande_id) {
            switch (user?.role) {
                case 'admin': navigate(`/admin/demandes/${notif.demande_id}`); break;
                case 'client': navigate(`/client/demandes/${notif.demande_id}`); break;
                case 'controleur': navigate('/controleur/visites'); break;
                case 'tractoriste': navigate(`/tractoriste/prestations/${notif.demande_id}`); break;
                default: break;
            }
        }
    };

    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleDeconnexion = () => {
        setShowLogoutModal(true);
    };

    const confirmerDeconnexion = async () => {
        setShowLogoutModal(false);
        await deconnexion();
        navigate('/login');
    };


const getLinks = () => {
    switch (user?.role) {
        case 'admin':
            return [
                { label: 'Dashboard', path: '/admin/dashboard', icone: <FiHome size={18} /> },
                { label: 'Prestations', path: '/admin/prestations', icone: <FiGrid size={18} /> },
                { label: 'Demandes', path: '/admin/demandes', icone: <FiFileText size={18} /> },
                { label: 'Utilisateurs', path: '/admin/utilisateurs', icone: <FiUsers size={18} /> },
            ];
        case 'client':
            return [
                { label: 'Dashboard', path: '/client/dashboard', icone: <FiHome size={18} /> },
                { label: 'Prestations', path: '/client/prestations', icone: <FiGrid size={18} /> },
                { label: 'Mes demandes', path: '/client/demandes', icone: <FiFileText size={18} /> },
            ];
        case 'controleur':
            return [
                { label: 'Mes visites', path: '/controleur/visites', icone: <FiClipboard size={18} /> },
            ];
        case 'tractoriste':
            return [
                { label: 'Mes prestations', path: '/tractoriste/prestations', icone: <FiTruck size={18} /> },
            ];
        default:
            return [];
    }
};

    const links = getLinks();
    const profilPath = `/${user?.role}/profil`;

    return (
        <>
            {/* ══════════════════════════════════ */}
            {/* SIDEBAR À GAUCHE                   */}
            {/* ══════════════════════════════════ */}

            <nav style={styles.sidebar}>
                <div style={styles.sidebarContent}>

                    {/* Logo */}
                    <div
                        style={styles.logoContainer}
                        onClick={() => navigate('/')}
                    >
                        <img
                            src={logoSonama}
                            alt="SoNaMA"
                            style={styles.logoImage}
                        />
                    </div>

                    {/* Liens */}
                    <div style={styles.links}>
                        {links.map((link, index) => (
                            <a
                                key={index}
                                href={link.path}
                                style={{
                                    ...styles.link,
                                    ...(location.pathname === link.path ? styles.linkActive : {}),
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate(link.path);
                                }}
                            >
                                <span style={styles.linkIcone}>{link.icone}</span>
                                {link.label}
                            </a>
                        ))}
                    </div>

                </div>
            </nav>

            {/* ══════════════════════════════════ */}
            {/* TOPBAR EN HAUT À DROITE            */}
            {/* ══════════════════════════════════ */}

            <div style={styles.topbar}>

                {/* Notification */}
                <div style={{ position: 'relative' }}>
                    <Tooltip texte="Notifications">
                        <div
                            style={styles.topbarIcone}
                            onClick={() => setShowNotifModal(!showNotifModal)}
                        >
                            <FiBell size={20} color="#333" />
                            {notifCount > 0 && (
                                <span style={styles.badge}>{notifCount}</span>
                            )}
                        </div>
                    </Tooltip>

                    {/* Modal notifications */}
                    {showNotifModal && (
                        <>
                            <div
                                style={styles.modalOverlay}
                                onClick={() => setShowNotifModal(false)}
                            ></div>

                            <div style={styles.notifModal}>

                                <div style={styles.notifModalHeader}>
                                    <p style={styles.notifModalTitre}>Notifications</p>
                                    {notifCount > 0 && (
                                        <span style={styles.notifModalBadge}>
                                            {notifCount} nouvelle{notifCount > 1 ? 's' : ''}
                                        </span>
                                    )}
                                </div>

                                {dernieresNotifs.length === 0 ? (
                                    <div style={styles.notifModalVide}>
                                        <p style={styles.notifModalVideTexte}>Aucune notification</p>
                                    </div>
                                ) : (
                                    <div style={styles.notifModalListe}>
                                        {dernieresNotifs.map((notif) => (
                                            <div
                                                key={notif.id}
                                                style={{
                                                    ...styles.notifModalItem,
                                                    ...(notif.lu ? {} : styles.notifModalItemNonLu),
                                                }}
                                                onClick={() => handleNotifClick(notif)}
                                            >
                                                {!notif.lu && <div style={styles.notifModalPoint}></div>}
                                                <div style={styles.notifModalItemContenu}>
                                                    <p style={{
                                                        ...styles.notifModalMessage,
                                                        fontWeight: notif.lu ? '400' : '600',
                                                    }}>
                                                        {notif.message.length > 80
                                                            ? notif.message.substring(0, 80) + '...'
                                                            : notif.message}
                                                    </p>
                                                    <span style={styles.notifModalTemps}>
                                                        <FiClock size={11} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                                        {getTempsEcoule(notif.created_at)}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div
                                    style={styles.notifModalVoirTout}
                                    onClick={() => {
                                        setShowNotifModal(false);
                                        navigate('/notifications');
                                    }}
                                >
                                    <span style={styles.notifModalVoirToutTexte}>Voir toutes les notifications</span>
                                    <FiArrowRight size={14} color="#2E7D32" />
                                </div>

                            </div>
                        </>
                    )}
                </div>

                {/* Profil */}
                    <div style={{ position: 'relative' }}>
                        <Tooltip texte="Mon profil">
                            <div
                                style={styles.topbarIcone}
                                onClick={() => {
                                    setShowProfilModal(!showProfilModal);
                                    setShowNotifModal(false);
                                }}
                            >
                                <FiUser size={20} color="#333" />
                            </div>
                        </Tooltip>

                        {/* ── MODAL PROFIL ── */}
                        {showProfilModal && (
                            <>
                                <div
                                    style={styles.modalOverlay}
                                    onClick={() => setShowProfilModal(false)}
                                ></div>

                                <div style={styles.profilModal}>

                                    {/* Infos utilisateur */}
                                    <div style={styles.profilModalHeader}>
                                        <div style={styles.profilModalAvatar}>
                                            <FiUser size={28} color="#2E7D32" />
                                        </div>
                                        <div>
                                            <p style={styles.profilModalNom}>
                                                {user?.prenom} {user?.nom}
                                            </p>
                                            <p style={styles.profilModalAdresse}>
                                                {user?.adresse || 'Adresse non renseignee'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bouton voir profil */}
                                    <div
                                        style={styles.profilModalBouton}
                                        onClick={() => {
                                            setShowProfilModal(false);
                                            navigate(profilPath);
                                        }}
                                    >
                                        <span style={styles.profilModalBoutonTexte}>
                                            Voir votre profil complet
                                        </span>
                                        <FiArrowRight size={16} color="#2E7D32" />
                                    </div>

                                </div>
                            </>
                        )}
                    </div>

                {/* Déconnexion */}
                <div style={{ position: 'relative' }}>
                    <Tooltip texte="Deconnexion">
                        <div
                            style={styles.topbarIcone}
                            onClick={() => {
                                setShowLogoutModal(!showLogoutModal);
                                setShowNotifModal(false);
                                setShowProfilModal(false);
                            }}
                        >
                            <FiLogOut size={20} color="#333" />
                        </div>
                    </Tooltip>

                    {showLogoutModal && (
                        <>
                            <div
                                style={styles.modalOverlay}
                                onClick={() => setShowLogoutModal(false)}
                            ></div>

                            <div style={styles.logoutModal}>
                                <p style={styles.logoutText}>
                                    Souhaitez-vous vraiment vous deconnecter ?
                                </p>

                                <div style={styles.logoutActions}>
                                    <button
                                        style={styles.logoutCancel}
                                        onClick={() => setShowLogoutModal(false)}
                                    >
                                        Annuler
                                    </button>

                                    <button
                                        style={styles.logoutConfirm}
                                        onClick={confirmerDeconnexion}
                                    >
                                        Oui, me deconnecter
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

            </div>
        </>
    );
};

// ─────────────────────────────────────
// STYLES
// ─────────────────────────────────────

const styles = {

    // ──────────────────────────
    // SIDEBAR
    // ──────────────────────────

    sidebar: {
        backgroundColor: '#1B5E20',
        width: '250px',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1000,
        boxShadow: '2px 0 10px rgba(0,0,0,0.15)',
        padding: '20px 15px',
        boxSizing: 'border-box',
    },
    sidebarContent: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
    },
    logoContainer: {
        cursor: 'pointer',
        marginBottom: '30px',
        textAlign: 'center',
        padding: '10px',
    },
    logoImage: {
        width: '180px',
        height: 'auto',
        objectFit: 'contain',
    },
    links: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    link: {
        color: '#fff',
        textDecoration: 'none',
        padding: '12px 15px',
        borderRadius: '8px',
        fontSize: '14px',
        transition: 'background-color 0.3s',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    linkIcone: {
        display: 'flex',
        alignItems: 'center',
        opacity: 0.8,
    },
    linkActive: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        fontWeight: 'bold',
    },

    // ──────────────────────────
    // TOPBAR
    // ──────────────────────────

    topbar: {
        position: 'fixed',
        top: 0,
        right: 0,
        left: '250px',
        height: '60px',
        backgroundColor: 'transparent',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: '8px',
        padding: '0 40px 0 20px',
        zIndex: 999,
    },
    topbarIcone: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background-color 0.3s ease',
    },
    badge: {
        position: 'absolute',
        top: '-4px',
        right: '-4px',
        backgroundColor: '#f44336',
        color: '#fff',
        fontSize: '10px',
        fontWeight: 'bold',
        borderRadius: '50%',
        width: '18px',
        height: '18px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // ──────────────────────────
    // MODAL NOTIFICATIONS
    // ──────────────────────────

    notifModal: {
        position: 'absolute',
        top: '50px',
        right: 0,
        width: '360px',
        backgroundColor: '#fff',
        borderRadius: '14px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        border: '1px solid #eee',
        zIndex: 1001,
        overflow: 'hidden',
    },
    notifModalHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 18px',
        borderBottom: '1px solid #f0f0f0',
    },
    notifModalTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        fontWeight: '700',
        margin: 0,
    },
    notifModalBadge: {
        backgroundColor: '#f44336',
        color: '#fff',
        fontSize: '11px',
        fontWeight: '600',
        padding: '3px 10px',
        borderRadius: '12px',
    },
    notifModalVide: {
        padding: '30px',
        textAlign: 'center',
    },
    notifModalVideTexte: {
        color: '#999',
        fontSize: '14px',
        margin: 0,
    },
    notifModalListe: {
        maxHeight: '280px',
        overflowY: 'auto',
    },
    notifModalItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        padding: '14px 18px',
        cursor: 'pointer',
        borderBottom: '1px solid #f5f5f5',
        backgroundColor: '#fff',
    },
    notifModalItemNonLu: {
        backgroundColor: '#f8fdf8',
    },
    notifModalPoint: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: '#2E7D32',
        flexShrink: 0,
        marginTop: '6px',
    },
    notifModalItemContenu: {
        flex: 1,
    },
    notifModalMessage: {
        color: '#333',
        fontSize: '13px',
        margin: '0 0 4px',
        lineHeight: '1.4',
    },
    notifModalTemps: {
        color: '#999',
        fontSize: '11px',
    },
    notifModalVoirTout: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        padding: '14px',
        borderTop: '1px solid #f0f0f0',
        cursor: 'pointer',
        backgroundColor: '#fafafa',
    },
    notifModalVoirToutTexte: {
        color: '#2E7D32',
        fontSize: '13px',
        fontWeight: '600',
    },
    profilModal: {
        position: 'absolute',
        top: '50px',
        right: 0,
        width: '280px',
        backgroundColor: '#fff',
        borderRadius: '14px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        border: '1px solid #eee',
        zIndex: 1001,
        overflow: 'hidden',
    },

    profilModalHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '18px',
    },

    profilModalAvatar: {
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: '#E8F5E9',
        border: '2px solid #2E7D32',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },

    profilModalNom: {
        color: '#333',
        fontSize: '15px',
        fontWeight: '700',
        margin: '0 0 4px',
    },

    profilModalAdresse: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },

    profilModalBouton: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 18px',
        borderTop: '1px solid #f0f0f0',
        cursor: 'pointer',
        backgroundColor: '#fafafa',
        transition: 'background-color 0.2s ease',
    },

    profilModalBoutonTexte: {
        color: '#2E7D32',
        fontSize: '13px',
        fontWeight: '600',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 998,
        backgroundColor: 'transparent',
    },
    // modal: {
    //     backgroundColor: '#fff',
    //     padding: '25px',
    //     borderRadius: '12px',
    //     width: '380px',
    //     boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    //     textAlign: 'center',
    // },
    // modalText: {
    //     fontSize: '16px',
    //     color: '#333',
    //     marginBottom: '20px',
    // },
    // modalActions: {
    //     display: 'flex',
    //     justifyContent: 'center',
    //     gap: '12px',
    // },
    // modalCancel: {
    //     backgroundColor: '#fff',
    //     color: '#666',
    //     border: '1px solid #ddd',
    //     padding: '10px 20px',
    //     borderRadius: '8px',
    //     cursor: 'pointer',
    // },
    // modalConfirm: {
    //     backgroundColor: '#f44336',
    //     color: '#fff',
    //     border: 'none',
    //     padding: '10px 20px',
    //     borderRadius: '8px',
    //     cursor: 'pointer',
    logoutModal: {
        position: 'absolute',
        top: '50px',
        right: 0,
        width: '300px',
        backgroundColor: '#fff',
        borderRadius: '14px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        border: '1px solid #eee',
        zIndex: 999,
        overflow: 'hidden',
        padding: '20px',
        textAlign: 'center',
    },

    logoutText: {
        fontSize: '15px',
        color: '#333',
        marginBottom: '18px',
        marginTop: 0,
    },

    logoutActions: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
    },

    logoutCancel: {
        backgroundColor: '#fff',
        color: '#666',
        border: '2px solid #e0e0e0',
        padding: '9px 18px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: '600',
    },

    logoutConfirm: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '9px 18px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: '600',
    },
};

export default Navbar;