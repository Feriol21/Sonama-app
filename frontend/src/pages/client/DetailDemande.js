import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiCalendar,
    FiMapPin,
    FiMaximize,
    FiClock,
    FiFileText,
    FiDollarSign,
    FiDownload,
    FiXCircle,
    FiArrowLeft,
    FiCreditCard,
    FiCheckCircle,
    FiAlertTriangle,
    FiGrid,
} from 'react-icons/fi';

const DetailDemande = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(() => {
        const fetchDemande = async () => {
            try {
                const response = await API.get(`/demandes/${id}`);
                setDemande(response.data.demande);
            } catch (error) {
                setErreur('Erreur lors du chargement de la demande');
            }
            setLoading(false);
        };

        fetchDemande();
    }, [id]);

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

    const handleAnnuler = async () => {
        const confirmer = window.confirm('Voulez-vous vraiment annuler cette demande ?');
        if (!confirmer) return;

        try {
            await API.put(`/demandes/${id}/annuler`);
            setDemande({ ...demande, statut: 'Annulée' });
        } catch (error) {
            alert('Erreur lors de l\'annulation');
        }
    };

    const handleDownloadFacture = async () => {
        try {
            const response = await API.get(
                `/client/factures/${demande.facture.id}/download`,
                { responseType: 'blob' }
            );

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'facture.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();

        } catch (error) {
            alert('Erreur lors du telechargement');
        }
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
                        <p style={styles.loadingTexte}>Chargement de la demande...</p>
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
                            onClick={() => navigate('/client/demandes')}
                        >
                            Retour aux demandes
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

                    <div style={styles.headerSection}>
                        <div style={styles.headerGauche}>
                            <p style={styles.headerLabel}>Demande</p>
                            <h1 style={styles.headerNumero}>#{demande.id}</h1>
                            <p style={styles.headerDate}>
                                <FiCalendar size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Soumise le {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                            </p>
                        </div>

                        <div style={styles.headerDroite}>
                            <span style={{
                                ...styles.statutBadge,
                                backgroundColor: getStatutColor(demande.statut),
                            }}>
                                {demande.statut}
                            </span>
                        </div>
                    </div>

                    <div style={styles.carte}>

                        <div style={styles.section}>
                            <h2 style={styles.sectionTitre}>
                                <FiFileText size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Informations de la demande
                            </h2>

                            <div style={styles.infoGrille}>
                                <div style={styles.infoItem}>
                                    <div style={styles.infoIcone}>
                                        <FiMaximize size={16} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <span style={styles.infoLabel}>Superficie</span>
                                        <span style={styles.infoValeur}>{demande.superficie} hectares</span>
                                    </div>
                                </div>

                                <div style={styles.infoItem}>
                                    <div style={styles.infoIcone}>
                                        <FiMapPin size={16} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <span style={styles.infoLabel}>Localisation</span>
                                        <span style={styles.infoValeur}>{demande.localisation}</span>
                                    </div>
                                </div>

                                <div style={styles.infoItem}>
                                    <div style={styles.infoIcone}>
                                        <FiCalendar size={16} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <span style={styles.infoLabel}>Date de visite souhaitee</span>
                                        <span style={styles.infoValeur}>
                                            {new Date(demande.date_visite_souhaitee).toLocaleDateString('fr-FR')}
                                        </span>
                                    </div>
                                </div>

                                <div style={styles.infoItem}>
                                    <div style={styles.infoIcone}>
                                        <FiClock size={16} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <span style={styles.infoLabel}>Heure souhaitee</span>
                                        <span style={styles.infoValeur}>{demande.heure_visite_souhaitee}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={styles.separator}></div>

                        <div style={styles.section}>
                            <h2 style={styles.sectionTitre}>
                                <FiGrid size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Prestations demandees
                            </h2>

                            {demande.prestations && demande.prestations.length > 0 ? (
                                <div style={styles.prestationsListe}>
                                    {demande.prestations.map((prestation) => (
                                        <div key={prestation.id} style={styles.prestationItem}>
                                            <div style={styles.prestationGauche}>
                                                <div style={styles.prestationDot}></div>
                                                <span style={styles.prestationNom}>{prestation.nom}</span>
                                            </div>
                                            <span style={styles.prestationPrix}>
                                                {Number(prestation.prix_par_hectare).toLocaleString('fr-FR')} FCFA / ha
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={styles.vide}>Aucune prestation</p>
                            )}
                        </div>

                        {demande.statut === 'Prestation refusée' && demande.motif_refus && (
                            <>
                                <div style={styles.separator}></div>
                                <div style={styles.refusSection}>
                                    <div style={styles.refusHeader}>
                                        <FiXCircle size={20} color="#f44336" />
                                        <h2 style={styles.refusTitre}>Motif de refus</h2>
                                    </div>
                                    <p style={styles.refusTexte}>{demande.motif_refus}</p>
                                </div>
                            </>
                        )}

                        {demande.facture && (
                            <>
                                <div style={styles.separator}></div>
                                <div style={styles.section}>
                                    <h2 style={styles.sectionTitre}>
                                        <FiFileText size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                        Facture pro-forma
                                    </h2>

                                    <div style={styles.factureContainer}>
                                        <div style={styles.factureInfo}>
                                            <div style={styles.factureItem}>
                                                <span style={styles.factureLabel}>Numero</span>
                                                <span style={styles.factureValeur}>{demande.facture.numero_facture}</span>
                                            </div>
                                            <div style={styles.factureItem}>
                                                <span style={styles.factureLabel}>Montant</span>
                                                <span style={styles.factureMontant}>
                                                    {Number(demande.facture.montant).toLocaleString('fr-FR')} FCFA
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            style={styles.boutonTelecharger}
                                            onClick={handleDownloadFacture}
                                            onMouseEnter={(e) => {
                                                e.target.style.backgroundColor = '#2E7D32';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.backgroundColor = '#2E7D32';
                                            }}
                                        >
                                            <FiDownload size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                            Telecharger le PDF
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                        {demande.paiement && (
                            <>
                                <div style={styles.separator}></div>
                                <div style={styles.section}>
                                    <h2 style={styles.sectionTitre}>
                                        <FiCreditCard size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                        Paiement
                                    </h2>

                                    <div style={styles.paiementContainer}>
                                        <div style={styles.paiementGrille}>
                                            <div style={styles.paiementItem}>
                                                <span style={styles.paiementLabel}>Montant paye</span>
                                                <span style={styles.paiementMontant}>
                                                    {Number(demande.paiement.montant).toLocaleString('fr-FR')} FCFA
                                                </span>
                                            </div>
                                            <div style={styles.paiementItem}>
                                                <span style={styles.paiementLabel}>Mode</span>
                                                <span style={styles.paiementValeur}>{demande.paiement.mode_paiement}</span>
                                            </div>
                                            <div style={styles.paiementItem}>
                                                <span style={styles.paiementLabel}>Reference</span>
                                                <span style={styles.paiementValeur}>{demande.paiement.reference || '-'}</span>
                                            </div>
                                            <div style={styles.paiementItem}>
                                                <span style={styles.paiementLabel}>Statut</span>
                                                <span style={{
                                                    ...styles.paiementStatut,
                                                    backgroundColor: demande.paiement.statut === 'Payé' ? '#4CAF50' : '#FF9800',
                                                }}>
                                                    <FiCheckCircle size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                                    {demande.paiement.statut}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                    </div>

                    <div style={styles.actionsSection}>

                        {demande.statut === 'En attente de paiement' && (
                            <button
                                style={styles.boutonPayer}
                                onClick={() => navigate(`/client/paiement/${demande.id}`)}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 6px 20px rgba(241,113,27,0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 4px 12px rgba(241,113,27,0.3)';
                                }}
                            >
                                <FiDollarSign size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Proceder au paiement
                            </button>
                        )}

                        {!['Terminée', 'Annulée', 'En attente de démarrage', 'Démarrée'].includes(demande.statut) && (
                            <button
                                style={styles.boutonAnnuler}
                                onClick={handleAnnuler}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = '#d32f2f';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = '#f44336';
                                }}
                            >
                                <FiXCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Annuler la demande
                            </button>
                        )}

                        <button
                            style={styles.boutonRetour}
                            onClick={() => navigate('/client/demandes')}
                        >
                            <FiArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Retour aux demandes
                        </button>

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
        maxWidth: '750px',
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

    headerSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    headerGauche: {},
    headerLabel: {
        color: '#999',
        fontSize: '13px',
        margin: '0 0 2px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
    },
    headerNumero: {
        color: '#1B5E20',
        fontSize: '30px',
        margin: '0 0 5px',
        fontWeight: '800',
    },
    headerDate: {
        color: '#888',
        fontSize: '13px',
        margin: 0,
    },
    headerDroite: {},
    statutBadge: {
        color: '#fff',
        padding: '8px 18px',
        borderRadius: '25px',
        fontSize: '13px',
        fontWeight: '600',
    },

    carte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        padding: '25px',
        marginBottom: '20px',
    },
    section: {},
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 18px',
        fontWeight: '600',
    },
    separator: {
        borderBottom: '1px solid #f0f0f0',
        margin: '22px 0',
    },

    infoGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '18px',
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

    prestationsListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    prestationItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 18px',
        backgroundColor: '#f8fdf8',
        borderRadius: '10px',
        border: '1px solid #e8f5e9',
    },
    prestationGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    prestationDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: '#2E7D32',
    },
    prestationNom: {
        fontWeight: '600',
        fontSize: '14px',
        color: '#333',
    },
    prestationPrix: {
        fontSize: '14px',
        color: '#2E7D32',
        fontWeight: '700',
    },
    vide: {
        color: '#999',
        fontSize: '14px',
    },

    refusSection: {
        backgroundColor: '#FFF5F5',
        padding: '18px',
        borderRadius: '10px',
        border: '1px solid #FFCDD2',
    },
    refusHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '10px',
    },
    refusTitre: {
        color: '#f44336',
        fontSize: '15px',
        margin: 0,
        fontWeight: '600',
    },
    refusTexte: {
        color: '#c62828',
        fontSize: '14px',
        margin: 0,
        lineHeight: '1.6',
    },

    factureContainer: {
        backgroundColor: '#E3F2FD',
        padding: '18px',
        borderRadius: '10px',
    },
    factureInfo: {
        display: 'flex',
        gap: '30px',
        marginBottom: '14px',
    },
    factureItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
    },
    factureLabel: {
        fontSize: '11px',
        color: '#666',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    factureValeur: {
        fontSize: '15px',
        color: '#333',
        fontWeight: '500',
    },
    factureMontant: {
        fontSize: '20px',
        color: '#2E7D32',
        fontWeight: '800',
    },
    boutonTelecharger: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
    },

    paiementContainer: {
        backgroundColor: '#F1F8E9',
        padding: '18px',
        borderRadius: '10px',
    },
    paiementGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '15px',
    },
    paiementItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
    },
    paiementLabel: {
        fontSize: '11px',
        color: '#666',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    paiementValeur: {
        fontSize: '15px',
        color: '#333',
        fontWeight: '500',
    },
    paiementMontant: {
        fontSize: '20px',
        color: '#2E7D32',
        fontWeight: '800',
    },
    paiementStatut: {
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    actionsSection: {
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
    },
    boutonPayer: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '14px 28px',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(241,113,27,0.3)',
        display: 'flex',
        alignItems: 'center',
    },
    boutonAnnuler: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '14px 28px',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonRetour: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        color: '#2E7D32',
        border: '2px solid #2E7D32',
        padding: '14px 28px',
        borderRadius: '10px',
        fontSize: '15px',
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

export default DetailDemande;