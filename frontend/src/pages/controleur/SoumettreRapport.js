import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiArrowLeft,
    FiUser,
    FiPhone,
    FiMapPin,
    FiMaximize,
    FiCalendar,
    FiGrid,
    FiClipboard,
    FiAlertTriangle,
    FiAlertCircle,
    FiSend,
    FiXCircle,
    FiInfo,
} from 'react-icons/fi';

const SoumettreRapport = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [erreur, setErreur] = useState('');

    const [formData, setFormData] = useState({
        superficie_constatee: '',
        etat_terrain: '',
        observations: '',
    });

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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setSubmitting(true);

        try {
            await API.post('/rapports', {
                demande_id: id,
                superficie_constatee: formData.superficie_constatee,
                etat_terrain: formData.etat_terrain,
                observations: formData.observations,
            });

            navigate('/controleur/visites');

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors de la soumission');
            } else {
                setErreur('Erreur lors de la soumission');
            }
        }

        setSubmitting(false);
    };

    const getEtatColor = (etat) => {
        switch (etat) {
            case 'Bon': return '#4CAF50';
            case 'Moyen': return '#FF9800';
            case 'Difficile': return '#f44336';
            case 'Tres difficile': return '#b71c1c';
            case 'Inaccessible': return '#9E9E9E';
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
                        <p style={styles.loadingTexte}>Chargement de la demande...</p>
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
                        <div style={styles.headerIcone}>
                            <FiClipboard size={26} color="#2E7D32" />
                        </div>
                        <div>
                            <h1 style={styles.titre}>Rapport de visite</h1>
                            <p style={styles.sousTitre}>
                                Demande #{demande.id} • {demande.localisation}
                            </p>
                        </div>
                    </div>

                    <div style={styles.resumeSection}>
                        <h2 style={styles.sectionTitre}>
                            <FiInfo size={15} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Informations de la demande
                        </h2>

                        <div style={styles.resumeGrille}>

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
                                    <FiPhone size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Telephone</span>
                                    <span style={styles.resumeValeur}>
                                        {demande.client?.telephone}
                                    </span>
                                </div>
                            </div>

                            <div style={styles.resumeItem}>
                                <div style={styles.resumeIcone}>
                                    <FiMapPin size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Localisation</span>
                                    <span style={styles.resumeValeur}>
                                        {demande.localisation}
                                    </span>
                                </div>
                            </div>

                            <div style={styles.resumeItem}>
                                <div style={styles.resumeIcone}>
                                    <FiMaximize size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Superficie declaree</span>
                                    <span style={styles.resumeValeur}>
                                        {demande.superficie} ha
                                    </span>
                                </div>
                            </div>

                            <div style={styles.resumeItem}>
                                <div style={styles.resumeIcone}>
                                    <FiCalendar size={14} color="#2E7D32" />
                                </div>
                                <div>
                                    <span style={styles.resumeLabel}>Date visite souhaitee</span>
                                    <span style={styles.resumeValeur}>
                                        {new Date(demande.date_visite_souhaitee).toLocaleDateString('fr-FR')} a {demande.heure_visite_souhaitee}
                                    </span>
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
                                        <span style={styles.resumeLabel}>Prestations demandees</span>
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

                    {erreur && (
                        <div style={styles.erreurBandeau}>
                            <FiAlertCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            {erreur}
                        </div>
                    )}


                    <div style={styles.formulaireSection}>
                        <h2 style={styles.sectionTitre}>
                            <FiClipboard size={15} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Votre rapport
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiMaximize size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Superficie reellement constatee (en hectares)
                                </label>
                                <input
                                    type="number"
                                    name="superficie_constatee"
                                    value={formData.superficie_constatee}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                    min="0"
                                    step="0.01"
                                    placeholder="Ex : 5.50"
                                />
                                <div style={styles.indication}>
                                    <FiInfo size={13} color="#FF9800" style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                    Le client a declare <strong>{demande.superficie} hectares</strong>
                                </div>
                            </div>

                            {/* État du terrain */}
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    Etat du terrain
                                </label>
                                <select
                                    name="etat_terrain"
                                    value={formData.etat_terrain}
                                    onChange={handleChange}
                                    style={{
                                        ...styles.input,
                                        color: formData.etat_terrain
                                            ? getEtatColor(formData.etat_terrain)
                                            : '#999',
                                        fontWeight: formData.etat_terrain ? '600' : '400',
                                    }}
                                    required
                                >
                                    <option value="" style={{ color: '#999', fontWeight: '400' }}>
                                        Choisir l'etat du terrain
                                    </option>
                                    <option value="Bon" style={{ color: '#4CAF50' }}>✓ Bon</option>
                                    <option value="Moyen" style={{ color: '#FF9800' }}>◐ Moyen</option>
                                    <option value="Difficile" style={{ color: '#f44336' }}>⚠ Difficile</option>
                                    <option value="Tres difficile" style={{ color: '#b71c1c' }}>⚠⚠ Tres difficile</option>
                                    <option value="Inaccessible" style={{ color: '#9E9E9E' }}>✕ Inaccessible</option>
                                </select>
                            </div>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    Observations
                                    <span style={styles.optionnel}> (optionnel)</span>
                                </label>
                                <textarea
                                    name="observations"
                                    value={formData.observations}
                                    onChange={handleChange}
                                    style={styles.textarea}
                                    rows={5}
                                    placeholder="Decrivez l'etat du terrain, les obstacles eventuels, l'accessibilite..."
                                />
                            </div>

                            <div style={styles.boutons}>
                                <button
                                    type="button"
                                    style={styles.boutonAnnuler}
                                    onClick={() => navigate('/controleur/visites')}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = '#f5f5f5';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }}
                                >
                                    <FiXCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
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
                                    <FiSend size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                    {submitting ? 'Soumission...' : 'Soumettre le rapport'}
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

    boutonRetour: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
        padding: 0,
        fontWeight: '600',
        marginBottom: '18px',
        transition: 'color 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },

    headerSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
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
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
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
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '24px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    champ: {
        marginBottom: '20px',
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
    textarea: {
        width: '100%',
        padding: '12px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        resize: 'vertical',
        fontFamily: 'inherit',
        outline: 'none',
        transition: 'border-color 0.3s ease',
    },
    indication: {
        fontSize: '12px',
        color: '#FF9800',
        marginTop: '6px',
        fontStyle: 'italic',
        display: 'flex',
        alignItems: 'center',
    },
    boutons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginTop: '10px',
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
        padding: '12px 26px',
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
    input:focus, select:focus, textarea:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default SoumettreRapport;