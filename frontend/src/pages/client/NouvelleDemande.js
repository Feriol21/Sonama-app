import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import CarteLocalisation from '../../components/CarteLocalisation';
import {
    FiGrid,
    FiMapPin,
    FiMaximize,
    FiCalendar,
    FiClock,
    FiCheckCircle,
    FiXCircle,
    FiSend,
    FiArrowLeft,
    FiAlertCircle,
    FiCheck,
} from 'react-icons/fi';

const NouvelleDemande = () => {

    const navigate = useNavigate();
    const [prestations, setPrestations] = useState([]);
    const [formData, setFormData] = useState({
        prestation_ids: [],
        superficie: '',
        localisation: '',
        date_visite_souhaitee: '',
        heure_visite_souhaitee: '',
    });

    const [erreur, setErreur] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [loadingPrestations, setLoadingPrestations] = useState(true);
    const [etapeActive, setEtapeActive] = useState(1);

    useEffect(() => {
        const fetchPrestations = async () => {
            try {
                const response = await API.get('/prestations');
                setPrestations(response.data.prestations);
            } catch (error) {
                console.log('Erreur chargement prestations');
            }
            setLoadingPrestations(false);
        };

        fetchPrestations();
    }, []);

    useEffect(() => {
        const saved = localStorage.getItem('prestations_selectionnees');
        if (saved) {
            const ids = JSON.parse(saved);
            setFormData(prev => ({
                ...prev,
                prestation_ids: ids,
            }));
            localStorage.removeItem('prestations_selectionnees');
        }
    }, []);

    useEffect(() => {
        if (formData.prestation_ids.length === 0) {
            setEtapeActive(1);
        } else if (!formData.superficie || !formData.localisation) {
            setEtapeActive(2);
        } else {
            setEtapeActive(3);
        }
    }, [formData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        // Supprimer l'erreur générale
        if (erreur) {
            setErreur('');
        }

        // Supprimer l'erreur du champ modifié
        if (fieldErrors[name]) {
            setFieldErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const handlePrestationToggle = (id) => {
    setFormData(prev => {
        const ids = prev.prestation_ids;

        let nouveauxIds;

        if (ids.includes(id)) {
            nouveauxIds = ids.filter(i => i !== id);
        } else {
            nouveauxIds = [...ids, id];
        }

        return {
            ...prev,
            prestation_ids: nouveauxIds,
        };
    });

    if (erreur) {
        setErreur('');
    }

    if (fieldErrors.prestation_ids) {
        setFieldErrors(prev => ({
            ...prev,
            prestation_ids: '',
        }));
    }
};

        const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setFieldErrors({});

        // Validation locale
        const erreurs = {};

        if (formData.prestation_ids.length === 0) {
            erreurs.prestation_ids = 'Veuillez selectionner au moins une prestation';
        }

        if (!formData.superficie || Number(formData.superficie) <= 0) {
            erreurs.superficie = 'Veuillez saisir une superficie valide (superieure a 0)';
        }

        if (!formData.localisation || formData.localisation.trim() === '') {
            erreurs.localisation = 'Veuillez indiquer la localisation du terrain';
        }

        if (!formData.date_visite_souhaitee) {
            erreurs.date_visite_souhaitee = 'Veuillez choisir une date de visite';
        }

        if (!formData.heure_visite_souhaitee) {
            erreurs.heure_visite_souhaitee = 'Veuillez choisir une heure de visite';
        }

        // Si des erreurs existent
        if (Object.keys(erreurs).length > 0) {
            setFieldErrors(erreurs);
            return;
        }

        setLoading(true);

        try {
            await API.post('/demandes', formData);
            navigate('/client/demandes');

        } catch (error) {
            if (error.response && error.response.data) {
                if (error.response.data.errors) {
                    const backendErrors = {};
                    Object.keys(error.response.data.errors).forEach((key) => {
                        backendErrors[key] = error.response.data.errors[key][0];
                    });
                    setFieldErrors(backendErrors);
                } else {
                    setErreur(error.response.data.message || 'Erreur lors de la demande');
                }
            } else {
                setErreur('Erreur lors de la demande');
            }
        }

        setLoading(false);
    };

    const prestationsSelectionnees = prestations.filter(p =>
        formData.prestation_ids.includes(p.id)
    );

    return (
        <div style={styles.wrapper}>

            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <Navbar />

            <div style={styles.page}>
                <div style={styles.content}>


                    <div style={styles.headerSection}>
                        <div>
                            <h1 style={styles.titre}>Nouvelle demande</h1>
                            <p style={styles.sousTitre}>
                                Remplissez le formulaire pour soumettre votre demande de prestation
                            </p>
                        </div>
                    </div>


                    <div style={styles.etapesSection}>
                        <div style={styles.etapes}>
                            <div style={{
                                ...styles.etape,
                                ...(etapeActive >= 1 ? styles.etapeActive : {}),
                            }}>
                                <div style={{
                                    ...styles.etapeNumero,
                                    ...(etapeActive >= 1 ? styles.etapeNumeroActive : {}),
                                }}>
                                    {formData.prestation_ids.length > 0
                                        ? <FiCheck size={16} />
                                        : '1'}
                                </div>
                                <span style={styles.etapeTexte}>Prestations</span>
                            </div>

                            <div style={styles.etapeLigne}></div>

                            <div style={{
                                ...styles.etape,
                                ...(etapeActive >= 2 ? styles.etapeActive : {}),
                            }}>
                                <div style={{
                                    ...styles.etapeNumero,
                                    ...(etapeActive >= 2 ? styles.etapeNumeroActive : {}),
                                }}>
                                    {formData.superficie && formData.localisation
                                        ? <FiCheck size={16} />
                                        : '2'}
                                </div>
                                <span style={styles.etapeTexte}>Terrain</span>
                            </div>

                            <div style={styles.etapeLigne}></div>

                            <div style={{
                                ...styles.etape,
                                ...(etapeActive >= 3 ? styles.etapeActive : {}),
                            }}>
                                <div style={{
                                    ...styles.etapeNumero,
                                    ...(etapeActive >= 3 ? styles.etapeNumeroActive : {}),
                                }}>
                                    {formData.date_visite_souhaitee && formData.heure_visite_souhaitee
                                        ? <FiCheck size={16} />
                                        : '3'}
                                </div>
                                <span style={styles.etapeTexte}>Visite</span>
                            </div>
                        </div>
                    </div>

                    {erreur && (
                        <div style={styles.erreur}>
                            <FiAlertCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            {erreur}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>

                        <div style={styles.carte}>
                            <div style={styles.carteHeader}>
                                <div style={styles.carteIcone}>
                                    <FiGrid size={20} color="#2E7D32" />
                                </div>
                                <div>
                                    <h2 style={styles.carteTitre}>Choisissez vos prestations</h2>
                                    <p style={styles.carteSousTitre}>
                                        {formData.prestation_ids.length > 0
                                            ? `${formData.prestation_ids.length} prestation${formData.prestation_ids.length > 1 ? 's' : ''} selectionnee${formData.prestation_ids.length > 1 ? 's' : ''}`
                                            : 'Selectionnez au moins une prestation'}
                                    </p>
                                </div>
                            </div>

                            {loadingPrestations ? (
                                <div style={styles.loadingMini}>
                                    <div style={styles.spinnerMini}></div>
                                    <span>Chargement...</span>
                                </div>
                            ) : (
                                <div style={styles.prestationsGrille}>
                                    {prestations.map((prestation) => {
                                        const isSelected = formData.prestation_ids.includes(prestation.id);

                                        return (
                                            <div
                                                key={prestation.id}
                                                style={{
                                                    ...styles.prestationCarte,
                                                    ...(isSelected ? styles.prestationCarteActive : {}),
                                                }}
                                                onClick={() => handlePrestationToggle(prestation.id)}
                                            >
                                                <div style={{
                                                    ...styles.checkbox,
                                                    ...(isSelected ? styles.checkboxActive : {}),
                                                }}>
                                                    {isSelected && <FiCheck size={14} />}
                                                </div>

                                                <div style={styles.prestationInfo}>
                                                    <p style={styles.prestationNom}>{prestation.nom}</p>
                                                    <p style={styles.prestationPrix}>
                                                        {Number(prestation.prix_par_hectare).toLocaleString('fr-FR')} FCFA / ha
                                                    </p>
                                                </div>   
                                            </div>
                                        );
                                        {fieldErrors.prestation_ids && (
                                            <p style={styles.erreurChamp}>{fieldErrors.prestation_ids}</p>
                                        )}
                                    })}
                                </div>
                            )}

                            {prestationsSelectionnees.length > 0 && (
                                <div style={styles.resumePrestations}>
                                    <p style={styles.resumeLabel}>Prestations selectionnees :</p>
                                    <div style={styles.resumeTags}>
                                        {prestationsSelectionnees.map(p => (
                                            <span key={p.id} style={styles.resumeTag}>
                                                {p.nom}
                                                <span
                                                    style={styles.resumeTagClose}
                                                    onClick={() => handlePrestationToggle(p.id)}
                                                >
                                                    ×
                                                </span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={styles.carte}>
                            <div style={styles.carteHeader}>
                                <div style={styles.carteIcone}>
                                    <FiMapPin size={20} color="#2E7D32" />
                                </div>
                                <div>
                                    <h2 style={styles.carteTitre}>Informations sur le terrain</h2>
                                    <p style={styles.carteSousTitre}>
                                        Indiquez la superficie et la localisation
                                    </p>
                                </div>
                            </div>

                            <div>
                                <div style={styles.champ}>
                                    <label style={styles.label}>
                                        <FiMaximize size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Superficie (en hectares)
                                    </label>
                                    <input
                                        type="number"
                                        name="superficie"
                                        value={formData.superficie}
                                        onChange={handleChange}
                                        style={{
                                            ...styles.input,
                                            ...(fieldErrors.superficie ? styles.inputErreur : {}),
                                        }}
                                        placeholder="Ex : 5"
                                        step="0.01"
                                        min="0"
                                    />
                                    {fieldErrors.superficie && (
                                        <p style={styles.erreurChamp}>{fieldErrors.superficie}</p>
                                    )}
                                </div>

                                <div style={styles.champ}>
                                    <label style={styles.label}>
                                        <FiMapPin size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Localisation du terrain
                                    </label>
                                    <CarteLocalisation
                                        value={formData.localisation}
                                        onChange={(adresse) => {
                                            setFormData(prev => ({
                                                ...prev,
                                                localisation: adresse,
                                            }));

                                            if (erreur) {
                                                setErreur('');
                                            }

                                            if (fieldErrors.localisation) {
                                                setFieldErrors(prev => ({
                                                    ...prev,
                                                    localisation: '',
                                                }));
                                            }
                                        }}
                                    />
                                    {fieldErrors.localisation && (
                                        <p style={styles.erreurChamp}>{fieldErrors.localisation}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div style={styles.carte}>
                            <div style={styles.carteHeader}>
                                <div style={styles.carteIcone}>
                                    <FiCalendar size={20} color="#2E7D32" />
                                </div>
                                <div>
                                    <h2 style={styles.carteTitre}>Date et heure de visite</h2>
                                    <p style={styles.carteSousTitre}>
                                        Choisissez quand vous souhaitez la visite de terrain
                                    </p>
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div style={styles.champ}>
                                    <label style={styles.label}>
                                        <FiCalendar size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Date
                                    </label>
                                    <input
                                        type="date"
                                        name="date_visite_souhaitee"
                                        value={formData.date_visite_souhaitee}
                                        onChange={handleChange}
                                        style={{
                                            ...styles.input,
                                            ...(fieldErrors.date_visite_souhaitee ? styles.inputErreur : {}),
                                        }}
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                    {fieldErrors.date_visite_souhaitee && (
                                        <p style={styles.erreurChamp}>{fieldErrors.date_visite_souhaitee}</p>
                                    )}
                                </div>

                                <div style={styles.champ}>
                                    <label style={styles.label}>
                                        <FiClock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Heure
                                    </label>
                                    <input
                                        type="time"
                                        name="heure_visite_souhaitee"
                                        value={formData.heure_visite_souhaitee}
                                        onChange={handleChange}
                                        style={{
                                            ...styles.input,
                                            ...(fieldErrors.heure_visite_souhaitee ? styles.inputErreur : {}),
                                        }}
                                    />
                                    {fieldErrors.heure_visite_souhaitee && (
                                        <p style={styles.erreurChamp}>{fieldErrors.heure_visite_souhaitee}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div style={styles.boutonsSection}>
                            <button
                                type="button"
                                style={styles.boutonAnnuler}
                                onClick={() => navigate('/client/demandes')}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.95)';
                                }}
                            >
                                <FiArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Annuler
                            </button>

                            <button
                                type="submit"
                                style={styles.boutonSoumettre}
                                disabled={loading}
                                onMouseEnter={(e) => {
                                    if (!loading) {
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
                                {loading ? 'Envoi en cours...' : 'Soumettre la demande'}
                            </button>
                        </div>

                    </form>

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
        maxWidth: '800px',
        margin: '0 auto',
        padding: '25px 20px',
    },


    headerSection: {
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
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


    etapesSection: {
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '18px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    etapes: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
    },
    etape: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        opacity: 0.4,
        transition: 'all 0.3s ease',
    },
    etapeActive: {
        opacity: 1,
    },
    etapeNumero: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: '#e0e0e0',
        color: '#999',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '14px',
        fontWeight: '700',
        transition: 'all 0.3s ease',
    },
    etapeNumeroActive: {
        backgroundColor: '#2E7D32',
        color: '#fff',
    },
    etapeTexte: {
        fontSize: '13px',
        color: '#555',
        fontWeight: '600',
    },
    etapeLigne: {
        width: '40px',
        height: '2px',
        backgroundColor: '#e0e0e0',
    },


    erreur: {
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

    carte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '24px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        marginBottom: '16px',
    },
    carteHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        marginBottom: '20px',
    },
    carteIcone: {
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    carteTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 3px',
        fontWeight: '600',
    },
    carteSousTitre: {
        color: '#999',
        fontSize: '12px',
        margin: 0,
    },

    prestationsGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '10px',
        marginBottom: '15px',
    },
    prestationCarte: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px',
        border: '2px solid #eee',
        borderRadius: '10px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    prestationCarteActive: {
        border: '2px solid #2E7D32',
        backgroundColor: '#E8F5E9',
    },
    checkbox: {
        width: '26px',
        height: '26px',
        border: '2px solid #ddd',
        borderRadius: '6px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        flexShrink: 0,
        transition: 'all 0.2s ease',
    },
    checkboxActive: {
        backgroundColor: '#2E7D32',
        borderColor: '#2E7D32',
    },
    prestationInfo: {},
    prestationNom: {
        fontWeight: '600',
        fontSize: '14px',
        color: '#333',
        margin: 0,
    },
    prestationPrix: {
        fontSize: '12px',
        color: '#2E7D32',
        margin: '4px 0 0',
        fontWeight: '600',
    },


    resumePrestations: {
        backgroundColor: '#f8fdf8',
        padding: '14px',
        borderRadius: '10px',
        border: '1px solid #e8f5e9',
    },
    resumeLabel: {
        fontSize: '12px',
        color: '#666',
        fontWeight: '600',
        margin: '0 0 8px',
    },
    resumeTags: {
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
    },
    resumeTag: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    },
    resumeTagClose: {
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '400',
        opacity: 0.8,
    },


    loadingMini: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        color: '#888',
        fontSize: '14px',
        padding: '20px 0',
    },
    spinnerMini: {
        width: '20px',
        height: '20px',
        border: '3px solid #e0e0e0',
        borderTop: '3px solid #2E7D32',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    },


    row: {
        display: 'flex',
        gap: '15px',
    },
    champ: {
        marginBottom: '5px',
        flex: 1,
    },
    label: {
        display: 'block',
        marginBottom: '6px',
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
        transition: 'border-color 0.3s ease',
        fontFamily: 'inherit',
    },


    boutonsSection: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginTop: '5px',
    },
    boutonAnnuler: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        color: '#666',
        border: '2px solid #e0e0e0',
        padding: '12px 25px',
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
        padding: '12px 28px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        display: 'flex',
        alignItems: 'center',
    },
    inputErreur: {
        border: '2px solid #f44336',
        backgroundColor: '#FFF5F5',
    },

    erreurChamp: {
        color: '#c62828',
        fontSize: '12px',
        marginTop: '6px',
        marginBottom: 0,
        fontWeight: '500',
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

export default NouvelleDemande;