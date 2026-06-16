import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiArrowLeft,
    FiUser,
    FiPhone,
    FiMail,
    FiMapPin,
    FiMaximize,
    FiCalendar,
    FiGrid,
    FiTruck,
    FiCheckCircle,
    FiClock,
    FiPlay,
    FiAlertTriangle,
    FiActivity,
} from 'react-icons/fi';

const DetailPrestation = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    const [showDemarrerModal, setShowDemarrerModal] = useState(false);
    const [showTerminerModal, setShowTerminerModal] = useState(false);

    useEffect(() => {
        const fetchPrestation = async () => {
            try {
                const response = await API.get(`/tractoriste/prestations/${id}`);
                setDemande(response.data.demande);
            } catch (error) {
                setErreur('Erreur lors du chargement');
            }
            setLoading(false);
        };

        fetchPrestation();
    }, [id]);

    const handleDemarrer = () => {
        setShowDemarrerModal(true);
    };

    const confirmerDemarrer = async () => {
        setShowDemarrerModal(false);
        setActionLoading(true);

        try {
            await API.put(`/tractoriste/prestations/${id}/demarrer`);
            const response = await API.get(`/tractoriste/prestations/${id}`);
            setDemande(response.data.demande);
        } catch (error) {
            alert(error.response?.data?.message || 'Erreur');
        }

        setActionLoading(false);
    };

    const handleTerminer = () => {
        setShowTerminerModal(true);
    };

    const confirmerTerminer = async () => {
        setShowTerminerModal(false);
        setActionLoading(true);

        try {
            await API.put(`/tractoriste/prestations/${id}/terminer`);
            const response = await API.get(`/tractoriste/prestations/${id}`);
            setDemande(response.data.demande);
        } catch (error) {
            alert(error.response?.data?.message || 'Erreur');
        }

        setActionLoading(false);
    };

    const getStatutColor = (statut) => {
        switch (statut) {
            case 'En attente de démarrage': return '#FF9800';
            case 'Démarrée': return '#2E7D32';
            case 'Terminée': return '#1B5E20';
            default: return '#333';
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
                        <p style={styles.loadingTexte}>Chargement de la prestation...</p>
                    </div>
                </div>
            </div>
        </div>
    );

    if (erreur && !demande) return (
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
                            onClick={() => navigate('/tractoriste/prestations')}
                        >
                            Retour
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    console.log('STATUT RECU:', demande?.statut);

    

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
                                <FiCalendar size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                            </p>
                        </div>
                        <span style={{
                            ...styles.statutBadge,
                            backgroundColor: getStatutColor(demande.statut),
                        }}>
                            {demande.statut === 'En attente de démarrage' && (
                                <FiClock size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                            )}
                            {demande.statut === 'Démarrée' && (
                                <FiTruck size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                            )}
                            {demande.statut === 'Terminée' && (
                                <FiCheckCircle size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                            )}
                            {demande.statut}
                        </span>
                    </div>

                                        {/* ── MODAL DÉMARRER ── */}
                    {showDemarrerModal && (
                        <>
                            <div
                                style={styles.confirmOverlay}
                                onClick={() => setShowDemarrerModal(false)}
                            ></div>

                            <div style={styles.confirmModal}>
                                <div style={styles.confirmIcone}>
                                    <FiPlay size={30} color="#2E7D32" />
                                </div>

                                <p style={styles.confirmTexte}>
                                    Confirmez-vous le démarrage de la prestation ?
                                </p>

                                <p style={styles.confirmSous}>
                                    Une fois demarrée, vous ne pourrez plus annuler.
                                </p>

                                <div style={styles.confirmActions}>
                                    <button
                                        style={styles.confirmAnnuler}
                                        onClick={() => setShowDemarrerModal(false)}
                                    >
                                        Annuler
                                    </button>

                                    <button
                                        style={styles.confirmOui}
                                        onClick={confirmerDemarrer}
                                    >
                                        Oui, demarrer
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {/* ── MODAL TERMINER ── */}
                    {showTerminerModal && (
                        <>
                            <div
                                style={styles.confirmOverlay}
                                onClick={() => setShowTerminerModal(false)}
                            ></div>

                            <div style={styles.confirmModal}>
                                <div style={styles.confirmIconeVert}>
                                    <FiCheckCircle size={30} color="#2E7D32" />
                                </div>

                                <p style={styles.confirmTexte}>
                                    Confirmez-vous que la prestation est terminée ?
                                </p>

                                <p style={styles.confirmSous}>
                                    Cette action marquera la prestation comme terminée.
                                </p>

                                <div style={styles.confirmActions}>
                                    <button
                                        style={styles.confirmAnnuler}
                                        onClick={() => setShowTerminerModal(false)}
                                    >
                                        Annuler
                                    </button>

                                    <button
                                        style={styles.confirmOuiVert}
                                        onClick={confirmerTerminer}
                                    >
                                        Oui, terminer
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    <div style={styles.carte}>

                        {/* ── CLIENT ── */}
                        <h2 style={styles.sectionTitre}>
                            <FiUser size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Client
                        </h2>

                        <div style={styles.infoGrille}>
                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiUser size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Nom complet</span>
                                    <span style={styles.infoValeur}>
                                        {demande.client?.nom} {demande.client?.prenom}
                                    </span>
                                </div>
                            </div>

                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiPhone size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Telephone</span>
                                    <span style={styles.infoValeur}>
                                        {demande.client?.telephone}
                                    </span>
                                </div>
                            </div>

                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiMail size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Email</span>
                                    <span style={styles.infoValeur}>
                                        {demande.client?.email}
                                    </span>
                                </div>
                            </div>

                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiMapPin size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Adresse</span>
                                    <span style={styles.infoValeur}>
                                        {demande.client?.adresse || '-'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div style={styles.separator}></div>

                        {/* ── PRESTATION ── */}
                        <h2 style={styles.sectionTitre}>
                            <FiGrid size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Informations de la prestation
                        </h2>

                        <div style={styles.infoGrille}>
                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiMapPin size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Localisation</span>
                                    <span style={styles.infoValeur}>{demande.localisation}</span>
                                </div>
                            </div>

                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiMaximize size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Superficie</span>
                                    <span style={styles.infoValeur}>{demande.superficie} hectares</span>
                                </div>
                            </div>

                            <div style={styles.infoItem}>
                                <div style={styles.infoIcone}>
                                    <FiCalendar size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.infoLabel}>Date de la demande</span>
                                    <span style={styles.infoValeur}>
                                        {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div style={styles.separator}></div>

                        {/* ── PRESTATIONS À EFFECTUER ── */}
                        <h2 style={styles.sectionTitre}>
                            <FiActivity size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Prestations à effectuer
                        </h2>

                        {demande.prestations && demande.prestations.length > 0 ? (
                            <div style={styles.prestationsListe}>
                                {demande.prestations.map((p) => (
                                    <div key={p.id} style={styles.prestationItem}>
                                        <div style={styles.prestationGauche}>
                                            <div style={styles.prestationDot}></div>
                                            <span style={styles.prestationNom}>{p.nom}</span>
                                        </div>
                                        <span style={styles.prestationPrix}>
                                            {Number(p.prix_par_hectare).toLocaleString('fr-FR')} FCFA / ha
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={styles.vide}>Aucune prestation</p>
                        )}

                        <div style={styles.separator}></div>

                        {/* ── DATE PRÉVUE ── */}
                        {demande.affectation_tractoriste && (
                            <div style={styles.datePrestationSection}>
                                <div style={styles.datePrestationIcone}>
                                    <FiCalendar size={22} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.datePrestationLabel}>Date de prestation prévue</span>
                                    <span style={styles.datePrestationValeur}>
                                        {new Date(demande.affectation_tractoriste.date_prestation).toLocaleDateString('fr-FR')}
                                    </span>
                                </div>
                            </div>
                        )}

                        <h2 style={styles.sectionTitre}>
                            <FiTruck size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Actions
                        </h2>

                        {demande.statut === 'En cours' && (
                            <button
                                style={styles.boutonDemarrer}
                                onClick={handleDemarrer}
                                disabled={actionLoading}
                                onMouseEnter={(e) => {
                                    if (!actionLoading) {
                                        e.currentTarget.style.backgroundColor = '#2E7D32';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2E7D32';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <FiPlay size={18} style={{ marginRight: '10px', verticalAlign: 'middle' }} />
                                {actionLoading ? 'Démarrage...' : 'Démarrer la prestation'}
                            </button>
                        )}

                        {demande.statut === 'Démarrée' && (
                            <>
                                <div style={styles.demarreeSection}>
                                    <div style={styles.demarreeIcone}>
                                        <FiTruck size={20} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <p style={styles.demarreeTexte}>Prestation en cours d'exécution</p>
                                        <p style={styles.demarreeSous}>Cliquez sur terminer quand vous avez fini</p>
                                    </div>
                                </div>

                                <button
                                    style={styles.boutonTerminer}
                                    onClick={handleTerminer}
                                    disabled={actionLoading}
                                    onMouseEnter={(e) => {
                                        if (!actionLoading) {
                                            e.currentTarget.style.backgroundColor = '#1B5E20';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = '#2E7D32';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <FiCheckCircle size={18} style={{ marginRight: '10px', verticalAlign: 'middle' }} />
                                    {actionLoading ? 'Finalisation...' : 'Marquer comme terminée'}
                                </button>
                            </>
                        )}

                        {demande.statut === 'Terminée' && (
                            <div style={styles.termineeSection}>
                                <div style={styles.termineeIcone}>
                                    <FiCheckCircle size={28} color="#2E7D32" />
                                </div>
                                <div>
                                    <p style={styles.termineeTexte}>Prestation terminée avec succes</p>
                                    <p style={styles.termineeDate}>
                                        Le {new Date(demande.updated_at).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </div>
                        )}

                        {!['En attente de démarrage', 'Démarrée', 'Terminée'].includes(demande.statut) && (
                            <p style={styles.vide}>Aucune action disponible</p>
                        )}

                    </div>


                    <button
                        style={styles.boutonRetour}
                        onClick={() => navigate('/tractoriste/prestations')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#1B5E20';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = '#2E7D32';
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
        maxWidth: '700px',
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
        fontSize: '12px',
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
    statutBadge: {
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '25px',
        fontSize: '13px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    carte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        marginBottom: '18px',
    },
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 16px',
        fontWeight: '600',
    },
    separator: {
        borderBottom: '1px solid #f0f0f0',
        margin: '22px 0',
    },


    infoGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
    },
    infoItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
    },
    infoIcone: {
        width: '34px',
        height: '34px',
        borderRadius: '9px',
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
        marginBottom: '2px',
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
        gap: '8px',
    },
    prestationItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 16px',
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
        fontSize: '13px',
        color: '#2E7D32',
        fontWeight: '700',
    },
    vide: {
        color: '#999',
        fontSize: '14px',
    },

    datePrestationSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        backgroundColor: '#E3F2FD',
        padding: '16px 20px',
        borderRadius: '12px',
        marginBottom: '18px',
    },
    datePrestationIcone: {
        width: '46px',
        height: '46px',
        borderRadius: '12px',
        backgroundColor: 'rgba(21,101,192,0.1)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    datePrestationLabel: {
        fontSize: '12px',
        color: '#666',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        display: 'block',
        marginBottom: '4px',
    },
    datePrestationValeur: {
        fontSize: '20px',
        fontWeight: '800',
        color: '#2E7D32',
        display: 'block',
    },

    boutonDemarrer: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '14px 25px',
        borderRadius: '10px',
        fontSize: '16px',
        cursor: 'pointer',
        width: '100%',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(255,152,0,0.3)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '10px',
    },
    demarreeSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        backgroundColor: '#F1F8E9',
        padding: '16px 20px',
        borderRadius: '12px',
        marginBottom: '14px',
        border: '1px solid #C5E1A5',
    },
    demarreeIcone: {
        width: '46px',
        height: '46px',
        borderRadius: '12px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    demarreeTexte: {
        color: '#2E7D32',
        fontSize: '15px',
        fontWeight: '600',
        margin: '0 0 3px',
    },
    demarreeSous: {
        color: '#888',
        fontSize: '12px',
        margin: 0,
    },
    boutonTerminer: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '14px 25px',
        borderRadius: '10px',
        fontSize: '16px',
        cursor: 'pointer',
        width: '100%',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    termineeSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        backgroundColor: '#E8F5E9',
        padding: '20px 22px',
        borderRadius: '12px',
        border: '1px solid #C5E1A5',
    },
    termineeIcone: {
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        backgroundColor: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
        boxShadow: '0 2px 8px rgba(46,125,50,0.2)',
    },
    termineeTexte: {
        color: '#2E7D32',
        fontSize: '16px',
        fontWeight: '700',
        margin: '0 0 4px',
    },
    termineeDate: {
        color: '#888',
        fontSize: '13px',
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
    confirmOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        zIndex: 2000,
    },

    confirmModal: {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '14px',
        width: '380px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
        textAlign: 'center',
        zIndex: 2001,
    },

    confirmIcone: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#FFF3E0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '0 auto 18px',
        border: '2px solid #FFE0B2',
    },

    confirmIconeVert: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '0 auto 18px',
        border: '2px solid #C5E1A5',
    },

    confirmTexte: {
        fontSize: '16px',
        color: '#333',
        fontWeight: '600',
        margin: '0 0 8px',
    },

    confirmSous: {
        fontSize: '13px',
        color: '#999',
        margin: '0 0 22px',
    },

    confirmActions: {
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
    },

    confirmAnnuler: {
        backgroundColor: '#fff',
        color: '#666',
        border: '2px solid #e0e0e0',
        padding: '10px 22px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
    },

    confirmOui: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
    },

    confirmOuiVert: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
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