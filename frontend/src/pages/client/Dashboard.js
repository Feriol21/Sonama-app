import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiClock,
    FiDollarSign,
    FiLoader,
    FiTruck,
    FiCheckCircle,
    FiXCircle,
    FiThumbsUp,
    FiThumbsDown,
    FiFileText,
    FiClipboard,
    FiUser,
    FiGrid,
    FiInbox,
    FiPlusCircle,
    FiAlertCircle,
} from 'react-icons/fi';

const Dashboard = () => {

    const { user } = useAuth();
    const navigate = useNavigate();
    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDemandes = async () => {
            try {
                const response = await API.get('/demandes/mes-demandes');
                setDemandes(response.data.demandes);
            } catch (error) {
                console.log('Erreur chargement demandes');
            }
            setLoading(false);
        };

        fetchDemandes();
    }, []);

    const enAttente = demandes.filter(d => d.statut === 'En attente').length;
    const attentePaiement = demandes.filter(d => d.statut === 'En attente de paiement').length;
    const enAttenteDemarrage = demandes.filter(d => d.statut === 'En attente de démarrage').length;
    const demarrees = demandes.filter(d => d.statut === 'Démarrée').length;
    const terminees = demandes.filter(d => d.statut === 'Terminée').length;

    const getStatutColor = (statut) => {
        switch (statut) {
            case 'En attente': return '#fcd307';
            case 'Visite confirmée': return '#1B5E20';
            case 'Visite effectuée': return '#1B5E20';
            case 'Prestation acceptée': return '#1B5E20';
            case 'Prestation refusée': return '#f44336';
            case 'En attente de paiement': return '#fcd307';
            case 'Prestation confirmée': return '#1B5E20';
            case 'En attente de démarrage': return '#fcd307';
            case 'Démarrée': return '#2E7D32';
            case 'Terminée': return '#1B5E20';
            case 'Annulée': return '#f44336';
            default: return '#333';
        }
    };

    const getStatutIcone = (statut) => {
        const size = 20;

        switch (statut) {
            case 'En attente':
                return <FiClock size={size} color="#fcd307" />;
            case 'Visite confirmée':
                return <FiClipboard size={size} color="#1B5E20" />;
            case 'Visite effectuée':
                return <FiCheckCircle size={size} color="#1B5E20" />;
            case 'Prestation acceptée':
                return <FiThumbsUp size={size} color="#1B5E20" />;
            case 'Prestation refusée':
                return <FiThumbsDown size={size} color="#f44336" />;
            case 'En attente de paiement':
                return <FiDollarSign size={size} color="#fcd307" />;
            case 'Prestation confirmée':
                return <FiCheckCircle size={size} color="#1B5E20" />;
            case 'En attente de démarrage':
                return <FiLoader size={size} color="#fcd307" />;
            case 'Démarrée':
                return <FiTruck size={size} color="#2E7D32" />;
            case 'Terminée':
                return <FiCheckCircle size={size} color="#1B5E20" />;
            case 'Annulée':
                return <FiXCircle size={size} color="#f44336" />;
            default:
                return <FiFileText size={size} color="#333" />;
        }
    };

    return (
        <div style={styles.wrapper}>
 
            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <Navbar />

            <div style={styles.page}>
                <div style={styles.content}>

            <div style={styles.welcomeSection}>
                <div style={styles.welcomeTexte}>                 
                        <p style={styles.welcomeSous}>
                            {user?.nom} {user?.prenom},   Bienvenue sur votre espace personnel SoNaMA 
                        </p>
                    </div>
                </div>

                    <div style={styles.statsSection}>
                        <h2 style={styles.sectionTitre}>Aperçu de vos demandes</h2>

                        <div style={styles.cartes}>

                            <div
                                style={{...styles.carte, borderTop: '4px solid #fcd307'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiClock size={28} color="#fcd307" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#fcd307'}}>{enAttente}</p>
                                <p style={styles.carteLabel}>En attente</p>
                            </div>

                            <div
                                style={{...styles.carte, borderTop: '4px solid #fcd307'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiDollarSign size={28} color="#fcd307" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#fcd307'}}>{attentePaiement}</p>
                                <p style={styles.carteLabel}>Attente paiement</p>
                            </div>

                            <div
                                style={{...styles.carte, borderTop: '4px solid #fcd307'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiLoader size={28} color="#fcd307" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#fcd307'}}>{enAttenteDemarrage}</p>
                                <p style={styles.carteLabel}>Attente demarrage</p>
                            </div>

                            <div
                                style={{...styles.carte, borderTop: '4px solid #2E7D32'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiTruck size={28} color="#2E7D32" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#2E7D32'}}>{demarrees}</p>
                                <p style={styles.carteLabel}>En cours</p>
                            </div>

                            <div
                                style={{...styles.carte, borderTop: '4px solid #1B5E20'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiCheckCircle size={28} color="#1B5E20" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#1B5E20'}}>{terminees}</p>
                                <p style={styles.carteLabel}>Terminees</p>
                            </div>

                        </div>
                    </div>

                    <div style={styles.actionSection}>
                        <button
                            style={styles.boutonNouvelle}
                            onClick={() => navigate('/client/demandes/nouvelle')}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = '#1B5E20';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = '#2E7D32';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        >
                            + Nouvelle demande
                        </button>
                    </div>


                    <div style={styles.raccourcisSection}>
                        <div
                            style={styles.raccourci}
                            onClick={() => navigate('/client/prestations')}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                            }}
                        >
                            <FiGrid size={24} color="#2E7D32" />
                            <span style={styles.raccourciTexte}>Voir les prestations</span>
                        </div>

                        <div
                            style={styles.raccourci}
                            onClick={() => navigate('/client/demandes')}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                            }}
                        >
                            <FiClipboard size={24} color="#2E7D32" />
                            <span style={styles.raccourciTexte}>Mes demandes</span>
                        </div>

                        <div
                            style={styles.raccourci}
                            onClick={() => navigate('/client/profil')}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                            }}
                        >
                            <FiUser size={24} color="#2E7D32" />
                            <span style={styles.raccourciTexte}>Mon profil</span>
                        </div>
                    </div>


                    <div style={styles.demandesSection}>
                        <div style={styles.demandesHeader}>
                            <h2 style={styles.sectionTitre}>Dernieres demandes</h2>
                            <button
                                style={styles.voirTout}
                                onClick={() => navigate('/client/demandes')}
                            >
                                Voir tout →
                            </button>
                        </div>

                        {loading ? (
                            <div style={styles.loadingContainer}>
                                <div style={styles.spinner}></div>
                                <p style={styles.loadingTexte}>Chargement...</p>
                            </div>
                        ) : demandes.length === 0 ? (
                            <div style={styles.videContainer}>
                                <FiInbox size={40} color="#ccc" />
                                <p style={styles.videTexte}>
                                    Vous n'avez pas encore fait de demande
                                </p>
                                <button
                                    style={styles.boutonPremiere}
                                    onClick={() => navigate('/client/demandes/nouvelle')}
                                >
                                    <FiPlusCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Faire ma premiere demande
                                </button>
                            </div>
                        ) : (
                            <div style={styles.demandesListe}>
                                {demandes.slice(0, 5).map((demande) => (
                                    <div
                                        key={demande.id}
                                        style={styles.demandeCarte}
                                        onClick={() => navigate(`/client/demandes/${demande.id}`)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateX(4px)';
                                            e.currentTarget.style.borderLeftColor = getStatutColor(demande.statut);
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateX(0)';
                                            e.currentTarget.style.borderLeftColor = '#eee';
                                        }}
                                    >
                                        <div style={styles.demandeGauche}>
                                            <span style={styles.demandeIcone}>
                                                {getStatutIcone(demande.statut)}
                                            </span>
                                            <div style={styles.demandeInfo}>
                                                <p style={styles.demandeNumero}>
                                                    Demande #{demande.id}
                                                </p>
                                                <p style={styles.demandeDetails}>
                                                    {demande.localisation} • {demande.superficie} ha •{' '}
                                                    {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                                                </p>
                                            </div>
                                        </div>

                                        <div style={styles.demandeDroite}>
                                            <span style={{
                                                ...styles.demandeStatut,
                                                backgroundColor: getStatutColor(demande.statut),
                                            }}>
                                                {demande.statut}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};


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
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '25px 20px',
    },

    welcomeSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '25px 30px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        flexWrap: 'wrap',
        gap: '15px',
        marginTop: '-40px',
    },
    welcomeTexte: {},
    welcomeBonjour: {
        color: '#888',
        fontSize: '14px',
        margin: '0 0 3px',
    },
    welcomeNom: {
        color: '#1B5E20',
        fontSize: '26px',
        margin: '0 0 5px',
        fontWeight: '700',
    },
    welcomeSous: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },
    boutonNouvelle: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '14px 28px',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        display: 'flex',
        alignItems: 'center',
    },

    sectionTitre: {
        color: '#333',
        fontSize: '18px',
        margin: '0 0 18px',
        fontWeight: '600',
        marginTop: '-2px',
    },

    statsSection: {
        marginBottom: '25px',
    },
    cartes: {
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap',
    },
    carte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 20px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        flex: '1',
        minWidth: '170px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        cursor: 'default',
    },
    carteIcone: {
        marginBottom: '8px',
        display: 'flex',
        justifyContent: 'center',
    },
    carteNombre: {
        fontSize: '32px',
        fontWeight: '800',
        margin: '0 0 4px',
    },
    carteLabel: {
        fontSize: '13px',
        color: '#888',
        margin: 0,
        fontWeight: '500',
    },


    raccourcisSection: {
        display: 'flex',
        gap: '15px',
        marginBottom: '25px',
        flexWrap: 'wrap',
    },
    raccourci: {
        flex: '1',
        minWidth: '200px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },
    raccourciTexte: {
        color: '#333',
        fontSize: '14px',
        fontWeight: '600',
    },

    demandesSection: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    demandesHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '5px',
    },
    voirTout: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: 'none',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
    },

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px',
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
        textAlign: 'center',
        padding: '35px',
    },
    videTexte: {
        color: '#999',
        fontSize: '15px',
        marginBottom: '15px',
        marginTop: '10px',
    },
    boutonPremiere: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 25px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
    },

    demandesListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    demandeCarte: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px',
        backgroundColor: '#fafafa',
        borderRadius: '10px',
        borderLeft: '4px solid #eee',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },
    demandeGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
    },
    demandeIcone: {
        display: 'flex',
        alignItems: 'center',
    },
    demandeInfo: {},
    demandeNumero: {
        color: '#333',
        fontSize: '15px',
        fontWeight: '600',
        margin: '0 0 3px',
    },
    demandeDetails: {
        color: '#999',
        fontSize: '12px',
        margin: 0,
    },
    demandeDroite: {},
    demandeStatut: {
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: '11px',
        fontWeight: '600',
        whiteSpace: 'nowrap',
    },
    actionSection: {
        marginTop: '10px',
        marginBottom: '25px',
        display: 'flex',
        justifyContent: 'flex-start',
    },
};


const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(styleSheet);

export default Dashboard;