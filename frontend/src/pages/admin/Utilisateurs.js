import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import SelectModerne from '../../components/SelectStatut';
import Pagination from '../../components/Pagination';
import {
    FiUsers,
    FiUserPlus,
    FiEye,
    FiTrash2,
    FiFilter,
    FiInbox,
    FiShield,
    FiUser,
    FiClipboard,
    FiTruck,
} from 'react-icons/fi';

const Utilisateurs = () => {

    const [utilisateurs, setUtilisateurs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtre, setFiltre] = useState('tous');
    const [page, setPage] = useState(1);
    const itemsParPage = 6;
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [userASupprimer, setUserASupprimer] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUtilisateurs = async () => {
            try {
                const response = await API.get('/admin/utilisateurs');
                setUtilisateurs(response.data.utilisateurs);
            } catch (error) {
                console.log('Erreur chargement utilisateurs');
            }
            setLoading(false);
        };

        fetchUtilisateurs();
    }, []);

    const utilisateursFiltres = filtre === 'tous'
        ? utilisateurs
        : utilisateurs.filter(u => u.role === filtre);

    const utilisateursPaginees = utilisateursFiltres.slice(
        (page - 1) * itemsParPage,
        page * itemsParPage
    );    

    const getRoleColor = (role) => {
        switch (role) {
            case 'admin': return '#f44336';
            case 'client': return '#4CAF50';
            case 'controleur': return '#fcd307';
            case 'tractoriste': return '#fcd307';
            default: return '#333';
        }
    };

    const getRoleIcone = (role) => {
        switch (role) {
            case 'admin': return <FiShield size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />;
            case 'client': return <FiUser size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />;
            case 'controleur': return <FiClipboard size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />;
            case 'tractoriste': return <FiTruck size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />;
            default: return null;
        }
    };

    const handleSupprimer = (id) => {
        setUserASupprimer(id);
        setShowDeleteModal(true);
    };

    const confirmerSuppression = async () => {
        try {
            await API.delete(`/admin/utilisateurs/${userASupprimer}`);
            setUtilisateurs(utilisateurs.filter(u => u.id !== userASupprimer));
        } catch (error) {
            alert(error.response?.data?.message || 'Erreur lors de la suppression');
        }

        setShowDeleteModal(false);
        setUserASupprimer(null);
    };

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div style={styles.headerGauche}>
                        <h1 style={styles.titre}>Gestion des utilisateurs</h1>
                        <p style={styles.sousTitre}>
                            {utilisateurs.length} utilisateur{utilisateurs.length > 1 ? 's' : ''} au total
                        </p>
                    </div>

                    <button
                        style={styles.boutonAjouter}
                        onClick={() => navigate('/admin/utilisateurs/ajouter')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#1B5E20';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#2E7D32';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        <FiUserPlus size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Ajouter un utilisateur
                    </button>
                </div>


                <div style={styles.stats}>

                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #4CAF50',
                            ...(filtre === 'client' ? styles.statCarteActive : {})}}
                        onClick={() => setFiltre(filtre === 'client' ? 'tous' : 'client')}
                    >
                        <div style={styles.statIcone}>
                            <FiUser size={22} color="#4CAF50" />
                        </div>
                        <p style={{...styles.statNombre, color: '#4CAF50'}}>
                            {utilisateurs.filter(u => u.role === 'client').length}
                        </p>
                        <p style={styles.statLabel}>Clients</p>
                    </div>

                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #f44336',
                            ...(filtre === 'admin' ? styles.statCarteActive : {})}}
                        onClick={() => setFiltre(filtre === 'admin' ? 'tous' : 'admin')}
                    >
                        <div style={styles.statIcone}>
                            <FiShield size={22} color="#f44336" />
                        </div>
                        <p style={{...styles.statNombre, color: '#f44336'}}>
                            {utilisateurs.filter(u => u.role === 'admin').length}
                        </p>
                        <p style={styles.statLabel}>Admins</p>
                    </div>

                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #fcd307',
                            ...(filtre === 'controleur' ? styles.statCarteActive : {})}}
                        onClick={() => setFiltre(filtre === 'controleur' ? 'tous' : 'controleur')}
                    >
                        <div style={styles.statIcone}>
                            <FiClipboard size={22} color="#fcd307" />
                        </div>
                        <p style={{...styles.statNombre, color: '#fcd307'}}>
                            {utilisateurs.filter(u => u.role === 'controleur').length}
                        </p>
                        <p style={styles.statLabel}>Controleurs</p>
                    </div>

                    <div
                        style={{...styles.statCarte, borderTop: '4px solid #fcd307',
                            ...(filtre === 'tractoriste' ? styles.statCarteActive : {})}}
                        onClick={() => setFiltre(filtre === 'tractoriste' ? 'tous' : 'tractoriste')}
                    >
                        <div style={styles.statIcone}>
                            <FiTruck size={22} color="#fcd307" />
                        </div>
                        <p style={{...styles.statNombre, color: '#fcd307'}}>
                            {utilisateurs.filter(u => u.role === 'tractoriste').length}
                        </p>
                        <p style={styles.statLabel}>Tractoristes</p>
                    </div>

                </div>


                <div style={styles.filtreSection}>
                    <FiFilter size={15} color="#2E7D32" />
                    <label style={styles.filtreLabel}>Filtrer par role :</label>

                    <SelectModerne
                        value={filtre}
                        onChange={(val) => {
                            setFiltre(val);
                            setPage(1);
                        }}   
                        placeholder="Tous les rôles"
                        options={[
                            { value: 'tous', label: 'Tous les rôles' },
                            { value: 'admin', label: 'Admin', color: '#f44336' },
                            { value: 'client', label: 'Client', color: '#4CAF50' },
                            { value: 'controleur', label: 'Contrôleur', color: '#fcd307' },
                            { value: 'tractoriste', label: 'Tractoriste', color: '#fcd307' },
                        ]}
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
                        <p style={styles.loadingTexte}>Chargement des utilisateurs...</p>
                    </div>
                ) : utilisateursFiltres.length === 0 ? (
                    <div style={styles.videContainer}>
                        <FiInbox size={45} color="#ccc" />
                        <p style={styles.videTexte}>
                            Aucun utilisateur {filtre !== 'tous' ? `avec le role "${filtre}"` : ''}
                        </p>
                    </div>
                ) : (
                    <div style={styles.listeListe}>
                        {utilisateursPaginees.map((user, index) => (
                            <div key={user.id} style={styles.userCarte}>

                                <div style={styles.userGauche}>
                                    <div style={{
                                        ...styles.userAvatar,
                                        backgroundColor: getRoleColor(user.role) + '20',
                                        border: `2px solid ${getRoleColor(user.role)}`,
                                    }}>
                                        <span style={{ color: getRoleColor(user.role), fontWeight: '700', fontSize: '16px' }}>
                                            {user.nom?.charAt(0)?.toUpperCase()}
                                        </span>
                                    </div>

                                    <div style={styles.userInfo}>
                                        <p style={styles.userNom}>
                                            {user.nom} {user.prenom}
                                        </p>
                                        <p style={styles.userEmail}>{user.email}</p>
                                        <p style={styles.userTel}>{user.telephone}</p>
                                    </div>
                                </div>

                                <div style={styles.userMilieu}>
                                    <span style={{
                                        ...styles.roleBadge,
                                        backgroundColor: getRoleColor(user.role),
                                    }}>
                                        {getRoleIcone(user.role)}
                                        {user.role}
                                    </span>
                                    {user.adresse && (
                                        <p style={styles.userAdresse}>{user.adresse}</p>
                                    )}
                                </div>

                                {showDeleteModal && (
                                    <>
                                        <div
                                            style={styles.deleteOverlay}
                                            onClick={() => {
                                                setShowDeleteModal(false);
                                                setUserASupprimer(null);
                                            }}
                                        ></div>

                                        <div style={styles.deleteModal}>
                                            <div style={styles.deleteIcone}>
                                                <FiTrash2 size={30} color="#f44336" />
                                            </div>

                                            <p style={styles.deleteTexte}>
                                                Voulez-vous vraiment supprimer cet utilisateur ?
                                            </p>

                                            <p style={styles.deleteSous}>
                                                Cette action est irreversible.
                                            </p>

                                            <div style={styles.deleteActions}>
                                                <button
                                                    style={styles.deleteAnnuler}
                                                    onClick={() => {
                                                        setShowDeleteModal(false);
                                                        setUserASupprimer(null);
                                                    }}
                                                >
                                                    Annuler
                                                </button>

                                                <button
                                                    style={styles.deleteConfirmer}
                                                    onClick={confirmerSuppression}
                                                >
                                                    Oui, supprimer
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}

                                <div style={styles.userActions}>
                                    <button
                                        style={styles.boutonVoir}
                                        onClick={() => navigate(`/admin/utilisateurs/${user.id}`)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = '#4CAF50';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = '#4CAF50';
                                        }}
                                    >
                                        <FiEye size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                        Voir
                                    </button>

                                    <button
                                        style={styles.boutonSupprimer}
                                        onClick={() => handleSupprimer(user.id)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = 'rgba(244,67,54,0.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = 'transparent';
                                        }}
                                    >
                                        <FiTrash2 size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                        Supprimer
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            <Pagination
                totalItems={utilisateursFiltres.length}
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
    headerGauche: {},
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

    stats: {
        display: 'flex',
        gap: '14px',
        marginBottom: '20px',
        flexWrap: 'wrap',
    },
    statCarte: {
        backgroundColor: '#fff',
        padding: '18px 16px',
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
    statIcone: {
        marginBottom: '8px',
        display: 'flex',
        justifyContent: 'center',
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
        minWidth: '200px',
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

    listeListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    userCarte: {
        backgroundColor: '#fff',
        padding: '16px 22px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        transition: 'all 0.3s ease',
    },

    userGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        flex: 2,
    },
    userAvatar: {
        width: '46px',
        height: '46px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    userInfo: {},
    userNom: {
        color: '#1B5E20',
        fontSize: '15px',
        fontWeight: '700',
        margin: '0 0 3px',
    },
    userEmail: {
        color: '#666',
        fontSize: '13px',
        margin: '0 0 2px',
    },
    userTel: {
        color: '#999',
        fontSize: '12px',
        margin: 0,
    },

    userMilieu: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
    },
    roleBadge: {
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
        width: 'fit-content',
    },
    userAdresse: {
        color: '#999',
        fontSize: '12px',
        margin: 0,
    },

    // ── ACTIONS ──
    userActions: {
        display: 'flex',
        gap: '8px',
        flexShrink: 0,
    },
    boutonVoir: {
        backgroundColor: '#4CAF50',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonSupprimer: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '8px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    deleteOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        zIndex: 2000,
    },

    deleteModal: {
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

    deleteIcone: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#FFF5F5',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '0 auto 18px',
        border: '2px solid #FFCDD2',
    },

    deleteTexte: {
        fontSize: '16px',
        color: '#333',
        fontWeight: '600',
        margin: '0 0 8px',
    },

    deleteSous: {
        fontSize: '13px',
        color: '#999',
        margin: '0 0 22px',
    },

    deleteActions: {
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
    },

    deleteAnnuler: {
        backgroundColor: '#fff',
        color: '#666',
        border: '2px solid #e0e0e0',
        padding: '10px 22px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
    },

    deleteConfirmer: {
        backgroundColor: '#f44336',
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
    select:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default Utilisateurs;