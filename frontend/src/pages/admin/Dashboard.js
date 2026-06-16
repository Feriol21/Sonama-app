import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import SelectStatut from '../../components/SelectStatut';
import {
    FiGrid,
    FiCheckCircle,
    FiDollarSign,
    FiCalendar,
    FiRefreshCw,
    FiFileText,
    FiUsers,
    FiBarChart2,
    FiArrowRight,
    FiClock,
} from 'react-icons/fi';

const Dashboard = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [periode, setPeriode] = useState('');
    const [detailFiltre, setDetailFiltre] = useState('');
    const [filtre, setFiltre] = useState('tous');
    const [dateDebut, setDateDebut] = useState('');
    const [dateFin, setDateFin] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                let url = '/dashboard';
                const params = [];

                if (periode) params.push(`periode=${periode}`);
                if (dateDebut) params.push(`date_debut=${dateDebut}`);
                if (dateFin) params.push(`date_fin=${dateFin}`);
                if (params.length > 0) url += '?' + params.join('&');

                const response = await API.get(url);
                setStats(response.data.statistiques);
            } catch (error) {
                console.log('Erreur chargement dashboard');
            }
            setLoading(false);
        };

        fetchStats();
    }, [periode, dateDebut, dateFin]);

    const getStatutColor = (statut) => {
        switch (statut) {
            case 'en_attente': return '#FF9800';
            case 'visite_confirmee': return '#2196F3';
            case 'visite_effectuee': return '#03A9F4';
            case 'acceptees': return '#4CAF50';
            case 'refusees': return '#f44336';
            case 'attente_paiement': return '#f1711b';
            case 'confirmees': return '#8BC34A';
            case 'en_cours': return '#2E7D32';
            case 'annulees': return '#9E9E9E';
            default: return '#333';
        }
    };

    const detailOptions = [
        { value: '', label: 'Choisir un statut' },
        { value: 'en_attente', label: 'En attente' },
        { value: 'visite_confirmee', label: 'Visite confirmee' },
        { value: 'visite_effectuee', label: 'Visite effectuee' },
        { value: 'acceptees', label: 'Acceptees' },
        { value: 'refusees', label: 'Refusees' },
        { value: 'attente_paiement', label: 'Attente paiement' },
        { value: 'confirmees', label: 'Confirmees' },
        { value: 'en_cours', label: 'En cours' },
        { value: 'annulees', label: 'Annulees' },
    ];

    const hasFiltreActif = periode || dateDebut || dateFin;

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div>
                        <h1 style={styles.titre}>Dashboard Administrateur</h1>
                        <p style={styles.bienvenue}>
                            Bienvenue, {user?.prenom} {user?.nom}
                        </p>
                    </div>
                    {hasFiltreActif && (
                        <div style={styles.filtreActifBadge}>
                            <FiClock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Filtre actif
                        </div>
                    )}
                </div>

                <div style={styles.filtresSection}>

                    <div style={styles.filtreGroupe}>
                        <label style={styles.filtreLabel}>
                            <FiCalendar size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                            Periode :
                        </label>
                        <select
                            value={periode}
                            onChange={(e) => {
                                setPeriode(e.target.value);
                                if (e.target.value) {
                                    setDateDebut('');
                                    setDateFin('');
                                }
                            }}
                            style={styles.filtreSelect}
                        >
                            <option value="">Tout</option>
                            <option value="jour">Aujourd'hui</option>
                            <option value="semaine">Cette semaine</option>
                            <option value="mois">Ce mois</option>
                        </select>
                    </div>

                    <div style={styles.separateur}>ou</div>

                    <div style={styles.filtreGroupe}>
                        <label style={styles.filtreLabel}>Du :</label>
                        <input
                            type="date"
                            value={dateDebut}
                            onChange={(e) => {
                                setDateDebut(e.target.value);
                                setPeriode('');
                            }}
                            style={styles.filtreInput}
                            max={new Date().toISOString().split('T')[0]}
                        />
                    </div>

                    <div style={styles.filtreGroupe}>
                        <label style={styles.filtreLabel}>Au :</label>
                        <input
                            type="date"
                            value={dateFin}
                            onChange={(e) => {
                                setDateFin(e.target.value);
                                setPeriode('');
                            }}
                            style={styles.filtreInput}
                            max={new Date().toISOString().split('T')[0]}
                            min={dateDebut || ''}
                        />
                    </div>

                    {hasFiltreActif && (
                        <button
                            style={styles.boutonReset}
                            onClick={() => {
                                setPeriode('');
                                setDateDebut('');
                                setDateFin('');
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d32f2f'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
                        >
                            <FiRefreshCw size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Reinitialiser
                        </button>
                    )}

                </div>

                {loading ? (
                    <div style={styles.loadingContainer}>
                        <div style={styles.spinner}></div>
                        <p style={styles.loadingTexte}>Chargement des statistiques...</p>
                    </div>
                ) : stats ? (
                    <div>

                        <div style={styles.cartes}>

                            <div style={{...styles.carte, borderTop: '4px solid #fcd307'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiGrid size={24} color="#fcd307" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#fcd307'}}>
                                    {stats.total_demandes}
                                </p>
                                <p style={styles.carteLabel}>Total demandes</p>
                            </div>

                            <div style={{...styles.carte, borderTop: '4px solid #1B5E20'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiCheckCircle size={24} color="#1B5E20" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#1B5E20'}}>
                                    {stats.terminees}
                                </p>
                                <p style={styles.carteLabel}>Terminées</p>
                            </div>

                            <div style={{...styles.carte, borderTop: '4px solid #2E7D32'}}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                                }}
                            >
                                <div style={styles.carteIcone}>
                                    <FiDollarSign size={24} color="#2E7D32" />
                                </div>
                                <p style={{...styles.carteNombre, color: '#2E7D32', fontSize: '22px'}}>
                                    {Number(stats.paiements_recus).toLocaleString('fr-FR')} FCFA
                                </p>
                                <p style={styles.carteLabel}>Total paiements reçus</p>
                            </div>

                        </div>

                        <div style={styles.detailSection}>
                            <h2 style={styles.sectionTitre}>
                                <FiBarChart2 size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Détail des demandes par statut
                            </h2>

                            <div style={styles.filtreGroupe}>
                                <label style={styles.filtreLabel}>Voir le détail :</label>
                                 <SelectStatut
                                    value={filtre}
                                    onChange={(val) => setFiltre(val)}
                                    options="demandes"
                                />
                            </div>

                            {detailFiltre ? (
                                <div style={{
                                    ...styles.detailCarte,
                                    borderLeft: `4px solid ${getStatutColor(detailFiltre)}`,
                                }}>
                                    <div style={styles.detailContenu}>
                                        <div>
                                            <p style={{
                                                ...styles.detailNombre,
                                                color: getStatutColor(detailFiltre),
                                            }}>
                                                {stats[detailFiltre]}
                                            </p>
                                            <p style={styles.detailLabel}>
                                                {detailOptions.find(o => o.value === detailFiltre)?.label}
                                            </p>
                                        </div>
                                        <div style={{
                                            ...styles.detailBadge,
                                            backgroundColor: getStatutColor(detailFiltre) + '20',
                                        }}>
                                            <FiGrid size={30} color={getStatutColor(detailFiltre)} />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div style={styles.detailVide}>
                                    <FiBarChart2 size={30} color="#ddd" />
                                    <p style={styles.detailVideTexte}>
                                        Selectionnez un statut pour voir le détail
                                    </p>
                                </div>
                            )}
                        </div>

                        <h2 style={styles.sectionTitre}>Raccourcis</h2>
                        <div style={styles.raccourcis}>

                            <div
                                style={styles.raccourci}
                                onClick={() => navigate('/admin/demandes')}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#E8F5E9';
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#fff';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div style={styles.raccourciIcone}>
                                    <FiFileText size={22} color="#2E7D32" />
                                </div>
                                <div>
                                    <p style={styles.raccourciTitre}>Demandes</p>
                                    <p style={styles.raccourciSous}>Voir toutes les demandes</p>
                                </div>
                                <FiArrowRight size={18} color="#ccc" style={{ marginLeft: 'auto' }} />
                            </div>

                            <div
                                style={styles.raccourci}
                                onClick={() => navigate('/admin/prestations')}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#E8F5E9';
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#fff';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div style={styles.raccourciIcone}>
                                    <FiGrid size={22} color="#2E7D32" />
                                </div>
                                <div>
                                    <p style={styles.raccourciTitre}>Prestations</p>
                                    <p style={styles.raccourciSous}>Gérer les prestations</p>
                                </div>
                                <FiArrowRight size={18} color="#ccc" style={{ marginLeft: 'auto' }} />
                            </div>

                            <div
                                style={styles.raccourci}
                                onClick={() => navigate('/admin/utilisateurs')}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#E8F5E9';
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#fff';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div style={styles.raccourciIcone}>
                                    <FiUsers size={22} color="#2E7D32" />
                                </div>
                                <div>
                                    <p style={styles.raccourciTitre}>Utilisateurs</p>
                                    <p style={styles.raccourciSous}>Gérer les utilisateurs</p>
                                </div>
                                <FiArrowRight size={18} color="#ccc" style={{ marginLeft: 'auto' }} />
                            </div>

                        </div>

                    </div>
                ) : (
                    <div style={styles.erreurContainer}>
                        <p style={styles.erreurTexte}>Erreur de chargement</p>
                    </div>
                )}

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
        gap: '10px',
    },
    titre: {
        color: '#1B5E20',
        fontSize: '26px',
        margin: '0 0 4px',
        fontWeight: '700',
    },
    bienvenue: {
        color: '#999',
        fontSize: '13px',
        margin: 0,
    },
    filtreActifBadge: {
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
    },

    filtresSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '25px',
        flexWrap: 'wrap',
        backgroundColor: '#fff',
        padding: '16px 22px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    filtreGroupe: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    filtreLabel: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#333',
        whiteSpace: 'nowrap',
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
        minWidth: '180px',
        fontFamily: 'inherit',
    },
    separateur: {
        color: '#999',
        fontSize: '14px',
        fontWeight: '600',
    },
    filtreInput: {
        padding: '8px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        color: '#333',
        backgroundColor: '#fff',
        cursor: 'pointer',
        outline: 'none',
        fontFamily: 'inherit',
    },
    boutonReset: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '9px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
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

    cartes: {
        display: 'flex',
        gap: '16px',
        marginBottom: '25px',
        flexWrap: 'wrap',
    },
    carte: {
        backgroundColor: '#fff',
        padding: '22px 20px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        flex: '1',
        minWidth: '250px',
        transition: 'all 0.3s ease',
        cursor: 'default',
    },
    carteIcone: {
        marginBottom: '10px',
    },
    carteNombre: {
        fontSize: '32px',
        fontWeight: '800',
        margin: '0 0 5px',
    },
    carteLabel: {
        fontSize: '13px',
        color: '#888',
        margin: 0,
        fontWeight: '500',
    },

    sectionTitre: {
        color: '#333',
        fontSize: '18px',
        marginBottom: '15px',
        marginTop: '10px',
        fontWeight: '600',
    },


    detailSection: {
        backgroundColor: '#fff',
        padding: '22px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        marginBottom: '25px',
    },
    detailCarte: {
        backgroundColor: '#f9f9f9',
        padding: '20px',
        borderRadius: '10px',
        marginTop: '14px',
    },
    detailContenu: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    detailNombre: {
        fontSize: '40px',
        fontWeight: '800',
        margin: '0 0 5px',
    },
    detailLabel: {
        fontSize: '15px',
        color: '#666',
        margin: 0,
    },
    detailBadge: {
        width: '60px',
        height: '60px',
        borderRadius: '14px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    detailVide: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '30px',
        gap: '10px',
    },
    detailVideTexte: {
        color: '#999',
        fontSize: '14px',
        margin: 0,
    },


    raccourcis: {
        display: 'flex',
        flexDirection: 'row',
        gap: '12px',
        marginBottom: '20px',
        flexWrap: 'wrap',
    },
    raccourci: {
        backgroundColor: '#fff',
        padding: '18px 22px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        flex: '1',
        minWidth: '250px',
    },
    raccourciIcone: {
        width: '46px',
        height: '46px',
        borderRadius: '12px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    raccourciTitre: {
        color: '#1B5E20',
        fontSize: '15px',
        fontWeight: '700',
        margin: '0 0 3px',
    },
    raccourciSous: {
        color: '#999',
        fontSize: '12px',
        margin: 0,
    },

    // ──────────────────────────
    // ERREUR
    // ──────────────────────────

    erreurContainer: {
        textAlign: 'center',
        padding: '40px',
        backgroundColor: '#fff',
        borderRadius: '14px',
    },
    erreurTexte: {
        color: '#f44336',
        fontSize: '16px',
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

export default Dashboard;