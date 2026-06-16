import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiTruck,
    FiCheckCircle,
    FiClock,
    FiUser,
    FiPhone,
    FiMapPin,
    FiMaximize,
    FiGrid,
    FiFilter,
    FiInbox,
    FiArrowRight,
} from 'react-icons/fi';

const MesPrestations = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [prestations, setPrestations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');

    useEffect(() => {
        const fetchPrestations = async () => {
            try {
                const response = await API.get('/tractoriste/prestations');
                setPrestations(response.data.prestations);
            } catch (error) {
                console.log('Erreur chargement prestations');
            }
            setLoading(false);
        };

        fetchPrestations();
    }, []);

    const enAttenteDemarrage = prestations.filter(p => p.statut === 'En attente de démarrage');
    const demarrees = prestations.filter(p => p.statut === 'Démarrée');
    const terminees = prestations.filter(p => p.statut === 'Terminée');

    const prestationsFiltrees = filtre === 'tous'
        ? prestations
        : filtre === 'en_attente'
            ? enAttenteDemarrage
            : filtre === 'demarrees'
                ? demarrees
                : terminees;

    const getStatutColor = (statut) => {
        switch (statut) {
            case 'En attente de démarrage': return '#fcd307';
            case 'Démarrée': return '#2E7D32';
            case 'Terminée': return '#1B5E20';
            default: return '#333';
        }
    };

    const getStatutIcone = (statut) => {
        switch (statut) {
            case 'En attente de démarrage':
                return <FiClock size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            case 'Démarrée':
                return <FiTruck size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            case 'Terminée':
                return <FiCheckCircle size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            default:
                return null;
        }
    };

    return (
        <div style={styles.wrapper}>

            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <Navbar />

            <div style={styles.page}>
                <div style={styles.content}>



                    

                    <div style={styles.headerSection}>
                        <div style={styles.headerIcone}>
                            <FiTruck size={28} color="#2E7D32" />
                        </div>
                        <div>
                            <h1 style={styles.titre}>Mes prestations</h1>
                            <p style={styles.bienvenue}>
                                Bienvenue, {user?.prenom} {user?.nom}
                            </p>
                        </div>
                    </div>

                    <div style={styles.stats}>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #fcd307'}}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                            }}
                        >
                            <div style={styles.statIcone}>
                                <FiClock size={22} color="#fcd307" />
                            </div>
                            <p style={{...styles.statNombre, color: '#fcd307'}}>
                                {enAttenteDemarrage.length}
                            </p>
                            <p style={styles.statLabel}>En attente</p>
                        </div>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #2E7D32'}}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                            }}
                        >
                            <div style={styles.statIcone}>
                                <FiTruck size={22} color="#2E7D32" />
                            </div>
                            <p style={{...styles.statNombre, color: '#2E7D32'}}>
                                {demarrees.length}
                            </p>
                            <p style={styles.statLabel}>En cours</p>
                        </div>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #1B5E20'}}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                            }}
                        >
                            <div style={styles.statIcone}>
                                <FiCheckCircle size={22} color="#1B5E20" />
                            </div>
                            <p style={{...styles.statNombre, color: '#1B5E20'}}>
                                {terminees.length}
                            </p>
                            <p style={styles.statLabel}>Terminees</p>
                        </div>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #2E7D32'}}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1) ';
                            }}
                        >
                            <div style={styles.statIcone}>
                                <FiGrid size={22} color="#2E7D32" />
                            </div>
                            <p style={{...styles.statNombre, color: '#2E7D32'}}>
                                {prestations.length}
                            </p>
                            <p style={styles.statLabel}>Total</p>
                        </div>

                    </div>

                    <div style={styles.filtreSection}>
                        <FiFilter size={15} color="#2E7D32" />
                        <label style={styles.filtreLabel}>Filtrer :</label>
                        <select
                            value={filtre}
                            onChange={(e) => setFiltre(e.target.value)}
                            style={styles.filtreSelect}
                        >
                            <option value="tous">Toutes ({prestations.length})</option>
                            <option value="en_attente">En attente ({enAttenteDemarrage.length})</option>
                            <option value="demarrees">En cours ({demarrees.length})</option>
                            <option value="terminees">Terminees ({terminees.length})</option>
                        </select>
                    </div>

                    {loading ? (
                        <div style={styles.loadingContainer}>
                            <div style={styles.spinner}></div>
                            <p style={styles.loadingTexte}>Chargement des prestations...</p>
                        </div>
                    ) : prestationsFiltrees.length === 0 ? (
                        <div style={styles.videContainer}>
                            <FiInbox size={45} color="#ccc" />
                            <p style={styles.videTexte}>
                                Aucune prestation {filtre !== 'tous' ? 'avec ce statut' : ''}
                            </p>
                        </div>
                    ) : (
                        <div style={styles.prestationsListe}>
                            {prestationsFiltrees.map((prestation) => (
                                <div key={prestation.id} style={styles.prestationCarte}>

                                    <div style={styles.prestationHeader}>
                                        <div style={styles.prestationHeaderGauche}>
                                            <h3 style={styles.prestationNumero}>
                                                Demande #{prestation.id}
                                            </h3>
                                        </div>
                                        <span style={{
                                            ...styles.prestationStatut,
                                            backgroundColor: getStatutColor(prestation.statut),
                                        }}>
                                            {getStatutIcone(prestation.statut)}
                                            {prestation.statut}
                                        </span>
                                    </div>

                                    <div style={styles.prestationInfos}>

                                        <div style={styles.prestationInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiUser size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.prestationLabel}>Client</span>
                                                <span style={styles.prestationValeur}>
                                                    {prestation.client?.nom} {prestation.client?.prenom}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={styles.prestationInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiPhone size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.prestationLabel}>Telephone</span>
                                                <span style={styles.prestationValeur}>
                                                    {prestation.client?.telephone}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={styles.prestationInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiMapPin size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.prestationLabel}>Localisation</span>
                                                <span style={styles.prestationValeur}>
                                                    {prestation.localisation}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={styles.prestationInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiMaximize size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.prestationLabel}>Superficie</span>
                                                <span style={styles.prestationValeur}>
                                                    {prestation.superficie} ha
                                                </span>
                                            </div>
                                        </div>

                                    </div>

                                    {/* ── TAGS ── */}
                                    {prestation.prestations && prestation.prestations.length > 0 && (
                                        <div style={styles.prestationTags}>
                                            {prestation.prestations.map((p) => (
                                                <span key={p.id} style={styles.tag}>
                                                    {p.nom}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <button
                                        style={styles.boutonVoir}
                                        onClick={() => navigate(`/tractoriste/prestations/${prestation.id}`)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = '#1B5E20';
                                            e.currentTarget.style.transform = 'translateY(-1px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = '#2E7D32';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                        }}
                                    >
                                        Voir les details
                                        <FiArrowRight size={16} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
                                    </button>

                                </div>
                            ))}
                        </div>
                    )}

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
        maxWidth: '900px',
        margin: '0 auto',
        padding: '25px 20px',
    },

    headerSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '22px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    headerIcone: {
        width: '56px',
        height: '56px',
        borderRadius: '14px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    titre: {
        color: '#1B5E20',
        fontSize: '24px',
        margin: '0 0 4px',
        fontWeight: '700',
    },
    bienvenue: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },

    stats: {
        display: 'flex',
        gap: '14px',
        marginBottom: '20px',
        flexWrap: 'wrap',
    },
    statCarte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '18px 16px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        flex: '1',
        minWidth: '150px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        cursor: 'default',
    },
    statIcone: {
        marginBottom: '8px',
        display: 'flex',
        justifyContent: 'center',
    },
    statNombre: {
        fontSize: '28px',
        fontWeight: '800',
        margin: '0 0 4px',
    },
    statLabel: {
        fontSize: '12px',
        color: '#888',
        margin: 0,
        fontWeight: '500',
    },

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

    prestationsListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
    },

    prestationCarte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 24px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
    },
    prestationHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '18px',
    },
    prestationHeaderGauche: {},
    prestationNumero: {
        color: '#1B5E20',
        fontSize: '17px',
        margin: 0,
        fontWeight: '700',
    },
    prestationStatut: {
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    prestationInfos: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '14px',
        marginBottom: '14px',
        backgroundColor: '#fafafa',
        padding: '14px',
        borderRadius: '10px',
    },
    prestationInfo: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
    },
    infoIcone: {
        width: '30px',
        height: '30px',
        borderRadius: '8px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    prestationLabel: {
        fontSize: '11px',
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        display: 'block',
        marginBottom: '2px',
    },
    prestationValeur: {
        fontSize: '14px',
        color: '#333',
        fontWeight: '500',
        display: 'block',
    },

    prestationTags: {
        display: 'flex',
        gap: '6px',
        flexWrap: 'wrap',
        marginBottom: '14px',
    },
    tag: {
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '600',
    },

    boutonVoir: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        width: '100%',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.25)',
        display: 'flex',
        justifyContent: 'center',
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

export default MesPrestations;