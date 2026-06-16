import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import Pagination from '../../components/Pagination';
import {
    FiPlusCircle,
    FiEdit2,
    FiTrash2,
    FiToggleLeft,
    FiToggleRight,
    FiImage,
    FiInbox,
    FiCheckCircle,
    FiXCircle,
} from 'react-icons/fi';

const Prestations = () => {

    const [prestations, setPrestations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');
    const [page, setPage] = useState(1);
    const itemsParPage = 8;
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

    const handleChangerStatut = async (id, statutActuel) => {
        const nouveauStatut = statutActuel === 'Disponible'
            ? 'Non disponible'
            : 'Disponible';

        try {
            await API.put(`/prestations/${id}/statut`, { statut: nouveauStatut });
            setPrestations(prestations.map(p =>
                p.id === id ? { ...p, statut: nouveauStatut } : p
            ));
        } catch (error) {
            alert('Erreur lors du changement de statut');
        }
    };



    const prestationsFiltrees = filtre === 'tous'
        ? prestations
        : prestations.filter(p => p.statut === filtre);

    const prestationsPaginees = prestationsFiltrees.slice(
        (page - 1) * itemsParPage,
        page * itemsParPage
    );     

    const disponibles = prestations.filter(p => p.statut === 'Disponible').length;
    const indisponibles = prestations.filter(p => p.statut === 'Non disponible').length;


    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div>
                        <h1 style={styles.titre}>Gestion des prestations</h1>
                        <p style={styles.sousTitre}>
                            {prestations.length} prestation{prestations.length > 1 ? 's' : ''} au total
                        </p>
                    </div>

                    <button
                        style={styles.boutonAjouter}
                        onClick={() => navigate('/admin/prestations/ajouter')}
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
                        Ajouter une prestation
                    </button>
                </div>

                <div style={styles.statsSection}>
                    <div
                        style={{
                            ...styles.statCarte,
                            borderTop: '4px solid #2E7D32',
                            ...(filtre === 'Disponible' ? styles.statCarteActive : {})
                        }}
                        onClick={() => setFiltre(filtre === 'Disponible' ? 'tous' : 'Disponible')}
                    >
                        <FiCheckCircle size={22} color="#2E7D32" style={{ marginBottom: '6px' }} />
                        <p style={{...styles.statNombre, color: '#2E7D32'}}>{disponibles}</p>
                        <p style={styles.statLabel}>Disponibles</p>
                    </div>

                    <div
                        style={{
                            ...styles.statCarte,
                            borderTop: '4px solid #f44336',
                            ...(filtre === 'Non disponible' ? styles.statCarteActive : {})
                        }}
                        onClick={() => setFiltre(filtre === 'Non disponible' ? 'tous' : 'Non disponible')}
                    >
                        <FiXCircle size={22} color="#f44336" style={{ marginBottom: '6px' }} />
                        <p style={{...styles.statNombre, color: '#f44336'}}>{indisponibles}</p>
                        <p style={styles.statLabel}>Non disponibles</p>
                    </div>

                    <div
                        style={{
                            ...styles.statCarte,
                            borderTop: '4px solid #fcd307',
                            ...(filtre === 'tous' ? styles.statCarteActive : {})
                        }}
                        onClick={() => setFiltre('tous')}
                    >
                        <FiInbox size={22} color="#fcd307" style={{ marginBottom: '6px' }} />
                        <p style={{...styles.statNombre, color: '#fcd307'}}>{prestations.length}</p>
                        <p style={styles.statLabel}>Total</p>
                    </div>
                </div>

                {loading ? (
                    <div style={styles.loadingContainer}>
                        <div style={styles.spinner}></div>
                        <p style={styles.loadingTexte}>Chargement des prestations...</p>
                    </div>
                ) : prestationsFiltrees.length === 0 ? (
                    <div style={styles.videContainer}>
                        <FiInbox size={45} color="#ccc" />
                        <p style={styles.videTexte}>
                            {filtre !== 'tous'
                                ? `Aucune prestation avec le statut "${filtre}"`
                                : 'Aucune prestation pour le moment'}
                        </p>
                        {filtre === 'tous' && (
                            <button
                                style={styles.boutonPremiere}
                                onClick={() => navigate('/admin/prestations/ajouter')}
                            >
                                <FiPlusCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Ajouter une prestation
                            </button>
                        )}
                    </div>
                ) : (
                    <div style={styles.prestationsListe}>
                        {prestationsPaginees.map((prestation) => (
                            <div key={prestation.id} style={styles.prestationCarte}>

                                <div style={styles.prestationPhoto}>
                                    {prestation.photo ? (
                                        <img
                                            src={`http://127.0.0.1:8000/storage/${prestation.photo}`}
                                            alt={prestation.nom}
                                            style={styles.photo}
                                        />
                                    ) : (
                                        <div style={styles.photoVide}>
                                            <FiImage size={24} color="#ccc" />
                                        </div>
                                    )}
                                </div>

                                <div style={styles.prestationInfos}>
                                    <h3 style={styles.prestationNom}>{prestation.nom}</h3>
                                    <p style={styles.prestationDescription}>
                                        {prestation.description
                                            ? prestation.description.substring(0, 80) + (prestation.description.length > 80 ? '...' : '')
                                            : 'Pas de description'}
                                    </p>
                                    <p style={styles.prestationPrix}>
                                        {Number(prestation.prix_par_hectare).toLocaleString('fr-FR')} FCFA / ha
                                    </p>
                                </div>

                                <div style={styles.prestationStatut}>
                                    <span style={{
                                        ...styles.statutBadge,
                                        backgroundColor: prestation.statut === 'Disponible' ? '#4CAF50' : '#f44336',
                                    }}>
                                        {prestation.statut === 'Disponible'
                                            ? <FiCheckCircle size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                            : <FiXCircle size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                        }
                                        {prestation.statut}
                                    </span>
                                </div>

                                <div style={styles.prestationActions}>
                                    <button
                                        style={styles.boutonModifier}
                                        onClick={() => navigate(`/admin/prestations/${prestation.id}/modifier`)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = '#1565C0';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = '#1976D2';
                                        }}
                                    >
                                        <FiEdit2 size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                        Modifier
                                    </button>

                                    <button
                                        style={prestation.statut === 'Disponible'
                                            ? styles.boutonDesactiver
                                            : styles.boutonActiver}
                                        onClick={() => handleChangerStatut(prestation.id, prestation.statut)}
                                    >
                                        {prestation.statut === 'Disponible' ? (
                                            <>
                                                <FiToggleRight size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                                Désactiver
                                            </>
                                        ) : (
                                            <>
                                                <FiToggleLeft size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                                Activer
                                            </>
                                        )}
                                    </button>

                                </div>

                            </div>
                        ))}
                    </div>
                )}

                <Pagination
                    totalItems={prestationsFiltrees.length}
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '22px',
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
    boutonAjouter: {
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
        marginTop: '70px',
    },

    statsSection: {
        display: 'flex',
        gap: '14px',
        marginBottom: '20px',
        flexWrap: 'wrap',
    },
    statCarte: {
        backgroundColor: '#fff',
        padding: '18px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        flex: '1',
        minWidth: '150px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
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
    boutonPremiere: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    prestationsListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    prestationCarte: {
        backgroundColor: '#fff',
        padding: '16px 20px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        transition: 'all 0.3s ease',
    },

    // ── PHOTO ──
    prestationPhoto: {
        flexShrink: 0,
    },
    photo: {
        width: '70px',
        height: '70px',
        objectFit: 'cover',
        borderRadius: '10px',
    },
    photoVide: {
        width: '70px',
        height: '70px',
        backgroundColor: '#f5f5f5',
        borderRadius: '10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // ── INFOS ──
    prestationInfos: {
        flex: 2,
    },
    prestationNom: {
        color: '#1B5E20',
        fontSize: '16px',
        fontWeight: '700',
        margin: '0 0 4px',
    },
    prestationDescription: {
        color: '#888',
        fontSize: '13px',
        margin: '0 0 6px',
    },
    prestationPrix: {
        color: '#2E7D32',
        fontSize: '15px',
        fontWeight: '700',
        margin: 0,
    },

    // ── STATUT ──
    prestationStatut: {
        flexShrink: 0,
    },
    statutBadge: {
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    // ── ACTIONS ──
    prestationActions: {
        display: 'flex',
        gap: '8px',
        flexShrink: 0,
    },
    boutonModifier: {
        backgroundColor: '#fcd307',
        color: '#fff',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonActiver: {
        backgroundColor: '#4CAF50',
        color: '#fff',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
    },
    boutonDesactiver: {
        backgroundColor: '#e10d25',
        color: '#fff',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
    },
    boutonSupprimer: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '8px 14px',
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

export default Prestations;