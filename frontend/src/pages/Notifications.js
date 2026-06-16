import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import backgroundImage from '../assets/fond.jpg';
import {
    FiBell,
    FiCheckCircle,
    FiFilter,
    FiInbox,
    FiClock,
    FiFileText,
    FiCheck,
    FiArrowRight,
} from 'react-icons/fi';

const Notifications = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');
    

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await API.get('/notifications');
                setNotifications(response.data.notifications);
            } catch (error) {
                console.log('Erreur chargement notifications');
            }
            setLoading(false);
        };

        fetchNotifications();
    }, []);

    const notificationsFiltrees = filtre === 'tous'
        ? notifications
        : filtre === 'non_lues'
            ? notifications.filter(n => !n.lu)
            : notifications.filter(n => n.lu);

    const handleMarquerLu = async (id) => {
        try {
            await API.put(`/notifications/${id}/lu`);
            setNotifications(notifications.map(n =>
                n.id === id ? { ...n, lu: true } : n
            ));
        } catch (error) {
            console.log('Erreur');
        }
    };

    const handleMarquerToutesLues = async () => {
        try {
            const nonLues = notifications.filter(n => !n.lu);
            for (const notif of nonLues) {
                await API.put(`/notifications/${notif.id}/lu`);
            }
            setNotifications(notifications.map(n => ({ ...n, lu: true })));
        } catch (error) {
            console.log('Erreur');
        }
    };

    const handleCliquer = async (notif) => {
        if (!notif.lu) {
            await handleMarquerLu(notif.id);
        }

        if (notif.demande_id) {
            switch (user?.role) {
                case 'admin':
                    navigate(`/admin/demandes/${notif.demande_id}`);
                    break;
                case 'client':
                    navigate(`/client/demandes/${notif.demande_id}`);
                    break;
                case 'controleur':
                    navigate('/controleur/visites');
                    break;
                case 'tractoriste':
                    navigate(`/tractoriste/prestations/${notif.demande_id}`);
                    break;
                default:
                    break;
            }
        }
    };

    const getTempsEcoule = (date) => {
        const diff = new Date() - new Date(date);
        const minutes = Math.floor(diff / 60000);
        const heures = Math.floor(diff / 3600000);
        const jours = Math.floor(diff / 86400000);

        if (minutes < 1) return 'A l\'instant';
        if (minutes < 60) return `Il y a ${minutes} min`;
        if (heures < 24) return `Il y a ${heures}h`;
        if (jours < 7) return `Il y a ${jours}j`;
        return new Date(date).toLocaleDateString('fr-FR');
    };

    const nonLuesCount = notifications.filter(n => !n.lu).length;

    return (
        <div style={styles.wrapper}>

            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <Navbar />

            <div style={styles.page}>
                <div style={styles.content}>

                    {/* ══════════════════════ */}
                    {/* EN-TÊTE               */}
                    {/* ══════════════════════ */}

                    <div style={styles.headerSection}>
                        <div style={styles.headerGauche}>
                            <div style={styles.headerIcone}>
                                <FiBell size={26} color="#2E7D32" />
                                {nonLuesCount > 0 && (
                                    <span style={styles.headerBadge}>{nonLuesCount}</span>
                                )}
                            </div>
                            <div>
                                <h1 style={styles.titre}>Notifications</h1>
                                <p style={styles.sousTitre}>
                                    {nonLuesCount > 0
                                        ? `${nonLuesCount} notification${nonLuesCount > 1 ? 's' : ''} non lue${nonLuesCount > 1 ? 's' : ''}`
                                        : 'Toutes vos notifications sont lues'}
                                </p>
                            </div>
                        </div>

                        {nonLuesCount > 0 && (
                            <button
                                style={styles.boutonToutesLues}
                                onClick={handleMarquerToutesLues}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#1B5E20';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2E7D32';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <FiCheckCircle size={15} style={{ marginRight: '7px', verticalAlign: 'middle' }} />
                                Tout marquer comme lu
                            </button>
                        )}
                    </div>

                    {/* ══════════════════════ */}
                    {/* FILTRE                 */}
                    {/* ══════════════════════ */}

                    <div style={styles.filtreSection}>
                        <FiFilter size={15} color="#2E7D32" />
                        <label style={styles.filtreLabel}>Afficher :</label>
                        <select
                            value={filtre}
                            onChange={(e) => setFiltre(e.target.value)}
                            style={styles.filtreSelect}
                        >
                            <option value="tous">Toutes ({notifications.length})</option>
                            <option value="non_lues">Non lues ({nonLuesCount})</option>
                            <option value="lues">Lues ({notifications.length - nonLuesCount})</option>
                        </select>
                    </div>

                    {/* ══════════════════════ */}
                    {/* CONTENU                */}
                    {/* ══════════════════════ */}

                    {loading ? (
                        <div style={styles.loadingContainer}>
                            <div style={styles.spinner}></div>
                            <p style={styles.loadingTexte}>Chargement des notifications...</p>
                        </div>
                    ) : notificationsFiltrees.length === 0 ? (
                        <div style={styles.videContainer}>
                            <FiInbox size={45} color="#ccc" />
                            <p style={styles.videTexte}>
                                {filtre === 'non_lues'
                                    ? 'Aucune notification non lue'
                                    : filtre === 'lues'
                                        ? 'Aucune notification lue'
                                        : 'Aucune notification'}
                            </p>
                        </div>
                    ) : (
                        <div style={styles.liste}>
                            {notificationsFiltrees.map((notif) => (
                                <div
                                    key={notif.id}
                                    style={{
                                        ...styles.notifCarte,
                                        ...(notif.lu ? styles.notifLue : styles.notifNonLue),
                                    }}
                                    onClick={() => handleCliquer(notif)}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateX(4px)';
                                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.08)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateX(0)';
                                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                                    }}
                                >
                                    <div style={styles.notifContenu}>

                                        {/* Icône statut */}
                                        <div style={{
                                            ...styles.notifIcone,
                                            backgroundColor: notif.lu ? '#f5f5f5' : '#E8F5E9',
                                        }}>
                                            {notif.lu
                                                ? <FiCheckCircle size={18} color="#ccc" />
                                                : <FiBell size={18} color="#2E7D32" />
                                            }
                                        </div>

                                        {/* Texte */}
                                        <div style={styles.notifTexte}>
                                            <p style={{
                                                ...styles.notifMessage,
                                                fontWeight: notif.lu ? '400' : '600',
                                                color: notif.lu ? '#666' : '#333',
                                            }}>
                                                {notif.message}
                                            </p>

                                            <div style={styles.notifBas}>
                                                <span style={styles.notifTemps}>
                                                    <FiClock size={11} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                                    {getTempsEcoule(notif.created_at)}
                                                </span>

                                                {notif.demande_id && (
                                                    <span style={styles.notifDemande}>
                                                        <FiFileText size={11} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                                        Demande #{notif.demande_id}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div style={styles.notifActions}>
                                            {!notif.lu && (
                                                <button
                                                    style={styles.boutonLu}
                                                    title="Marquer comme lue"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleMarquerLu(notif.id);
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.backgroundColor = '#1B5E20';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.backgroundColor = '#2E7D32';
                                                    }}
                                                >
                                                    <FiCheck size={14} />
                                                </button>
                                            )}

                                            {notif.demande_id && (
                                                <div style={styles.fleche}>
                                                    <FiArrowRight size={16} color="#ccc" />
                                                </div>
                                            )}
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────
// STYLES
// ─────────────────────────────────────

const styles = {
    wrapper: {
        position: 'relative',
        minHeight: '100vh',
    },
    background: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        filter: 'blur(6px)',
        transform: 'scale(1.08)',
        zIndex: -2,
    },
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.88)',
        zIndex: -1,
    },
    page: {
        padding: '20px 20px 20px 270px',
        minHeight: '100vh',
    },
    content: {
        maxWidth: '700px',
        margin: '0 auto',
        padding: '25px 20px',
    },

    // ──────────────────────────
    // EN-TÊTE
    // ──────────────────────────

    headerSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        flexWrap: 'wrap',
        gap: '15px',
    },
    headerGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    headerIcone: {
        position: 'relative',
        width: '52px',
        height: '52px',
        borderRadius: '14px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    headerBadge: {
        position: 'absolute',
        top: '-6px',
        right: '-6px',
        backgroundColor: '#f44336',
        color: '#fff',
        fontSize: '11px',
        fontWeight: '700',
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titre: {
        color: '#1B5E20',
        fontSize: '24px',
        margin: '0 0 4px',
        fontWeight: '700',
    },
    sousTitre: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },
    boutonToutesLues: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 18px',
        borderRadius: '10px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
    },

    // ──────────────────────────
    // STATS
    // ──────────────────────────

    statsSection: {
        display: 'flex',
        gap: '12px',
        marginBottom: '18px',
    },
    statCarte: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        borderTop: '3px solid #2E7D32',
    },
    statCarteActive: {
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
    },
    statNombre: {
        fontSize: '24px',
        fontWeight: '800',
        color: '#2E7D32',
        display: 'block',
        marginBottom: '4px',
    },
    statLabel: {
        fontSize: '12px',
        color: '#888',
        fontWeight: '500',
    },

    // ──────────────────────────
    // FILTRE
    // ──────────────────────────

    filtreSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '18px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '14px 20px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    filtreLabel: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#333',
    },
    filtreSelect: {
        padding: '8px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        color: '#333',
        backgroundColor: '#fff',
        cursor: 'pointer',
        outline: 'none',
        minWidth: '200px',
        fontFamily: 'inherit',
    },

    // ──────────────────────────
    // LOADING
    // ──────────────────────────

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '14px',
    },
    spinner: {
        width: '36px',
        height: '36px',
        border: '4px solid #e0e0e0',
        borderTop: '4px solid #2E7D32',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '12px',
    },
    loadingTexte: {
        color: '#888',
        fontSize: '14px',
    },

    // ──────────────────────────
    // VIDE
    // ──────────────────────────

    videContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '14px',
        gap: '12px',
    },
    videTexte: {
        color: '#999',
        fontSize: '15px',
        margin: 0,
    },

    // ──────────────────────────
    // LISTE
    // ──────────────────────────

    liste: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },

    // ──────────────────────────
    // CARTE NOTIFICATION
    // ──────────────────────────

    notifCarte: {
        padding: '16px 20px',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    },
    notifNonLue: {
        backgroundColor: 'rgba(232,245,233,0.95)',
        borderLeft: '4px solid #2E7D32',
    },
    notifLue: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderLeft: '4px solid transparent',
    },
    notifContenu: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
    },
    notifIcone: {
        width: '42px',
        height: '42px',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    notifTexte: {
        flex: 1,
    },
    notifMessage: {
        fontSize: '14px',
        margin: '0 0 6px',
        lineHeight: '1.5',
    },
    notifBas: {
        display: 'flex',
        gap: '14px',
        alignItems: 'center',
    },
    notifTemps: {
        fontSize: '12px',
        color: '#999',
        display: 'flex',
        alignItems: 'center',
    },
    notifDemande: {
        fontSize: '12px',
        color: '#2E7D32',
        fontWeight: '600',
        backgroundColor: '#E8F5E9',
        padding: '2px 10px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
    },
    notifActions: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexShrink: 0,
    },
    boutonLu: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'all 0.3s ease',
        flexShrink: 0,
    },
    fleche: {
        display: 'flex',
        alignItems: 'center',
    },
};

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    select:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default Notifications;