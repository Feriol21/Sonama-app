import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiArrowLeft,
    FiDollarSign,
    FiCheckCircle,
    FiXCircle,
    FiImage,
    FiAlertTriangle,
    FiPlusCircle,
    FiInfo,
    FiCalendar,
} from 'react-icons/fi';

const DetailPrestation = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [prestation, setPrestation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(() => {
        const fetchPrestation = async () => {
            try {
                const response = await API.get(`/prestations/${id}`);
                setPrestation(response.data.prestation);
            } catch (error) {
                setErreur('Erreur lors du chargement de la prestation');
            }
            setLoading(false);
        };

        fetchPrestation();
    }, [id]);

    const handleAjouter = () => {
        localStorage.setItem(
            'prestations_selectionnees',
            JSON.stringify([prestation.id])
        );
        navigate('/client/demandes/nouvelle');
    };

    if (loading) return (
        <div style={styles.wrapper}>
            <div style={styles.background}></div>
            <div style={styles.overlay}></div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.content}>
                    <div style={styles.loadingContainer}>
                        <div style={styles.spinner}></div>
                        <p style={styles.loadingTexte}>Chargement de la prestation...</p>
                    </div>
                </div>
            </div>
        </div>
    );

    if (erreur) return (
        <div style={styles.wrapper}>
            <div style={styles.background}></div>
            <div style={styles.overlay}></div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.content}>
                    <div style={styles.erreurContainer}>
                        <FiAlertTriangle size={40} color="#f44336" />
                        <p style={styles.erreurTexte}>{erreur}</p>
                        <button
                            style={styles.boutonRetourErreur}
                            onClick={() => navigate('/client/prestations')}
                        >
                            Retour aux prestations
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div style={styles.wrapper}>

            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <Navbar />

            <div style={styles.page}>
                <div style={styles.content}>

                    <div style={styles.carte}>

                        <div style={styles.header}>
                            <h1 style={styles.nom}>{prestation.nom}</h1>
                            <span style={{
                                ...styles.statut,
                                backgroundColor: prestation.statut === 'Disponible'
                                    ? '#4CAF50'
                                    : '#f44336',
                            }}>
                                {prestation.statut === 'Disponible' ? (
                                    <FiCheckCircle size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                ) : (
                                    <FiXCircle size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                )}
                                {prestation.statut}
                            </span>
                        </div>

                        <div style={styles.photoContainer}>
                            {prestation.photo ? (
                                <img
                                    src={`http://127.0.0.1:8000/storage/${prestation.photo}`}
                                    alt={prestation.nom}
                                    style={styles.photo}
                                />
                            ) : (
                                <div style={styles.photoVide}>
                                    <FiImage size={40} color="#ccc" />
                                    <p style={styles.photoVideTexte}>Apercu non disponible</p>
                                </div>
                            )}
                        </div>

                        <div style={styles.separator}></div>

                        {/* ── DESCRIPTION ── */}
                        <div style={styles.descriptionSection}>
                            <h2 style={styles.sectionTitre}>
                                <FiInfo size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Description
                            </h2>
                            <p style={styles.description}>
                                {prestation.description || 'Aucune description disponible pour cette prestation.'}
                            </p>
                        </div>

                        <div style={styles.separator}></div>

                        <div style={styles.prixSection}>
                            <div style={styles.prixContainer}>
                                <div style={styles.prixIcone}>
                                    <FiDollarSign size={24} color="#2E7D32" />
                                </div>
                                <div style={styles.prixInfo}>
                                    <span style={styles.prixLabel}>Prix par hectare</span>
                                    <div style={styles.prixValeurContainer}>
                                        <span style={styles.prixValeur}>
                                            {Number(prestation.prix_par_hectare).toLocaleString('fr-FR')}
                                        </span>
                                        <span style={styles.prixUnite}>FCFA / ha</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={styles.separator}></div>

                        <div style={styles.infosSection}>
                            <div style={styles.infosGrille}>

                                <div style={styles.infoItem}>
                                    <div style={styles.infoIcone}>
                                        {prestation.statut === 'Disponible' ? (
                                            <FiCheckCircle size={16} color="#4CAF50" />
                                        ) : (
                                            <FiXCircle size={16} color="#f44336" />
                                        )}
                                    </div>
                                    <div>
                                        <span style={styles.infoLabel}>Disponibilite</span>
                                        <span style={{
                                            ...styles.infoValeur,
                                            color: prestation.statut === 'Disponible' ? '#4CAF50' : '#f44336',
                                            fontWeight: '600',
                                        }}>
                                            {prestation.statut}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {prestation.statut === 'Disponible' && (
                            <>
                                <div style={styles.separator}></div>
                                <button
                                    style={styles.boutonAjouter}
                                    onClick={handleAjouter}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = '#1B5E20';
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 6px 20px rgba(46,125,50,0.4)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = '#2E7D32';
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 4px 12px rgba(46,125,50,0.3)';
                                    }}
                                >
                                    <FiPlusCircle size={18} style={{ marginRight: '10px', verticalAlign: 'middle' }} />
                                    Faire une demande pour cette prestation
                                </button>
                            </>
                        )}

                        {prestation.statut !== 'Disponible' && (
                            <>
                                <div style={styles.separator}></div>
                                <div style={styles.indisponible}>
                                    <FiAlertTriangle size={18} color="#f44336" />
                                    <p style={styles.indisponibleTexte}>
                                        Cette prestation n'est pas disponible actuellement
                                    </p>
                                </div>
                            </>
                        )}

                    </div>

                    <button
                        style={styles.boutonRetour}
                        onClick={() => navigate('/client/prestations')}
                        onMouseEnter={(e) => {
                            e.target.style.color = '#1B5E20';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.color = '#2E7D32';
                        }}
                    >
                        <FiArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Retour aux prestations
                    </button>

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
        maxWidth: '650px',
        margin: '0 auto',
        padding: '25px 20px',
    },

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px',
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

    erreurContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '14px',
        gap: '15px',
    },
    erreurTexte: {
        color: '#f44336',
        fontSize: '16px',
        margin: 0,
    },
    boutonRetourErreur: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 25px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
    },

    carte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        padding: '28px',
        marginBottom: '18px',
    },

    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    nom: {
        color: '#1B5E20',
        fontSize: '26px',
        margin: 0,
        fontWeight: '700',
    },
    statut: {
        color: '#fff',
        padding: '7px 16px',
        borderRadius: '25px',
        fontSize: '13px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    photoContainer: {
        borderRadius: '12px',
        overflow: 'hidden',
        marginBottom: '5px',
    },
    photo: {
        width: '100%',
        height: '320px',
        objectFit: 'cover',
        display: 'block',
    },
    photoVide: {
        width: '100%',
        height: '220px',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px',
    },
    photoVideTexte: {
        color: '#bbb',
        fontSize: '14px',
    },
    separator: {
        borderBottom: '1px solid #f0f0f0',
        margin: '22px 0',
    },

    descriptionSection: {},
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 12px',
        fontWeight: '600',
    },
    description: {
        color: '#555',
        fontSize: '15px',
        lineHeight: '1.8',
        margin: 0,
    },

    prixSection: {},
    prixContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        backgroundColor: '#f8fdf8',
        padding: '18px 22px',
        borderRadius: '12px',
        border: '1px solid #e8f5e9',
    },
    prixIcone: {
        width: '50px',
        height: '50px',
        borderRadius: '12px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    prixInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
    },
    prixLabel: {
        fontSize: '12px',
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    prixValeurContainer: {
        display: 'flex',
        alignItems: 'baseline',
        gap: '6px',
    },
    prixValeur: {
        fontSize: '28px',
        color: '#2E7D32',
        fontWeight: '800',
    },
    prixUnite: {
        fontSize: '14px',
        color: '#888',
    },

    infosSection: {},
    infosGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '15px',
    },
    infoItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
    },
    infoIcone: {
        width: '36px',
        height: '36px',
        borderRadius: '10px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    infoLabel: {
        fontSize: '11px',
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        display: 'block',
        marginBottom: '3px',
    },
    infoValeur: {
        fontSize: '15px',
        color: '#333',
        fontWeight: '500',
        display: 'block',
    },

    boutonAjouter: {
        width: '100%',
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '16px',
        borderRadius: '10px',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    }, 

    indisponible: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#FFF5F5',
        padding: '14px 18px',
        borderRadius: '10px',
        border: '1px solid #FFCDD2',
    },
    indisponibleTexte: {
        color: '#c62828',
        fontSize: '14px',
        margin: 0,
    },

    boutonRetour: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
        padding: 0,
        fontWeight: '600',
        transition: 'color 0.3s ease',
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
`;
document.head.appendChild(styleSheet);

export default DetailPrestation;