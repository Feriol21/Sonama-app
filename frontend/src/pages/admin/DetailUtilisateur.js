import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
    FiArrowLeft,
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiCalendar,
    FiShield,
    FiClipboard,
    FiTruck,
    FiFileText,
    FiHash,
    FiTrash2,
    FiAlertTriangle,
} from 'react-icons/fi';

const DetailUtilisateur = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [utilisateur, setUtilisateur] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(() => {
        const fetchUtilisateur = async () => {
            try {
                const response = await API.get(`/admin/utilisateurs/${id}`);
                setUtilisateur(response.data.utilisateur);
            } catch (error) {
                setErreur('Erreur lors du chargement');
            }
            setLoading(false);
        };

        fetchUtilisateur();
    }, [id]);

    const getRoleColor = (role) => {
        switch (role) {
            case 'admin': return '#f44336';
            case 'client': return '#2196F3';
            case 'controleur': return '#FF9800';
            case 'tractoriste': return '#4CAF50';
            default: return '#333';
        }
    };

    const getRoleIcone = (role) => {
        switch (role) {
            case 'admin': return <FiShield size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            case 'client': return <FiUser size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            case 'controleur': return <FiClipboard size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            case 'tractoriste': return <FiTruck size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />;
            default: return null;
        }
    };

    const handleSupprimer = async () => {
        const confirmer = window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?');
        if (!confirmer) return;

        try {
            await API.delete(`/admin/utilisateurs/${id}`);
            navigate('/admin/utilisateurs');
        } catch (error) {
            alert(error.response?.data?.message || 'Erreur lors de la suppression');
        }
    };

    const InfoItem = ({ icone, label, valeur }) => (
        <div style={styles.infoItem}>
            <div style={styles.infoIcone}>{icone}</div>
            <div>
                <span style={styles.infoLabel}>{label}</span>
                <span style={styles.infoValeur}>{valeur || '-'}</span>
            </div>
        </div>
    );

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

    if (erreur) return (
        <div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.erreurContainer}>
                    <FiAlertTriangle size={40} color="#f44336" />
                    <p style={styles.erreurTexte}>{erreur}</p>
                    <button
                        style={styles.boutonRetourErreur}
                        onClick={() => navigate('/admin/utilisateurs')}
                    >
                        Retour aux utilisateurs
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div style={{
                        ...styles.avatar,
                        backgroundColor: getRoleColor(utilisateur.role) + '20',
                        border: `3px solid ${getRoleColor(utilisateur.role)}`,
                    }}>
                        <span style={{
                            color: getRoleColor(utilisateur.role),
                            fontSize: '24px',
                            fontWeight: '800',
                        }}>
                            {utilisateur.nom?.charAt(0)?.toUpperCase()}
                        </span>
                    </div>

                    <div style={styles.headerInfo}>
                        <h1 style={styles.titre}>
                            {utilisateur.nom} {utilisateur.prenom}
                        </h1>
                        <p style={styles.sousTitre}>{utilisateur.email}</p>
                        <span style={{
                            ...styles.roleBadge,
                            backgroundColor: getRoleColor(utilisateur.role),
                        }}>
                            {getRoleIcone(utilisateur.role)}
                            {utilisateur.role}
                        </span>
                    </div>
                </div>

                <div style={styles.carte}>

                    <h2 style={styles.sectionTitre}>
                        <FiUser size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Informations personnelles
                    </h2>

                    <div style={styles.infoGrille}>
                        <InfoItem
                            icone={<FiUser size={15} color="#2E7D32" />}
                            label="Nom"
                            valeur={utilisateur.nom}
                        />
                        <InfoItem
                            icone={<FiUser size={15} color="#2E7D32" />}
                            label="Prenom"
                            valeur={utilisateur.prenom}
                        />
                        <InfoItem
                            icone={<FiMail size={15} color="#2E7D32" />}
                            label="Email"
                            valeur={utilisateur.email}
                        />
                        <InfoItem
                            icone={<FiPhone size={15} color="#2E7D32" />}
                            label="Telephone"
                            valeur={utilisateur.telephone}
                        />
                        <InfoItem
                            icone={<FiMapPin size={15} color="#2E7D32" />}
                            label="Adresse"
                            valeur={utilisateur.adresse}
                        />
                        <InfoItem
                            icone={<FiCalendar size={15} color="#2E7D32" />}
                            label="Date d'inscription"
                            valeur={new Date(utilisateur.created_at).toLocaleDateString('fr-FR')}
                        />
                    </div>

                    {utilisateur.role === 'client' && (
                        <>
                            <div style={styles.separator}></div>
                            <h2 style={styles.sectionTitre}>
                                <FiUser size={16} style={{ marginRight: '8px', verticalAlign: 'middle', color: '#2196F3' }} />
                                Informations client
                            </h2>
                            <div style={styles.infoGrille}>
                                <InfoItem
                                    icone={<FiFileText size={15} color="#2196F3" />}
                                    label="RCCM"
                                    valeur={utilisateur.rccm}
                                />
                                <InfoItem
                                    icone={<FiHash size={15} color="#2196F3" />}
                                    label="IFU"
                                    valeur={utilisateur.ifu}
                                />
                            </div>
                        </>
                    )}

                    {utilisateur.role === 'controleur' && (
                        <>
                            <div style={styles.separator}></div>
                            <h2 style={styles.sectionTitre}>
                                <FiClipboard size={16} style={{ marginRight: '8px', verticalAlign: 'middle', color: '#FF9800' }} />
                                Informations controleur
                            </h2>
                            <div style={styles.infoGrille}>
                                <InfoItem
                                    icone={<FiMapPin size={15} color="#FF9800" />}
                                    label="Zone d'intervention"
                                    valeur={utilisateur.zone_intervention}
                                />
                            </div>
                        </>
                    )}

                    {utilisateur.role === 'tractoriste' && (
                        <>
                            <div style={styles.separator}></div>
                            <h2 style={styles.sectionTitre}>
                                <FiTruck size={16} style={{ marginRight: '8px', verticalAlign: 'middle', color: '#4CAF50' }} />
                                Informations tractoriste
                            </h2>
                            <div style={styles.infoGrille}>
                                <InfoItem
                                    icone={<FiFileText size={15} color="#4CAF50" />}
                                    label="Numero de permis"
                                    valeur={utilisateur.numero_permis}
                                />
                            </div>
                        </>
                    )}

                    <div style={styles.separator}></div>

                    <div style={styles.dangerSection}>
                        <div>
                            <p style={styles.dangerTitre}>Zone de danger</p>
                            <p style={styles.dangerSous}>
                                La suppression est irreversible et supprimera toutes les donnees liees a cet utilisateur.
            </p>
                        </div>
                        <button
                            style={styles.boutonSupprimer}
                            onClick={handleSupprimer}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#d32f2f';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#f44336';
                            }}
                        >
                            <FiTrash2 size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            Supprimer cet utilisateur
                        </button>
                    </div>

                </div>
            <button
                    style={styles.boutonRetour}
                    onClick={() => navigate('/admin/utilisateurs')}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#1B5E20'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#2E7D32'}
                >
                    <FiArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                    Retour aux utilisateurs
            </button>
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
        gap: '20px',
        marginBottom: '20px',
        backgroundColor: '#fff',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    avatar: {
        width: '68px',
        height: '68px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
    headerInfo: {},
    titre: {
        color: '#1B5E20',
        fontSize: '22px',
        margin: '0 0 4px',
        fontWeight: '700',
    },
    sousTitre: {
        color: '#999',
        fontSize: '13px',
        margin: '0 0 8px',
    },
    roleBadge: {
        color: '#fff',
        padding: '5px 14px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '700',
        display: 'inline-flex',
        alignItems: 'center',
    },

    carte: {
        backgroundColor: '#fff',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        marginBottom: '16px',
        marginTop: 0,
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

    dangerSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFF5F5',
        padding: '18px 20px',
        borderRadius: '10px',
        border: '1px solid #FFCDD2',
        gap: '15px',
        flexWrap: 'wrap',
    },
    dangerTitre: {
        color: '#c62828',
        fontSize: '14px',
        fontWeight: '700',
        margin: '0 0 4px',
    },
    dangerSous: {
        color: '#888',
        fontSize: '12px',
        margin: 0,
    },
    boutonSupprimer: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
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

export default DetailUtilisateur;