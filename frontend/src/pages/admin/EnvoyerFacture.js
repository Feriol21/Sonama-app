import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
    FiArrowLeft,
    FiFileText,
    FiUser,
    FiMapPin,
    FiMaximize,
    FiHash,
    FiGrid,
    FiDollarSign,
    FiAlertCircle,
    FiAlertTriangle,
    FiInfo,
    FiArrowRight,
    FiXCircle,
} from 'react-icons/fi';

const EnvoyerFacture = () => {

    const { demande_id } = useParams();
    const navigate = useNavigate();

    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [erreur, setErreur] = useState('');

    const [formData, setFormData] = useState({
        numero_facture: '',
        montant: '',
    });

    useEffect(() => {
        const fetchDemande = async () => {
            try {
                const response = await API.get(`/demandes/${demande_id}`);
                setDemande(response.data.demande);
            } catch (error) {
                setErreur('Erreur lors du chargement de la demande');
            }
            setLoading(false);
        };

        fetchDemande();
    }, [demande_id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setSubmitting(true);

        try {
            const response = await API.post('/factures', {
                demande_id: demande_id,
                numero_facture: formData.numero_facture,
                montant: formData.montant,
            });

            const factureId = response.data.facture.id;
            navigate(`/admin/factures/${factureId}/upload`);

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors de la creation');
            } else {
                setErreur('Erreur lors de la creation');
            }
        }

        setSubmitting(false);
    };

    if (loading) return (
        <div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.loadingContainer}>
                    <div style={styles.spinner}></div>
                    <p style={styles.loadingTexte}>Chargement...</p>
                </div>
            </div>
        </div>
    );

    if (erreur && !demande) return (
        <div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.erreurContainer}>
                    <FiAlertTriangle size={40} color="#f44336" />
                    <p style={styles.erreurTexte}>{erreur}</p>
                    <button
                        style={styles.boutonRetourErreur}
                        onClick={() => navigate(`/admin/demandes/${demande_id}`)}
                    >
                        Retour
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <button
                    style={styles.boutonRetour}
                    onClick={() => navigate(`/admin/demandes/${demande_id}`)}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#1B5E20'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#2E7D32'}
                >
                    <FiArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                    Retour a la demande
                </button>

                <div style={styles.headerSection}>
                    <div style={styles.headerIcone}>
                        <FiFileText size={26} color="#2E7D32" />
                    </div>
                    <div>
                        <h1 style={styles.titre}>Envoyer une facture</h1>
                        <p style={styles.sousTitre}>
                            Creez la facture pour la demande #{demande_id}
                        </p>
                    </div>
                </div>

                <div style={styles.resumeSection}>
                    <h2 style={styles.sectionTitre}>
                        <FiInfo size={15} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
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
                                <FiUser size={14} color="#2E7D32" />
                            </div>
                            <div>
                                <span style={styles.resumeLabel}>Client</span>
                                <span style={styles.resumeValeur}>
                                    {demande.client?.nom} {demande.client?.prenom}
                                </span>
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
                    </div>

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
                                            <span key={p.id} style={styles.tag}>{p.nom}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {erreur && (
                    <div style={styles.erreurBandeau}>
                        <FiAlertCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        {erreur}
                    </div>
                )}

                <div style={styles.formulaireSection}>
                    <h2 style={styles.sectionTitre}>
                        <FiFileText size={15} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Informations de la facture
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiHash size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Numero de facture
                            </label>
                            <input
                                type="text"
                                name="numero_facture"
                                value={formData.numero_facture}
                                onChange={handleChange}
                                style={styles.input}
                                required
                                placeholder="Ex : FAC-2024-001"
                            />
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiDollarSign size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Montant total (FCFA)
                            </label>
                            <input
                                type="number"
                                name="montant"
                                value={formData.montant}
                                onChange={handleChange}
                                style={styles.input}
                                required
                                min="0"
                                step="0.01"
                                placeholder="Ex : 50000"
                            />
                        </div>

                        <div style={styles.infoSection}>
                            <FiInfo size={16} color="#1565C0" style={{ flexShrink: 0 }} />
                            <p style={styles.infoTexte}>
                                Apres avoir cree la facture, vous serez redirige vers la page d'upload du fichier PDF pour l'envoyer au client.
                            </p>
                        </div>

                        <div style={styles.boutons}>
                            <button
                                type="button"
                                style={styles.boutonAnnuler}
                                onClick={() => navigate(`/admin/demandes/${demande_id}`)}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                <FiXCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Annuler
                            </button>

                            <button
                                type="submit"
                                style={styles.boutonSoumettre}
                                disabled={submitting}
                                onMouseEnter={(e) => {
                                    if (!submitting) {
                                        e.currentTarget.style.backgroundColor = '#1B5E20';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2E7D32';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                {submitting ? 'Creation...' : (
                                    <>
                                        Creer la facture
                                        <FiArrowRight size={16} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </div>

            </div>
        </div>
    );
};

const styles = {
    page: {
        padding: '20px 20px 20px 270px',
        minHeight: '100vh',
    },

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px',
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

    erreurContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px',
        backgroundColor: '#fff',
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
        marginBottom: '18px',
        padding: 0,
        fontWeight: '600',
        transition: 'color 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },

    headerSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '20px',
        backgroundColor: '#fff',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    headerIcone: {
        width: '54px',
        height: '54px',
        borderRadius: '14px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    titre: {
        color: '#1B5E20',
        fontSize: '22px',
        margin: '0 0 4px',
        fontWeight: '700',
    },
    sousTitre: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },

    resumeSection: {
        backgroundColor: '#fff',
        padding: '22px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        marginBottom: '16px',
    },
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 16px',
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
        backgroundColor: '#fff',
        padding: '24px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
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
    infoSection: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        backgroundColor: '#E3F2FD',
        padding: '14px 16px',
        borderRadius: '10px',
        marginBottom: '18px',
    },
    infoTexte: {
        color: '#1565C0',
        fontSize: '13px',
        margin: 0,
        lineHeight: '1.5',
    },

    boutons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginTop: '5px',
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
    boutonSoumettre: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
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
    input:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default EnvoyerFacture;