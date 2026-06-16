import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiClipboard,
    FiCheckCircle,
    FiClock,
    FiUser,
    FiMapPin,
    FiMaximize,
    FiCalendar,
    FiGrid,
    FiFilter,
    FiInbox,
    FiSend,
    FiArrowRight,
} from 'react-icons/fi';

const MesVisites = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [visites, setVisites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');

    useEffect(() => {
        const fetchVisites = async () => {
            try {
                const response = await API.get('/visites');
                setVisites(response.data.visites);
            } catch (error) {
                console.log('Erreur chargement visites');
            }
            setLoading(false);
        };

        fetchVisites();
    }, []);

    const aEffectuer = visites.filter(v => v.statut === 'Visite confirmée');
    const effectuees = visites.filter(v => v.statut !== 'Visite confirmée');

    const visitesFiltrees = filtre === 'tous'
        ? visites
        : filtre === 'a_effectuer'
            ? aEffectuer
            : effectuees;

    return (
        <div style={styles.wrapper}>

            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <Navbar />

            <div style={styles.page}>
                <div style={styles.content}>

                    <div style={styles.headerSection}>
                        <div style={styles.headerIcone}>
                            <FiClipboard size={28} color="#2E7D32" />
                        </div>
                        <div>
                            <h1 style={styles.titre}>Mes visites de terrain</h1>
                            <p style={styles.bienvenue}>
                                Bienvenue, {user?.prenom} {user?.nom}
                            </p>
                        </div>
                    </div>

                    <div style={styles.stats}>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #2196F3'}}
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
                                <FiClock size={22} color="#2196F3" />
                            </div>
                            <p style={{...styles.statNombre, color: '#2196F3'}}>
                                {aEffectuer.length}
                            </p>
                            <p style={styles.statLabel}>A effectuer</p>
                        </div>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #4CAF50'}}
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
                                <FiCheckCircle size={22} color="#4CAF50" />
                            </div>
                            <p style={{...styles.statNombre, color: '#4CAF50'}}>
                                {effectuees.length}
                            </p>
                            <p style={styles.statLabel}>Effectuees</p>
                        </div>

                        <div
                            style={{...styles.statCarte, borderTop: '4px solid #FF9800'}}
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
                                <FiGrid size={22} color="#FF9800" />
                            </div>
                            <p style={{...styles.statNombre, color: '#FF9800'}}>
                                {visites.length}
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
                            <option value="tous">Toutes les visites ({visites.length})</option>
                            <option value="a_effectuer">A effectuer ({aEffectuer.length})</option>
                            <option value="effectuees">Effectuees ({effectuees.length})</option>
                        </select>
                    </div>

                    {loading ? (
                        <div style={styles.loadingContainer}>
                            <div style={styles.spinner}></div>
                            <p style={styles.loadingTexte}>Chargement des visites...</p>
                        </div>
                    ) : visitesFiltrees.length === 0 ? (
                        <div style={styles.videContainer}>
                            <FiInbox size={45} color="#ccc" />
                            <p style={styles.videTexte}>
                                Aucune visite {filtre !== 'tous' ? 'avec ce statut' : ''}
                            </p>
                        </div>
                    ) : (
                        <div style={styles.visitesListe}>
                            {visitesFiltrees.map((visite) => (
                                <div key={visite.id} style={styles.visiteCarte}>
                                         
                                    <div style={styles.visiteHeader}>
                                        <h3 style={styles.visiteNumero}>
                                            Demande #{visite.id}
                                        </h3>
                                        <span style={{
                                            ...styles.visiteStatut,
                                            backgroundColor: visite.statut === 'Visite confirmée'
                                                ? '#2196F3'
                                                : '#4CAF50',
                                        }}>
                                            {visite.statut === 'Visite confirmée' ? (
                                                <FiClock size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                            ) : (
                                                <FiCheckCircle size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                            )}
                                            {visite.statut === 'Visite confirmée' ? 'A effectuer' : 'Effectuee'}
                                        </span>
                                    </div>
  
                                    <div style={styles.visiteInfos}>

                                        <div style={styles.visiteInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiUser size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.visiteLabel}>Client</span>
                                                <span style={styles.visiteValeur}>
                                                    {visite.client?.nom} {visite.client?.prenom}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={styles.visiteInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiMapPin size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.visiteLabel}>Localisation</span>
                                                <span style={styles.visiteValeur}>
                                                    {visite.localisation}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={styles.visiteInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiMaximize size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.visiteLabel}>Superficie</span>
                                                <span style={styles.visiteValeur}>
                                                    {visite.superficie} ha
                                                </span>
                                            </div>
                                        </div>

                                        <div style={styles.visiteInfo}>
                                            <div style={styles.infoIcone}>
                                                <FiCalendar size={13} color="#2E7D32" />
                                            </div>
                                            <div>
                                                <span style={styles.visiteLabel}>Date souhaitee</span>
                                                <span style={styles.visiteValeur}>
                                                    {new Date(visite.date_visite_souhaitee).toLocaleDateString('fr-FR')} a {visite.heure_visite_souhaitee}
                                                </span>
                                            </div>
                                        </div>

                                    </div>

                                    {visite.prestations && visite.prestations.length > 0 && (
                                        <div style={styles.visitePrestations}>
                                            {visite.prestations.map((p) => (
                                                <span key={p.id} style={styles.tag}>
                                                    {p.nom}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {visite.statut === 'Visite confirmée' ? (
                                        <button
                                            style={styles.boutonRapport}
                                            onClick={() => navigate(`/controleur/rapport/${visite.id}`)}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = '#1B5E20';
                                                e.currentTarget.style.transform = 'translateY(-1px)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#2E7D32';
                                                e.currentTarget.style.transform = 'translateY(0)';
                                            }}
                                        >
                                            <FiSend size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                            Soumettre le rapport
                                            <FiArrowRight size={16} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
                                        </button>
                                    ) : (
                                        <div style={styles.visiteEffectuee}>
                                            <FiCheckCircle size={18} color="#4CAF50" />
                                            <span style={styles.visiteEffectueeTexte}>
                                                Rapport soumis
                                            </span>
                                        </div>
                                    )}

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
        minWidth: '220px',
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

    visitesListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
    },
    visiteCarte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 24px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
    },
    visiteHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
    },
    visiteNumero: {
        color: '#1B5E20',
        fontSize: '17px',
        margin: 0,
        fontWeight: '700',
    },
    visiteStatut: {
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    visiteInfos: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px',
        marginBottom: '14px',
        backgroundColor: '#fafafa',
        padding: '14px',
        borderRadius: '10px',
    },
    visiteInfo: {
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
    visiteLabel: {
        fontSize: '11px',
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        display: 'block',
        marginBottom: '2px',
    },
    visiteValeur: {
        fontSize: '13px',
        color: '#333',
        fontWeight: '500',
        display: 'block',
    },

    visitePrestations: {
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

    // ──────────────────────────
    // BOUTON / STATUT
    // ──────────────────────────

    boutonRapport: {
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
    visiteEffectuee: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        backgroundColor: '#F1F8E9',
        padding: '12px',
        borderRadius: '10px',
        border: '1px solid #C5E1A5',
    },
    visiteEffectueeTexte: {
        color: '#2E7D32',
        fontWeight: '600',
        fontSize: '14px',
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

export default MesVisites;