import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiArrowLeft,
    FiFileText,
    FiMapPin,
    FiMaximize,
    FiGrid,
    FiDollarSign,
    FiCreditCard,
    FiHash,
    FiAlertCircle,
    FiCheckCircle,
    FiAlertTriangle,
} from 'react-icons/fi';

const Paiement = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        montant: '',
        mode_paiement: '',
        reference: '',
    });

    useEffect(() => {
        const fetchDemande = async () => {
            try {
                const response = await API.get(`/demandes/${id}`);
                setDemande(response.data.demande);

                if (response.data.demande.facture) {
                    setFormData(prev => ({
                        ...prev,
                        montant: response.data.demande.facture.montant,
                    }));
                }

            } catch (error) {
                setErreur('Erreur lors du chargement');
            }
            setLoading(false);
        };

        fetchDemande();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setSubmitting(true);

        try {
            await API.post('/paiements', {
                demande_id: id,
                montant: formData.montant,
                mode_paiement: formData.mode_paiement,
                reference: formData.reference,
            });

            navigate(`/client/demandes/${id}`);

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors du paiement');
            } else {
                setErreur('Erreur lors du paiement');
            }
        }

        setSubmitting(false);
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
                        <p style={styles.loadingTexte}>Chargement...</p>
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
                            onClick={() => navigate(`/client/demandes/${id}`)}
                        >
                            Retour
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

                    <button
                        style={styles.boutonRetour}
                        onClick={() => navigate(`/client/demandes/${id}`)}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#1B5E20';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = '#2E7D32';
                        }}
                    >
                        <FiArrowLeft size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                        Retour au detail
                    </button>

                    <div style={styles.headerSection}>
                        <div style={styles.headerIcone}>
                            <FiCreditCard size={28} color="#2E7D32" />
                        </div>
                        <div>
                            <h1 style={styles.titre}>Paiement</h1>
                            <p style={styles.sousTitre}>
                                Demande #{demande.id} • {demande.localisation}
                            </p>
                        </div>
                    </div>

                    <div style={styles.resumeSection}>
                        <h2 style={styles.sectionTitre}>
                            <FiFileText size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Resume de la demande
                        </h2>

                        <div style={styles.resumeGrille}>
                            <div style={styles.resumeItem}>
                                <div style={styles.resumeIcone}>
                                    <FiHash size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Demande</span>
                                    <span style={styles.resumeValeur}>#{demande.id}</span>
                                </div>
                            </div>

                            <div style={styles.resumeItem}>
                                <div style={styles.resumeIcone}>
                                    <FiMapPin size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Localisation</span>
                                    <span style={styles.resumeValeur}>{demande.localisation}</span>
                                </div>
                            </div>

                            <div style={styles.resumeItem}>
                                <div style={styles.resumeIcone}>
                                    <FiMaximize size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Superficie</span>
                                    <span style={styles.resumeValeur}>{demande.superficie} ha</span>
                                </div>
                            </div>

                            {demande.facture && (
                                <div style={styles.resumeItem}>
                                    <div style={styles.resumeIcone}>
                                        <FiDollarSign size={14} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <span style={styles.resumeLabel}>Montant facture</span>
                                        <span style={styles.resumeMontant}>
                                            {Number(demande.facture.montant).toLocaleString('fr-FR')} FCFA
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Prestations */}
                        {demande.prestations && demande.prestations.length > 0 && (
                            <div style={styles.resumePrestations}>
                                <div style={styles.resumeItem}>
                                    <div style={styles.resumeIcone}>
                                        <FiGrid size={14} color="#2E7D32" />
                                    </div>
                                    <div>
                                        <span style={styles.resumeLabel}>Prestations</span>
                                        <div style={styles.prestationsTags}>
                                            {demande.prestations.map((p) => (
                                                <span key={p.id} style={styles.tag}>
                                                    {p.nom}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {demande.facture && (
                        <div style={styles.montantSection}>
                            <p style={styles.montantLabel}>Montant a regler</p>
                            <p style={styles.montantValeur}>
                                {Number(demande.facture.montant).toLocaleString('fr-FR')}
                                <span style={styles.montantDevise}> FCFA</span>
                            </p>
                        </div>
                    )}

                    {erreur && (
                        <div style={styles.erreurBandeau}>
                            <FiAlertCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            {erreur}
                        </div>
                    )}

                    <div style={styles.formulaireSection}>
                        <h2 style={styles.sectionTitre}>
                            <FiCreditCard size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Informations de paiement
                        </h2>

                        <form onSubmit={handleSubmit}>

                            {/* Montant */}
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiDollarSign size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Montant (FCFA)
                                </label>
                                <input
                                    type="number"
                                    name="montant"
                                    value={formData.montant}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                    min="0"
                                    placeholder="Montant a payer"
                                />
                            </div>

                            {/* Mode de paiement */}
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiCreditCard size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Mode de paiement
                                </label>
                                <select
                                    name="mode_paiement"
                                    value={formData.mode_paiement}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                >
                                    <option value="">Choisir un mode de paiement</option>
                                    <option value="Mobile Money">Mobile Money</option>
                                    <option value="Especes">Especes</option>
                                    <option value="Virement bancaire">Virement bancaire</option>
                                </select>
                            </div>

                            {/* Référence */}
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiHash size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Reference de la transaction
                                    <span style={styles.optionnel}> (optionnel)</span>
                                </label>
                                <input
                                    type="text"
                                    name="reference"
                                    value={formData.reference}
                                    onChange={handleChange}
                                    style={styles.input}
                                    placeholder="Ex: TXN-2024-001"
                                />
                            </div>

                            {/* Info securite */}
                            <div style={styles.infoSecurite}>
                                <FiCheckCircle size={16} color="#4CAF50" />
                                <p style={styles.infoSecuriteTexte}>
                                    Vos informations de paiement sont securisees
                                </p>
                            </div>

                            {/* Boutons */}
                            <div style={styles.boutons}>
                                <button
                                    type="button"
                                    style={styles.boutonAnnuler}
                                    onClick={() => navigate(`/client/demandes/${id}`)}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = '#f5f5f5';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }}
                                >
                                    <FiArrowLeft size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Annuler
                                </button>

                                <button
                                    type="submit"
                                    style={{
                                        ...styles.boutonPayer,
                                        opacity: submitting ? 0.7 : 1,
                                    }}
                                    disabled={submitting}
                                    onMouseEnter={(e) => {
                                        if (!submitting) {
                                            e.currentTarget.style.backgroundColor = '#e64a19';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = '#2E7D32';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <FiCheckCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                    {submitting ? 'Paiement en cours...' : 'Confirmer le paiement'}
                                </button>
                            </div>

                        </form>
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

    boutonRetour: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
        padding: 0,
        fontWeight: '600',
        marginBottom: '20px',
        transition: 'color 0.3s ease',
        display: 'flex',
        alignItems: 'center',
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
    sousTitre: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },

    resumeSection: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        marginBottom: '16px',
    },
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 18px',
        fontWeight: '600',
    },
    resumeGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '14px',
    },
    resumeItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
    },
    resumeIcone: {
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    resumeLabel: {
        fontSize: '11px',
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        display: 'block',
        marginBottom: '2px',
    },
    resumeValeur: {
        fontSize: '14px',
        color: '#333',
        fontWeight: '500',
        display: 'block',
    },
    resumeMontant: {
        fontSize: '18px',
        color: '#2E7D32',
        fontWeight: '800',
        display: 'block',
    },
    resumePrestations: {
        marginTop: '14px',
        paddingTop: '14px',
        borderTop: '1px solid #f0f0f0',
    },
    prestationsTags: {
        display: 'flex',
        gap: '6px',
        flexWrap: 'wrap',
        marginTop: '6px',
    },
    tag: {
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '600',
    },

    montantSection: {
        backgroundColor: '#1B5E20',
        padding: '22px 28px',
        borderRadius: '14px',
        marginBottom: '16px',
        textAlign: 'center',
    },
    montantLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: '13px',
        margin: '0 0 6px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
    },
    montantValeur: {
        color: '#fff',
        fontSize: '36px',
        fontWeight: '800',
        margin: 0,
    },
    montantDevise: {
        fontSize: '18px',
        fontWeight: '400',
        opacity: 0.8,
    },

    erreurBandeau: {
        backgroundColor: '#FFF5F5',
        color: '#c62828',
        padding: '14px 18px',
        borderRadius: '10px',
        marginBottom: '15px',
        fontSize: '14px',
        border: '1px solid #FFCDD2',
        display: 'flex',
        alignItems: 'center',
    },
    formulaireSection: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '24px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    champ: {
        marginBottom: '18px',
    },
    label: {
        display: 'block',
        marginBottom: '7px',
        fontWeight: '600',
        fontSize: '14px',
        color: '#333',
    },
    optionnel: {
        color: '#999',
        fontWeight: '400',
        fontSize: '12px',
    },
    input: {
        width: '100%',
        padding: '12px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        outline: 'none',
        fontFamily: 'inherit',
        transition: 'border-color 0.3s ease',
    },

    infoSecurite: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#F1F8E9',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    infoSecuriteTexte: {
        color: '#558B2F',
        fontSize: '13px',
        margin: 0,
        fontWeight: '500',
    },

    boutons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
    },
    boutonAnnuler: {
        backgroundColor: 'transparent',
        color: '#666',
        border: '2px solid #e0e0e0',
        padding: '12px 22px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonPayer: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 28px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(241,113,27,0.3)',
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
    input:focus, select:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default Paiement;