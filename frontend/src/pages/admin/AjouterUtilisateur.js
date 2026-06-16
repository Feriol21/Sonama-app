import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
    FiArrowLeft,
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiShield,
    FiClipboard,
    FiTruck,
    FiLock,
    FiEye,
    FiEyeOff,
    FiSave,
    FiXCircle,
    FiAlertCircle,
    FiCheckCircle,
    FiUserPlus,
} from 'react-icons/fi';

const AjouterUtilisateur = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        password: '',
        password_confirmation: '',
        role: '',
        adresse: '',
        zone_intervention: '',
        numero_permis: '',
    });

    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');

        if (formData.password !== formData.password_confirmation) {
            setErreur('Les mots de passe ne correspondent pas');
            return;
        }
        if (formData.password.length < 8) {
            setErreur('Le mot de passe doit contenir au moins 8 caracteres');
            return;
        }
        if (!formData.role) {
            setErreur('Veuillez choisir un role');
            return;
        }
        if (formData.role === 'controleur' && !formData.zone_intervention) {
            setErreur("La zone d'intervention est obligatoire pour un controleur");
            return;
        }
        if (formData.role === 'tractoriste' && !formData.numero_permis) {
            setErreur('Le numero de permis est obligatoire pour un tractoriste');
            return;
        }

        setLoading(true);

        try {
            const { password_confirmation, ...dataToSend } = formData;
            Object.keys(dataToSend).forEach(key => {
                if (dataToSend[key] === '') delete dataToSend[key];
            });

            await API.post('/admin/utilisateurs', dataToSend);
            navigate('/admin/utilisateurs');

        } catch (error) {
            setErreur(error.response?.data?.message || 'Erreur lors de la creation');
        }

        setLoading(false);
    };

    const getRoleInfo = (role) => {
        switch (role) {
            case 'admin':
                return { color: '#f44336', icone: <FiShield size={16} />, label: 'Administrateur' };
            case 'controleur':
                return { color: '#FF9800', icone: <FiClipboard size={16} />, label: 'Controleur' };
            case 'tractoriste':
                return { color: '#4CAF50', icone: <FiTruck size={16} />, label: 'Tractoriste' };
            default:
                return null;
        }
    };

    const roleInfo = getRoleInfo(formData.role);

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div style={styles.headerIcone}>
                        <FiUserPlus size={26} color="#2E7D32" />
                    </div>
                    <div>
                        <h1 style={styles.titre}>Ajouter un utilisateur</h1>
                        <p style={styles.sousTitre}>
                            Creez un nouveau compte pour un membre de l'equipe
                        </p>
                    </div>
                </div>

                {erreur && (
                    <div style={styles.erreur}>
                        <FiAlertCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        {erreur}
                    </div>
                )}

                <div style={styles.carte}>
                    <form onSubmit={handleSubmit}>


                        <div style={styles.sectionHeader}>
                            <div style={styles.sectionIcone}>
                                <FiUser size={16} color="#2E7D32" />
                            </div>
                            <h2 style={styles.sectionTitre}>Informations personnelles</h2>
                        </div>

                        <div style={styles.row}>
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiUser size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                    Nom
                                </label>
                                <input
                                    type="text"
                                    name="nom"
                                    value={formData.nom}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                    placeholder="Nom"
                                />
                            </div>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiUser size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                    Prenom
                                </label>
                                <input
                                    type="text"
                                    name="prenom"
                                    value={formData.prenom}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                    placeholder="Prenom"
                                />
                            </div>
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiMail size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                style={styles.input}
                                required
                                placeholder="Email"
                            />
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiPhone size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                Telephone
                            </label>
                            <input
                                type="text"
                                name="telephone"
                                value={formData.telephone}
                                onChange={handleChange}
                                style={styles.input}
                                required
                                placeholder="Telephone"
                            />
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiMapPin size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                Adresse
                                <span style={styles.optionnel}> (optionnel)</span>
                            </label>
                            <input
                                type="text"
                                name="adresse"
                                value={formData.adresse}
                                onChange={handleChange}
                                style={styles.input}
                                placeholder="Adresse"
                            />
                        </div>


                        <div style={styles.sectionHeader}>
                            <div style={styles.sectionIcone}>
                                <FiShield size={16} color="#2E7D32" />
                            </div>
                            <h2 style={styles.sectionTitre}>Role</h2>
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                Choisir le role de l'utilisateur
                            </label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                style={styles.input}
                                required
                            >
                                <option value="">Choisir un role</option>
                                <option value="admin">Admin</option>
                                <option value="controleur">Controleur</option>
                                <option value="tractoriste">Tractoriste</option>
                            </select>
                        </div>

                        {roleInfo && (
                            <div style={{
                                ...styles.roleBadgeSection,
                                backgroundColor: roleInfo.color + '15',
                                border: `1px solid ${roleInfo.color}30`,
                            }}>
                                <span style={{ color: roleInfo.color, display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', fontSize: '14px' }}>
                                    {roleInfo.icone}
                                    Role selectionne : {roleInfo.label}
                                </span>
                            </div>
                        )}

                        {formData.role === 'controleur' && (
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiMapPin size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                    Zone d'intervention
                                </label>
                                <input
                                    type="text"
                                    name="zone_intervention"
                                    value={formData.zone_intervention}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                    placeholder="Ex : Abomey-Calavi"
                                />
                            </div>
                        )}

                        {formData.role === 'tractoriste' && (
                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiClipboard size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                    Numero de permis
                                </label>
                                <input
                                    type="text"
                                    name="numero_permis"
                                    value={formData.numero_permis}
                                    onChange={handleChange}
                                    style={styles.input}
                                    required
                                    placeholder="Ex : PERM-2024-001"
                                />
                            </div>
                        )}

                        <div style={styles.sectionHeader}>
                            <div style={styles.sectionIcone}>
                                <FiLock size={16} color="#2E7D32" />
                            </div>
                            <h2 style={styles.sectionTitre}>Mot de passe</h2>
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiLock size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                Mot de passe
                            </label>
                            <div style={styles.passwordContainer}>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    style={styles.passwordInput}
                                    required
                                    placeholder="Minimum 8 caracteres"
                                />
                                <span style={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </span>
                            </div>
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiLock size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                Confirmer le mot de passe
                            </label>
                            <div style={styles.passwordContainer}>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="password_confirmation"
                                    value={formData.password_confirmation}
                                    onChange={handleChange}
                                    style={styles.passwordInput}
                                    required
                                    placeholder="Confirmez le mot de passe"
                                />
                                <span style={styles.eyeIcon} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </span>
                            </div>
                        </div>

                        {formData.password && formData.password_confirmation && (
                            <div style={{
                                ...styles.matchIndicateur,
                                backgroundColor: formData.password === formData.password_confirmation
                                    ? '#F1F8E9' : '#FFF5F5',
                                border: `1px solid ${formData.password === formData.password_confirmation
                                    ? '#C5E1A5' : '#FFCDD2'}`,
                            }}>
                                {formData.password === formData.password_confirmation ? (
                                    <>
                                        <FiCheckCircle size={16} color="#4CAF50" />
                                        <span style={{ color: '#2E7D32', fontSize: '13px' }}>
                                            Les mots de passe correspondent
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <FiXCircle size={16} color="#f44336" />
                                        <span style={{ color: '#c62828', fontSize: '13px' }}>
                                            Les mots de passe ne correspondent pas
                                        </span>
                                    </>
                                )}
                            </div>
                        )}

                        <div style={styles.boutons}>
                            <button
                                type="button"
                                style={styles.boutonAnnuler}
                                onClick={() => navigate('/admin/utilisateurs')}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f5f5f5'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                                <FiXCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Annuler
                            </button>

                            <button
                                type="submit"
                                style={styles.boutonSoumettre}
                                disabled={loading}
                                onMouseEnter={(e) => { if (!loading) e.currentTarget.style.backgroundColor = '#1B5E20'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#2E7D32'; }}
                            >
                                <FiSave size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {loading ? 'Creation...' : "Creer l'utilisateur"}
                            </button>
                        </div>

                    </form>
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
        backgroundColor: '#fff',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },

    sectionHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '16px',
        marginTop: '20px',
        paddingBottom: '10px',
        borderBottom: '2px solid #E8F5E9',
    },
    sectionIcone: {
        width: '30px',
        height: '30px',
        borderRadius: '8px',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '15px',
        margin: 0,
        fontWeight: '600',
    },

    optionnel: {
        color: '#999',
        fontWeight: '400',
        fontSize: '12px',
    },
    row: {
        display: 'flex',
        gap: '15px',
    },
    champ: {
        marginBottom: '15px',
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
        fontFamily: 'inherit',
        transition: 'border-color 0.3s ease',
    },

    roleBadgeSection: {
        padding: '12px 16px',
        borderRadius: '10px',
        marginBottom: '16px',
    },

    passwordContainer: {
        position: 'relative',
    },
    passwordInput: {
        width: '100%',
        padding: '12px 45px 12px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        outline: 'none',
        fontFamily: 'inherit',
        transition: 'border-color 0.3s ease',
    },
    eyeIcon: {
        position: 'absolute',
        right: '14px',
        top: '50%',
        transform: 'translateY(-50%)',
        cursor: 'pointer',
        color: '#999',
        display: 'flex',
        alignItems: 'center',
    },
    matchIndicateur: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 14px',
        borderRadius: '8px',
        marginBottom: '16px',
    },

    boutons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginTop: '20px',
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
        padding: '12px 22px',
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
    input:focus, select:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default AjouterUtilisateur;