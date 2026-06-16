import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import SelectStatut from '../../components/SelectStatut';
import Pagination from '../../components/Pagination';
import {
    FiFilter,
    FiEye,
    FiInbox,
    FiCalendar,
    FiMapPin,
    FiMaximize,
    FiUser,
    FiGrid,
    FiClock,
} from 'react-icons/fi';

const Demandes = () => {

    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');
    const [page, setPage] = useState(1);
    const itemsParPage = 6;
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDemandes = async () => {
            try {
                const response = await API.get('/demandes');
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
            case 'En attente de paiement': return '#fcd307';
            case 'Démarrée': return '#2E7D32';
            case 'Terminée': return '#1B5E20';
            case 'Annulée': return '#e10d25';
            default: return '#333';
        }
    };

    const enAttente = demandes.filter(d => d.statut === 'En attente').length;
    const enCours = demandes.filter(d => ['Visite confirmée', 'Visite effectuée', 'Prestation acceptée', 'En attente de paiement', 'Prestation confirmée', 'En attente de démarrage', 'Démarrée'].includes(d.statut)).length;
    const terminees = demandes.filter(d => d.statut === 'Terminée').length;

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div>
                        <h1 style={styles.titre}>Gestion des demandes</h1>
                        <p style={styles.sousTitre}>
                            {demandes.length} demande{demandes.length > 1 ? 's' : ''} au total
                        </p>
                    </div>
                </div>

                <div style={styles.statsSection}>
                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #e10d25',
                            ...(filtre === 'En attente' ? styles.statCarteActive : {})}}
                        onClick={() => setFiltre(filtre === 'En attente' ? 'tous' : 'En attente')}
                    >
                        <p style={{...styles.statNombre, color: '#e10d25'}}>{enAttente}</p>
                        <p style={styles.statLabel}>En attente</p>
                    </div>

                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #fcd307'}}
                    >
                        <p style={{...styles.statNombre, color: '#fcd307'}}>{enCours}</p>
                        <p style={styles.statLabel}>En cours</p>
                    </div>

                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #1B5E20',
                            ...(filtre === 'Terminée' ? styles.statCarteActive : {})}}
                        onClick={() => setFiltre(filtre === 'Terminée' ? 'tous' : 'Terminée')}
                    >
                        <p style={{...styles.statNombre, color: '#1B5E20'}}>{terminees}</p>
                        <p style={styles.statLabel}>Terminées</p>
                    </div>

                    <div style={{...styles.statCarte, borderTop: '4px solid #2E7D32'}}>
                        <p style={{...styles.statNombre, color: '#2E7D32'}}>{demandes.length}</p>
                        <p style={styles.statLabel}>Total</p>
                    </div>
                </div>


                <div style={styles.filtreSection}>
                    <FiFilter size={15} color="#2E7D32" />
                    <label style={styles.filtreLabel}>Filtrer par statut :</label>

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
                        <p style={styles.loadingTexte}>Chargement des demandes...</p>
                    </div>
                ) : demandesFiltrees.length === 0 ? (
                    <div style={styles.videContainer}>
                        <FiInbox size={45} color="#ccc" />
                        <p style={styles.videTexte}>
                            Aucune demande {filtre !== 'tous' ? `avec le statut "${filtre}"` : ''}
                        </p>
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
                                            <FiCalendar size={11} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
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
                                        <FiUser size={13} color="#2E7D32" />
                                        <div>
                                            <span style={styles.demandeInfoLabel}>Client</span>
                                            <span style={styles.demandeInfoValeur}>
                                                {demande.client ? `${demande.client.nom} ${demande.client.prenom}` : '-'}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={styles.demandeInfo}>
                                        <FiMapPin size={13} color="#2E7D32" />
                                        <div>
                                            <span style={styles.demandeInfoLabel}>Localisation</span>
                                            <span style={styles.demandeInfoValeur}>{demande.localisation}</span>
                                        </div>
                                    </div>

                                    <div style={styles.demandeInfo}>
                                        <FiMaximize size={13} color="#2E7D32" />
                                        <div>
                                            <span style={styles.demandeInfoLabel}>Superficie</span>
                                            <span style={styles.demandeInfoValeur}>{demande.superficie} ha</span>
                                        </div>
                                    </div>

                                    <div style={styles.demandeInfo}>
                                        <FiClock size={13} color="#2E7D32" />
                                        <div>
                                            <span style={styles.demandeInfoLabel}>Date visite</span>
                                            <span style={styles.demandeInfoValeur}>
                                                {new Date(demande.date_visite_souhaitee).toLocaleDateString('fr-FR')} {demande.heure_visite_souhaitee}
                                            </span>
                                        </div>
                                    </div>

                                </div>

                                {demande.prestations && demande.prestations.length > 0 && (
                                    <div style={styles.demandePrestations}>
                                        {demande.prestations.map(p => (
                                            <span key={p.id} style={styles.tag}>{p.nom}</span>
                                        ))}
                                    </div>
                                )}

                                <div style={styles.demandeActions}>
                                    <button
                                        style={styles.boutonVoir}
                                        onClick={() => navigate(`/admin/demandes/${demande.id}`)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = '#2E7D32';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = '#2E7D32';
                                        }}
                                    >
                                        <FiEye size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Voir les détails
                                    </button>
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
    );
};

const styles = {
    page: {
        padding: '20px 20px 20px 270px',
        minHeight: '100vh',
    },

    headerSection: {
        marginBottom: '20px',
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

    statsSection: {
        display: 'flex',
        gap: '14px',
        marginBottom: '18px',
        flexWrap: 'wrap',
    },
    statCarte: {
        backgroundColor: '#fff',
        padding: '16px 20px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        flex: '1',
        minWidth: '150px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
    },
    statCarteActive: {
        transform: 'translateY(-3px)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
    },
    statNombre: {
        fontSize: '26px',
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
        backgroundColor: '#fff',
        padding: '14px 20px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        flexWrap: 'wrap',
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
        minWidth: '230px',
        fontFamily: 'inherit',
    },
    filtreReset: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '7px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
    },

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px',
        backgroundColor: '#fff',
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
        backgroundColor: '#fff',
        borderRadius: '14px',
        gap: '12px',
    },
    videTexte: {
        color: '#999',
        fontSize: '15px',
        margin: 0,
    },


    demandesListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    demandeCarte: {
        backgroundColor: '#fff',
        padding: '20px 24px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
    },

    demandeHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '14px',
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
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
        marginBottom: '12px',
        backgroundColor: '#fafafa',
        padding: '12px',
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

    // ── PRESTATIONS ──
    demandePrestations: {
        display: 'flex',
        gap: '6px',
        flexWrap: 'wrap',
        marginBottom: '14px',
    },
    tag: {
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        padding: '4px 10px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '600',
    },

    demandeActions: {
        display: 'flex',
        justifyContent: 'flex-end',
        borderTop: '1px solid #f0f0f0',
        paddingTop: '12px',
    },
    boutonVoir: {
        backgroundColor: '#2E7D32',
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

export default Demandes;