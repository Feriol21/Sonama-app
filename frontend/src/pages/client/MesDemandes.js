import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import SelectStatut from '../../components/SelectStatut';
import Pagination from '../../components/Pagination';
import {
    FiPlusCircle,
    FiEye,
    FiDollarSign,
    FiXCircle,
    FiFilter,
    FiInbox,
    FiCalendar,
    FiMapPin,
    FiMaximize,
    FiGrid,
} from 'react-icons/fi';

const MesDemandes = () => {

    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');
    const [page, setPage] = useState(1);
    const itemsParPage = 5;
    const navigate = useNavigate();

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

    const demandesFiltrees = filtre === 'tous'
        ? demandes
        : demandes.filter(d => d.statut === filtre);

    const demandesPaginees = demandesFiltrees.slice(
        (page - 1) * itemsParPage,
        page * itemsParPage
    );    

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

    const handleAnnuler = async (id) => {
        const confirmer = window.confirm('Voulez-vous vraiment annuler cette demande ?');
        if (!confirmer) return;

        try {
            await API.put(`/demandes/${id}/annuler`);
            setDemandes(demandes.map(d =>
                d.id === id ? { ...d, statut: 'Annulée' } : d
            ));
        } catch (error) {
            alert('Erreur lors de l\'annulation');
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
                        <div>
                            <h1 style={styles.titre}>Mes demandes</h1>
                            <p style={styles.sousTitre}>
                                {demandes.length} demande{demandes.length > 1 ? 's' : ''} au total
                            </p>
                        </div>

                        <button
                            style={styles.boutonNouvelle}
                            onClick={() => navigate('/client/demandes/nouvelle')}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#1B5E20';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#2E7D32';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <FiPlusCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Nouvelle demande
                        </button>
                    </div>


                    <div style={styles.filtreSection}>
                        <div style={styles.filtreGauche}>
                            <FiFilter size={16} color="#2E7D32" />
                            <label style={styles.filtreLabel}>Filtrer par statut :</label>
                        </div>
                        

                        <SelectStatut
                            value={filtre}
                            onChange={(val) => {
                                    setFiltre(val);
                                    setPage(1);
                            }}
                            options="demandes"
                        />

                        {filtre !== 'tous' && (
                            <button
                                style={styles.filtreReset}
                                onClick={() => setFiltre('tous')}
                            >
                                Reinitialiser
                            </button>
                        )}
                    </div>


                    {loading ? (
                        <div style={styles.loadingContainer}>
                            <div style={styles.spinner}></div>
                            <p style={styles.loadingTexte}>Chargement de vos demandes...</p>
                        </div>
                    ) : demandesFiltrees.length === 0 ? (
                        <div style={styles.videContainer}>
                            <FiInbox size={45} color="#ccc" />
                            <p style={styles.videTexte}>
                                {filtre !== 'tous'
                                    ? `Aucune demande avec le statut "${filtre}"`
                                    : 'Vous n\'avez pas encore fait de demande'}
                            </p>
                            {filtre === 'tous' && (
                                <button
                                    style={styles.boutonPremiere}
                                    onClick={() => navigate('/client/demandes/nouvelle')}
                                >
                                    <FiPlusCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Faire ma premiere demande
                                </button>
                            )}
                        </div>
                    ) : (
                        <div style={styles.demandesListe}>
                            {demandesPaginees.map((demande, index) => (
                                <div key={demande.id} style={styles.demandeCarte}>

                                    <div style={styles.demandeHeader}>
                                        <div style={styles.demandeHeaderGauche}>
                                            <span style={styles.demandeNumero}>
                                                Demande #{demande.id}
                                            </span>
                                            <span style={styles.demandeDate}>
                                                <FiCalendar size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                                {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                                            </span>
                                        </div>
                                        <span style={{
                                            ...styles.statutBadge,
                                            backgroundColor: getStatutColor(demande.statut),
                                        }}>
                                            {demande.statut}
                                        </span>
                                    </div>

                                    <div style={styles.demandeInfos}>

                                        <div style={styles.demandeInfo}>
                                            <FiMapPin size={14} color="#2E7D32" />
                                            <div>
                                                <span style={styles.demandeInfoLabel}>Localisation</span>
                                                <span style={styles.demandeInfoValeur}>{demande.localisation}</span>
                                            </div>
                                        </div>

                                        <div style={styles.demandeInfo}>
                                            <FiMaximize size={14} color="#2E7D32" />
                                            <div>
                                                <span style={styles.demandeInfoLabel}>Superficie</span>
                                                <span style={styles.demandeInfoValeur}>{demande.superficie} ha</span>
                                            </div>
                                        </div>

                                        <div style={styles.demandeInfo}>
                                            <FiGrid size={14} color="#2E7D32" />
                                            <div>
                                                <span style={styles.demandeInfoLabel}>Prestations</span>
                                                <span style={styles.demandeInfoValeur}>
                                                    {demande.prestations && demande.prestations.length > 0
                                                        ? demande.prestations.map(p => p.nom).join(', ')
                                                        : '-'}
                                                </span>
                                            </div>
                                        </div>

                                    </div>

                                    <div style={styles.demandeActions}>

                                        <button
                                            style={styles.boutonVoir}
                                            onClick={() => navigate(`/client/demandes/${demande.id}`)}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = '#2E7D32';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#2E7D32';
                                            }}
                                        >
                                            <FiEye size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Voir les details
                                        </button>

                                        {demande.statut === 'En attente de paiement' && (
                                            <button
                                                style={styles.boutonPayer}
                                                onClick={() => navigate(`/client/paiement/${demande.id}`)}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = '#fcd307';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = '#fcd307';
                                                }}
                                            >
                                                <FiDollarSign size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                                Payer maintenant
                                            </button>
                                        )}

                                        {!['Terminée', 'Annulée', 'En attente de démarrage', 'Démarrée'].includes(demande.statut) && (
                                            <button
                                                style={styles.boutonAnnuler}
                                                onClick={() => handleAnnuler(demande.id)}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'rgba(244,67,54,0.1)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'transparent';
                                                }}
                                            >
                                                <FiXCircle size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                                Annuler
                                            </button>
                                        )}

                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                            <Pagination
                            totalItems={demandesFiltrees.length}
                            itemsParPage={itemsParPage}
                            pageActuelle={page}
                            onChangerPage={(p) => setPage(p)}
                        />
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
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '25px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        flexWrap: 'wrap',
        gap: '15px',
    },
    titre: {
        color: '#1B5E20',
        fontSize: '26px',
        margin: '0 0 4px',
        fontWeight: '700',
    },
    sousTitre: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },
    boutonNouvelle: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 22px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        display: 'flex',
        alignItems: 'center',
    },

    filtreSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '16px 22px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        flexWrap: 'wrap',
    },
    filtreGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    filtreLabel: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#333',
    },
    filtreSelect: {
        padding: '9px 15px',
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
    filtreReset: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '8px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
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
        textAlign: 'center',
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
        display: 'flex',
        alignItems: 'center',
        marginTop: '5px',
    },

    demandesListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
    },
    demandeCarte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        padding: '20px 24px',
        transition: 'all 0.3s ease',
    },

    demandeHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
    },
    demandeHeaderGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    demandeNumero: {
        color: '#1B5E20',
        fontSize: '16px',
        fontWeight: '700',
    },
    demandeDate: {
        color: '#999',
        fontSize: '12px',
        backgroundColor: '#f5f5f5',
        padding: '4px 10px',
        borderRadius: '15px',
    },
    statutBadge: {
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        whiteSpace: 'nowrap',
    },

    demandeInfos: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginBottom: '18px',
        padding: '14px',
        backgroundColor: '#fafafa',
        borderRadius: '10px',
    },
    demandeInfo: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '8px',
    },
    demandeInfoLabel: {
        fontSize: '11px',
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        display: 'block',
        marginBottom: '2px',
    },
    demandeInfoValeur: {
        fontSize: '13px',
        color: '#333',
        fontWeight: '500',
        display: 'block',
    },

    demandeActions: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        borderTop: '1px solid #f0f0f0',
        paddingTop: '15px',
    },
    boutonVoir: {
        backgroundColor: '#1B5E20',
        color: '#fff',
        border: 'none',
        padding: '9px 18px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonPayer: {
        backgroundColor: '#1B5E20',
        color: '#fff',
        border: 'none',
        padding: '9px 18px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonAnnuler: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '9px 18px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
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

export default MesDemandes;