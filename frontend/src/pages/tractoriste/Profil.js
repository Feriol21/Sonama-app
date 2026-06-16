import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import backgroundImage from '../../assets/fond.jpg';
import {
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiEdit2,
    FiLock,
    FiSave,
    FiXCircle,
    FiCheckCircle,
    FiAlertCircle,
    FiEye,
    FiEyeOff,
    FiShield,
    FiTruck,
    FiFileText,
} from 'react-icons/fi';

const Profil = () => {

    const { user, updateUser } = useAuth();
    const [vue, setVue] = useState('lecture');

    const [formData, setFormData] = useState({
        nom: user?.nom || '',
        prenom: user?.prenom || '',
        email: user?.email || '',
        telephone: user?.telephone || '',
        adresse: user?.adresse || '',
        numero_permis: user?.numero_permis || '',
    });

    const [passwordData, setPasswordData] = useState({
        ancien_password: '',
        nouveau_password: '',
        confirmation_password: '',
    });

    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [loading, setLoading] = useState(false);
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleSubmitProfil = async (e) => {
        e.preventDefault();
        setErreur('');
        setSucces('');
        setLoading(true);

        try {
            const response = await API.put('/profil', formData);
            await updateUser();

            setFormData({
                nom: response.data.user.nom || '',
                prenom: response.data.user.prenom || '',
                email: response.data.user.email || '',
                telephone: response.data.user.telephone || '',
                adresse: response.data.user.adresse || '',
                numero_permis: response.data.user.numero_permis || '',
            });

            setSucces('Profil mis a jour avec succes');
            setVue('lecture');
        } catch (error) {
            setErreur(error.response?.data?.message || 'Erreur lors de la mise a jour');
        }

        setLoading(false);
    };

    const handleSubmitPassword = async (e) => {
        e.preventDefault();
        setErreur('');
        setSucces('');

        if (passwordData.nouveau_password !== passwordData.confirmation_password) {
            setErreur('Les mots de passe ne correspondent pas');
            return;
        }

        if (passwordData.nouveau_password.length < 8) {
            setErreur('Le mot de passe doit contenir au moins 8 caracteres');
            return;
        }

        setLoading(true);

        try {
            await API.put('/profil', {
                ancien_password: passwordData.ancien_password,
                password: passwordData.nouveau_password,
            });

            setSucces('Mot de passe modifie avec succes');
            setVue('lecture');
            setPasswordData({
                ancien_password: '',
                nouveau_password: '',
                confirmation_password: '',
            });

        } catch (error) {
            setErreur(error.response?.data?.message || 'Erreur lors de la modification');
        }

        setLoading(false);
    };

    // ─────────────────────────────────────
    // COMPOSANT MOT DE PASSE
    // ─────────────────────────────────────

    const PasswordInput = ({ name, value, onChange, placeholder, show, onToggle }) => (
        <div style={styles.passwordContainer}>
            <input
                type={show ? 'text' : 'password'}
                name={name}
                value={value}
                onChange={onChange}
                style={styles.passwordInput}
                required
                placeholder={placeholder}
            />
            <span style={styles.eyeIcon} onClick={onToggle}>
                {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
        </div>
    );

    // ─────────────────────────────────────
    // COMPOSANT INFO
    // ─────────────────────────────────────

    const InfoItem = ({ icone, label, valeur }) => (
        <div style={styles.infoItem}>
            <div style={styles.infoIcone}>{icone}</div>
            <div>
                <span style={styles.infoLabel}>{label}</span>
                <span style={styles.infoValeur}>{valeur || '-'}</span>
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

                    {/* ══════════════════════ */}
                    {/* MESSAGES               */}
                    {/* ══════════════════════ */}

                    {erreur && (
                        <div style={styles.erreur}>
                            <FiAlertCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            {erreur}
                        </div>
                    )}

                    {succes && (
                        <div style={styles.succes}>
                            <FiCheckCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            {succes}
                        </div>
                    )}

                    {/* ══════════════════════════════ */}
                    {/* VUE 1 : LECTURE                */}
                    {/* ══════════════════════════════ */}

                    {vue === 'lecture' && (
                        <div>
                            {/* En-tête */}
                            <div style={styles.headerSection}>
                                <div style={styles.avatar}>
                                    <FiTruck size={30} color="#2E7D32" />
                                </div>
                                <div>
                                    <h1 style={styles.titre}>
                                        {user?.prenom} {user?.nom}
                                    </h1>
                                    <p style={styles.sousTitre}>{user?.email}</p>
                                    <span style={styles.roleBadge}>
                                        <FiTruck size={12} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                        Tractoriste
                                    </span>
                                </div>
                            </div>

                            {/* Informations */}
                            <div style={styles.carte}>
                                <h2 style={styles.carteTitre}>
                                    <FiUser size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                    Informations personnelles
                                </h2>

                                <div style={styles.infoGrille}>
                                    <InfoItem
                                        icone={<FiUser size={15} color="#2E7D32" />}
                                        label="Nom"
                                        valeur={user?.nom}
                                    />
                                    <InfoItem
                                        icone={<FiUser size={15} color="#2E7D32" />}
                                        label="Prenom"
                                        valeur={user?.prenom}
                                    />
                                    <InfoItem
                                        icone={<FiMail size={15} color="#2E7D32" />}
                                        label="Email"
                                        valeur={user?.email}
                                    />
                                    <InfoItem
                                        icone={<FiPhone size={15} color="#2E7D32" />}
                                        label="Telephone"
                                        valeur={user?.telephone}
                                    />
                                    <InfoItem
                                        icone={<FiMapPin size={15} color="#2E7D32" />}
                                        label="Adresse"
                                        valeur={user?.adresse}
                                    />
                                    <InfoItem
                                        icone={<FiFileText size={15} color="#2E7D32" />}
                                        label="Numero de permis"
                                        valeur={user?.numero_permis}
                                    />
                                </div>
                            </div>

                            {/* Boutons */}
                            <div style={styles.boutonsLecture}>
                                <button
                                    style={styles.boutonModifier}
                                    onClick={() => {
                                        setVue('profil');
                                        setErreur('');
                                        setSucces('');
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = '#1B5E20';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = '#2E7D32';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <FiEdit2 size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                    Modifier mon profil
                                </button>

                                <button
                                    style={styles.boutonPassword}
                                    onClick={() => {
                                        setVue('password');
                                        setErreur('');
                                        setSucces('');
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = '#f5f5f5';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }}
                                >
                                    <FiLock size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                    Modifier le mot de passe
                                </button>
                            </div>

                        </div>
                    )}

                    {/* ══════════════════════════════ */}
                    {/* VUE 2 : MODIFIER PROFIL        */}
                    {/* ══════════════════════════════ */}

                    {vue === 'profil' && (
                        <div>
                            <div style={styles.headerSection}>
                                <div style={styles.avatar}>
                                    <FiEdit2 size={26} color="#2E7D32" />
                                </div>
                                <div>
                                    <h1 style={styles.titre}>Modifier mon profil</h1>
                                    <p style={styles.sousTitre}>
                                        Mettez a jour vos informations personnelles
                                    </p>
                                </div>
                            </div>

                            <div style={styles.carte}>
                                <form onSubmit={handleSubmitProfil}>

                                    <div style={styles.row}>
                                        <div style={styles.champ}>
                                            <label style={styles.label}>
                                                <FiUser size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                                Nom
                                            </label>
                                            <input
                                                type="text"
                                                name="nom"
                                                value={formData.nom}
                                                onChange={handleChange}
                                                style={styles.input}
                                            />
                                        </div>

                                        <div style={styles.champ}>
                                            <label style={styles.label}>
                                                <FiUser size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                                Prenom
                                            </label>
                                            <input
                                                type="text"
                                                name="prenom"
                                                value={formData.prenom}
                                                onChange={handleChange}
                                                style={styles.input}
                                            />
                                        </div>
                                    </div>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiMail size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiPhone size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Telephone
                                        </label>
                                        <input
                                            type="text"
                                            name="telephone"
                                            value={formData.telephone}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiMapPin size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Adresse
                                        </label>
                                        <input
                                            type="text"
                                            name="adresse"
                                            value={formData.adresse}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiFileText size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Numero de permis
                                        </label>
                                        <input
                                            type="text"
                                            name="numero_permis"
                                            value={formData.numero_permis}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>

                                    <div style={styles.boutons}>
                                        <button
                                            type="button"
                                            style={styles.boutonAnnuler}
                                            onClick={() => {
                                                setVue('lecture');
                                                setErreur('');
                                            }}
                                        >
                                            <FiXCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Annuler
                                        </button>

                                        <button
                                            type="submit"
                                            style={styles.boutonSauvegarder}
                                            disabled={loading}
                                            onMouseEnter={(e) => {
                                                if (!loading) e.currentTarget.style.backgroundColor = '#1B5E20';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#2E7D32';
                                            }}
                                        >
                                            <FiSave size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            {loading ? 'Sauvegarde...' : 'Sauvegarder'}
                                        </button>
                                    </div>

                                </form>
                            </div>
                        </div>
                    )}

                    {/* ══════════════════════════════ */}
                    {/* VUE 3 : MODIFIER MOT DE PASSE  */}
                    {/* ══════════════════════════════ */}

                    {vue === 'password' && (
                        <div>
                            <div style={styles.headerSection}>
                                <div style={styles.avatar}>
                                    <FiShield size={26} color="#2E7D32" />
                                </div>
                                <div>
                                    <h1 style={styles.titre}>Modifier le mot de passe</h1>
                                    <p style={styles.sousTitre}>
                                        Choisissez un mot de passe fort de 8 caracteres minimum
                                    </p>
                                </div>
                            </div>

                            <div style={styles.carte}>
                                <form onSubmit={handleSubmitPassword}>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiLock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Ancien mot de passe
                                        </label>
                                        <PasswordInput
                                            name="ancien_password"
                                            value={passwordData.ancien_password}
                                            onChange={handlePasswordChange}
                                            placeholder="Entrez votre ancien mot de passe"
                                            show={showOldPassword}
                                            onToggle={() => setShowOldPassword(!showOldPassword)}
                                        />
                                    </div>

                                    <div style={styles.separateur}></div>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiLock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Nouveau mot de passe
                                        </label>
                                        <PasswordInput
                                            name="nouveau_password"
                                            value={passwordData.nouveau_password}
                                            onChange={handlePasswordChange}
                                            placeholder="Entrez votre nouveau mot de passe"
                                            show={showNewPassword}
                                            onToggle={() => setShowNewPassword(!showNewPassword)}
                                        />
                                    </div>

                                    <div style={styles.champ}>
                                        <label style={styles.label}>
                                            <FiLock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Confirmer le nouveau mot de passe
                                        </label>
                                        <PasswordInput
                                            name="confirmation_password"
                                            value={passwordData.confirmation_password}
                                            onChange={handlePasswordChange}
                                            placeholder="Confirmez votre nouveau mot de passe"
                                            show={showConfirmPassword}
                                            onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                                        />
                                    </div>

                                    {/* Indicateur correspondance */}
                                    {passwordData.nouveau_password && passwordData.confirmation_password && (
                                        <div style={{
                                            ...styles.matchIndicateur,
                                            backgroundColor: passwordData.nouveau_password === passwordData.confirmation_password
                                                ? '#F1F8E9' : '#FFF5F5',
                                            border: `1px solid ${passwordData.nouveau_password === passwordData.confirmation_password
                                                ? '#C5E1A5' : '#FFCDD2'}`,
                                        }}>
                                            {passwordData.nouveau_password === passwordData.confirmation_password ? (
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
                                            onClick={() => {
                                                setVue('lecture');
                                                setErreur('');
                                                setPasswordData({
                                                    ancien_password: '',
                                                    nouveau_password: '',
                                                    confirmation_password: '',
                                                });
                                            }}
                                        >
                                            <FiXCircle size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            Annuler
                                        </button>

                                        <button
                                            type="submit"
                                            style={styles.boutonSauvegarder}
                                            disabled={loading}
                                            onMouseEnter={(e) => {
                                                if (!loading) e.currentTarget.style.backgroundColor = '#1B5E20';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#2E7D32';
                                            }}
                                        >
                                            <FiShield size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                            {loading ? 'Modification...' : 'Modifier le mot de passe'}
                                        </button>
                                    </div>

                                </form>
                            </div>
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
    succes: {
        backgroundColor: '#F1F8E9',
        color: '#2E7D32',
        padding: '14px 18px',
        borderRadius: '10px',
        marginBottom: '15px',
        fontSize: '14px',
        border: '1px solid #C5E1A5',
        display: 'flex',
        alignItems: 'center',
    },


    headerSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        marginBottom: '20px',
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    },
    avatar: {
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
        border: '3px solid #2E7D32',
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
        margin: '0 0 6px',
    },
    roleBadge: {
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        padding: '4px 14px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '700',
        display: 'inline-flex',
        alignItems: 'center',
    },

    carte: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
        marginBottom: '16px',
    },
    carteTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 20px',
        fontWeight: '600',
    },

    infoGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '18px',
        marginBottom: '22px',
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

    boutonsLecture: {
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
    },
    boutonModifier: {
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
    boutonPassword: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: '2px solid #2E7D32',
        padding: '12px 22px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },

    row: {
        display: 'flex',
        gap: '15px',
    },
    champ: {
        marginBottom: '16px',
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
    separateur: {
        borderBottom: '1px solid #f0f0f0',
        margin: '5px 0 20px',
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
    boutonSauvegarder: {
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

// ──────────────────────────
// ANIMATION
// ──────────────────────────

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

export default Profil;