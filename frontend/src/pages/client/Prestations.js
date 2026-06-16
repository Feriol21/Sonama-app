import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import backgroundImage from '../../assets/fond.jpg';
import Navbar from '../../components/Navbar';

const Prestations = () => {

    const [prestations, setPrestations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [panier, setPanier] = useState([]);
    const [recherche, setRecherche] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchPrestations = async () => {
            try {
                const response = await API.get('/prestations');
                setPrestations(response.data.prestations);
            } catch (error) {
                console.log('Erreur chargement prestations');
            }
            setLoading(false);
        };

        fetchPrestations();
    }, []);

    const handleTogglePanier = (id) => {
        if (panier.includes(id)) {
            setPanier(panier.filter(i => i !== id));
        } else {
            setPanier([...panier, id]);
        }
    };

    const handleContinuer = () => {
        localStorage.setItem(
            'prestations_selectionnees',
            JSON.stringify(panier)
        );
        navigate('/client/demandes/nouvelle');
    };


    const prestationsFiltrees = prestations.filter(p =>
        p.nom.toLowerCase().includes(recherche.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(recherche.toLowerCase()))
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
                            <h1 style={styles.titre}>Nos Prestations</h1>
                            <p style={styles.sousTitre}>
                                Découvrez nos services agricoles et sélectionnez ceux dont vous avez besoin
                            </p>
                        </div>

                        <div style={styles.rechercheContainer}>
                            <input
                                type="text"
                                value={recherche}
                                onChange={(e) => setRecherche(e.target.value)}
                                style={styles.rechercheInput}
                                placeholder="Rechercher une prestation..."
                            />
                        </div>
                    </div>


                    {panier.length > 0 && (
                        <div style={styles.panierBarre}>
                            <div style={styles.panierGauche}>
                                <div style={styles.panierBadge}>
                                    {panier.length}
                                </div>
                                <p style={styles.panierTexte}>
                                    prestation{panier.length > 1 ? 's' : ''} selectionnée{panier.length > 1 ? 's' : ''}
                                </p>
                            </div>
                            <button
                                style={styles.boutonContinuer}
                                onClick={handleContinuer}
                            >
                                Continuer vers la demande →
                            </button>
                        </div>
                    )}

                    <p style={styles.compteur}>
                        {prestationsFiltrees.length} prestation{prestationsFiltrees.length > 1 ? 's' : ''} disponible{prestationsFiltrees.length > 1 ? 's' : ''}
                    </p>

                    {loading ? (
                        <div style={styles.loadingContainer}>
                            <div style={styles.spinner}></div>
                            <p style={styles.loadingTexte}>Chargement des prestations...</p>
                        </div>
                    ) : prestationsFiltrees.length === 0 ? (
                        <div style={styles.videContainer}>
                            <p style={styles.videIcone}>🔍</p>
                            <p style={styles.videTexte}>
                                {recherche
                                    ? `Aucune prestation ne correspond a "${recherche}"`
                                    : 'Aucune prestation disponible pour le moment'}
                            </p>
                        </div>
                    ) : (
                        <div style={styles.grille}>
                            {prestationsFiltrees.map((prestation) => {

                                const isSelected = panier.includes(prestation.id);

                                return (
                                    <div
                                        key={prestation.id}
                                        style={{
                                            ...styles.carte,
                                            ...(isSelected ? styles.carteActive : {}),
                                        }}
                                    >
                                        {/* Badge sélectionné */}
                                        {isSelected && (
                                            <div style={styles.selectedBadge}>✓</div>
                                        )}

                                        {/* Photo cliquable */}
                                        <div
                                            style={styles.photoContainer}
                                            onClick={() => navigate(`/client/prestations/${prestation.id}`)}
                                        >
                                            {prestation.photo ? (
                                                <img
                                                    src={`http://127.0.0.1:8000/storage/${prestation.photo}`}
                                                    alt={prestation.nom}
                                                    style={styles.photo}
                                                />
                                            ) : (
                                                <div style={styles.photoVide}>
                                                    <span style={styles.photoVideIcone}></span>
                                                    <span style={styles.photoVideTexte}>Aperçu non disponible</span>
                                                </div>
                                            )}

                                            {/* Overlay au survol */}
                                            <div style={styles.photoOverlay}>
                                                <span style={styles.voirDetail}>Voir les détails</span>
                                            </div>
                                        </div>

                                        {/* Contenu */}
                                        <div style={styles.carteContenu}>

                                            <div
                                                style={styles.carteHeader}
                                                onClick={() => navigate(`/client/prestations/${prestation.id}`)}
                                            >
                                                <h3 style={styles.carteNom}>
                                                    {prestation.nom}
                                                </h3>
                                            </div>

                                            <p style={styles.carteDescription}>
                                                {prestation.description || 'Pas de description disponible'}
                                            </p>

                                            <div style={styles.cartePrixContainer}>
                                                <span style={styles.cartePrixLabel}>A partir de</span>
                                                <span style={styles.cartePrix}>
                                                    {Number(prestation.prix_par_hectare).toLocaleString('fr-FR')}
                                                </span>
                                                <span style={styles.cartePrixUnite}>FCFA / ha</span>
                                            </div>

                                            <button
                                                style={isSelected ? styles.boutonRetirer : styles.boutonAjouter}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleTogglePanier(prestation.id);
                                                }}
                                                onMouseEnter={(e) => {
                                                    if (!isSelected) {
                                                        e.target.style.backgroundColor = '#1B5E20';
                                                    }
                                                }}
                                                onMouseLeave={(e) => {
                                                    if (!isSelected) {
                                                        e.target.style.backgroundColor = '#2E7D32';
                                                    }
                                                }}
                                            >
                                                {isSelected ? '✓ Selectionnee' : '+ Ajouter a ma demande'}
                                            </button>

                                        </div>
                                    </div>
                                );
                            })}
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
        backgroundColor: 'rgba(255,255,255,0.85)',
        zIndex: -1,
    },
    page: {
        padding: '20px 20px 20px 270px',
        minHeight: '100vh',
    },
    content: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
    },

    headerSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '25px',
        flexWrap: 'wrap',
        gap: '15px',
    },
    titre: {
        color: '#1B5E20',
        fontSize: '28px',
        margin: '0 0 5px',
        letterSpacing: '0.5px',
    },
    sousTitre: {
        color: '#666',
        fontSize: '14px',
        margin: 0,
    },
    rechercheContainer: {
        minWidth: '280px',
    },
    rechercheInput: {
        width: '100%',
        padding: '12px 18px',
        borderRadius: '25px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        outline: 'none',
        backgroundColor: 'rgba(255,255,255,0.95)',
        transition: 'border-color 0.3s',
        marginTop: '50px',
    },

    panierBarre: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(46,125,50,0.08)',
        padding: '14px 22px',
        borderRadius: '12px',
        marginBottom: '20px',
        border: '1px solid rgba(46,125,50,0.25)',
        backdropFilter: 'blur(10px)',
    },
    panierGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    panierBadge: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    panierTexte: {
        color: '#2E7D32',
        fontWeight: '600',
        fontSize: '14px',
        margin: 0,
    },
    boutonContinuer: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'background-color 0.3s',
    }, 

    compteur: {
        color: '#888',
        fontSize: '13px',
        marginBottom: '15px',
    },

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px',
    },
    spinner: {
        width: '40px',
        height: '40px',
        border: '4px solid #e0e0e0',
        borderTop: '4px solid #2E7D32',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '15px',
    },
    loadingTexte: {
        color: '#888',
        fontSize: '14px',
    },                                                             

    videContainer: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        padding: '50px',
        borderRadius: '12px',
        textAlign: 'center',
    },
    videIcone: {
        fontSize: '40px',
        marginBottom: '10px',
    },
    videTexte: {
        color: '#999',
        fontSize: '16px',
        margin: 0,
    },

    grille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '22px',
    },

    carte: {
        backgroundColor: '#fff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
        border: '2px solid transparent',
        transition: 'all 0.3s ease',
        position: 'relative',
    },
    carteActive: {
        border: '2px solid #2E7D32',
        boxShadow: '0 4px 20px rgba(46,125,50,0.15)',
        transform: 'translateY(-2px)',
    },
    selectedBadge: {
        position: 'absolute',
        top: '12px',
        right: '12px',
        backgroundColor: '#2E7D32',
        color: '#fff',
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '16px',
        fontWeight: 'bold',
        zIndex: 2,
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    },

    photoContainer: {
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
    },
    photo: {
        width: '100%',
        height: '200px',
        objectFit: 'cover',
        transition: 'transform 0.4s ease',
    },
    photoVide: {
        width: '100%',
        height: '200px',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
    },
    photoVideIcone: {
        fontSize: '36px',
    },
    photoVideTexte: {
        color: '#bbb',
        fontSize: '13px',
    },
    photoOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.35)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0,
        transition: 'opacity 0.3s ease',
    },
    voirDetail: {
        color: '#fff',
        fontSize: '14px',
        fontWeight: '600',
        padding: '8px 20px',
        borderRadius: '20px',
        backgroundColor: 'rgba(255,255,255,0.2)',
        border: '1px solid rgba(255,255,255,0.5)',
    },

    carteContenu: {
        padding: '18px',
    },
    carteHeader: {
        cursor: 'pointer',
    },
    carteNom: {
        color: '#1B5E20',
        fontSize: '18px',
        fontWeight: '700',
        marginBottom: '8px',
        marginTop: 0,
        letterSpacing: '0.3px',
    },
    carteDescription: {
        color: '#777',
        fontSize: '13px',
        marginBottom: '14px',
        lineHeight: '1.5',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
    },

    cartePrixContainer: {
        display: 'flex',
        alignItems: 'baseline',
        gap: '6px',
        marginBottom: '16px',
        padding: '10px 14px',
        backgroundColor: '#f8fdf8',
        borderRadius: '8px',
        border: '1px solid #e8f5e9',
    },
    cartePrixLabel: {
        color: '#999',
        fontSize: '11px',
        textTransform: 'uppercase',
    },
    cartePrix: {
        color: '#2E7D32',
        fontSize: '22px',
        fontWeight: '800',
    },
    cartePrixUnite: {
        color: '#888',
        fontSize: '12px',
    },

    boutonAjouter: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        letterSpacing: '0.3px',
    },
    boutonRetirer: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        border: '2px solid #2E7D32',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        letterSpacing: '0.3px',
    },
};

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .carte:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.12);
    }

    .photoContainer:hover .photo {
        transform: scale(1.05);
    }

    .photoContainer:hover .photoOverlay {
        opacity: 1;
    }

    .rechercheInput:focus {
        border-color: #2E7D32;
    }
`;
document.head.appendChild(styleSheet);

export default Prestations;