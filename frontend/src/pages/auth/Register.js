import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import backgroundImage from '../../assets/tract.jpg';
import {
    FiMail,
    FiLock,
    FiEye,
    FiEyeOff,
    FiCheckCircle,
    FiXCircle,
    FiAlertCircle,
} from 'react-icons/fi';

const Register = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const { inscription } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const getPasswordChecks = (password) => {
        return {
            minLength: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            symbol: /[^A-Za-z0-9]/.test(password),
        };
    };

    const passwordChecks = getPasswordChecks(formData.password);

    const passwordIsValid =
        passwordChecks.minLength &&
        passwordChecks.uppercase &&
        passwordChecks.lowercase &&
        passwordChecks.number &&
        passwordChecks.symbol;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');

        if (formData.password !== formData.password_confirmation) {
            setErreur('Les mots de passe ne correspondent pas');
            return;
        }

        if (!passwordIsValid) {
            setErreur(
                'Le mot de passe doit contenir au moins 8 caracteres, une majuscule, une minuscule, un chiffre et un symbole'
            );
            return;
        }

        setLoading(true);

        try {
            await inscription(formData);
            navigate('/client/dashboard');
        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors de l\'inscription');
            } else {
                setErreur('Erreur lors de l\'inscription');
            }
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>

            <div style={styles.background}></div>

            <div style={styles.card}>

                {/* ── LOGO ── */}
                <h1 style={styles.titre}>SoNaMA</h1>
                <div style={styles.drapeau}>
                    <div style={styles.drapeauVert}></div>
                    <div style={styles.drapeauJaune}></div>
                    <div style={styles.drapeauRouge}></div>
                </div>
                <p style={styles.slogan}>REVELER LE POTENTIEL DE LA TERRE</p>

                <h2 style={styles.sousTitre}>INSCRIPTION</h2>

                {/* ── ERREUR ── */}
                {erreur && (
                    <div style={styles.erreur}>
                        <FiAlertCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        {erreur}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Email */}
                    <div style={styles.champ}>
                        <label style={styles.label}>
                            <FiMail size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={styles.input}
                            required
                            placeholder="Votre adresse email"
                        />
                    </div>

                    {/* Mot de passe */}
                    <div style={styles.champ}>
                        <label style={styles.label}>
                            <FiLock size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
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
                            <span
                                style={styles.eyeIcon}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </span>
                            <div style={styles.passwordRules}>
                                <p style={passwordChecks.minLength ? styles.ruleOk : styles.ruleKo}>
                                    {passwordChecks.minLength ? '✓' : '✗'} Au moins 8 caracteres
                                </p>
                                <p style={passwordChecks.uppercase ? styles.ruleOk : styles.ruleKo}>
                                    {passwordChecks.uppercase ? '✓' : '✗'} Au moins une lettre majuscule
                                </p>
                                <p style={passwordChecks.lowercase ? styles.ruleOk : styles.ruleKo}>
                                    {passwordChecks.lowercase ? '✓' : '✗'} Au moins une lettre minuscule
                                </p>
                                <p style={passwordChecks.number ? styles.ruleOk : styles.ruleKo}>
                                    {passwordChecks.number ? '✓' : '✗'} Au moins un chiffre
                                </p>
                                <p style={passwordChecks.symbol ? styles.ruleOk : styles.ruleKo}>
                                    {passwordChecks.symbol ? '✓' : '✗'} Au moins un symbole
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Confirmer mot de passe */}
                    <div style={styles.champ}>
                        <label style={styles.label}>
                            <FiLock size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Confirmer le mot de passe
                        </label>
                        <div style={styles.passwordContainer}>
                            <input
                                type={showConfirm ? 'text' : 'password'}
                                name="password_confirmation"
                                value={formData.password_confirmation}
                                onChange={handleChange}
                                style={styles.passwordInput}
                                required
                                placeholder="Confirmez votre mot de passe"
                            />
                            <span
                                style={styles.eyeIcon}
                                onClick={() => setShowConfirm(!showConfirm)}
                            >
                                {showConfirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </span>
                        </div>
                    </div>

                    {/* Indicateur correspondance */}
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
                                    <FiCheckCircle size={15} color="#4CAF50" />
                                    <span style={{ color: '#2E7D32', fontSize: '13px' }}>
                                        Les mots de passe correspondent
                                    </span>
                                </>
                            ) : (
                                <>
                                    <FiXCircle size={15} color="#f44336" />
                                    <span style={{ color: '#c62828', fontSize: '13px' }}>
                                        Les mots de passe ne correspondent pas
                                    </span>
                                </>
                            )}
                        </div>
                    )}

                    {/* Bouton */}
                    <button
                        type="submit"
                        style={styles.bouton}
                        disabled={loading}
                        onMouseEnter={(e) => {
                            if (!loading) e.currentTarget.style.backgroundColor = '#1B5E20';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#2E7D32';
                        }}
                    >
                        {loading ? 'Inscription...' : "S'inscrire"}
                    </button>

                </form>

                <p style={styles.lien}>
                    Déjà un compte ?{' '}
                    <a href="/login" style={styles.lienTexte}>
                        Se connecter
                    </a>
                </p>

            </div>
        </div>
    );
};

// ─────────────────────────────────────
// STYLES
// ─────────────────────────────────────

const styles = {
    container: {
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        padding: '20px',
    },
    background: {
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(5px)',
        transform: 'scale(1.08)',
        zIndex: -2,
    },
    overlay: {
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        backgroundColor: 'rgba(255,255,255,0.85)',
        zIndex: -1,
    },
    card: {
        backgroundColor: '#fff',
        padding: '35px',
        borderRadius: '14px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '420px',
        position: 'relative',
        zIndex: 1,
    },
    titre: {
        textAlign: 'center',
        color: '#2E7D32',
        marginBottom: '2px',
        marginTop: '-10px',
        fontSize: '28px',
        fontWeight: '700',
    },
    drapeau: {
        display: 'flex',
        width: '100%',
        height: '8px',
        borderRadius: '4px',
        overflow: 'hidden',
        marginBottom: '5px',
    },
    drapeauVert: { width: '33.33%', backgroundColor: '#008751' },
    drapeauJaune: { width: '33.33%', backgroundColor: '#FCD116' },
    drapeauRouge: { width: '33.33%', backgroundColor: '#E8112D' },
    slogan: {
        textAlign: 'center',
        color: '#1f1f1f',
        fontSize: '10px',
        letterSpacing: '2px',
        marginTop: '1px',
        marginBottom: '20px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    sousTitre: {
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px',
        fontSize: '20px',
        fontWeight: 'bold',
    },
    erreur: {
        backgroundColor: '#FFF5F5',
        color: '#c62828',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '15px',
        fontSize: '13px',
        border: '1px solid #FFCDD2',
        display: 'flex',
        alignItems: 'center',
    },
    champ: {
        marginBottom: '16px',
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
    matchIndicateur: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 14px',
        borderRadius: '8px',
        marginBottom: '16px',
    },
    bouton: {
        width: '100%',
        padding: '13px',
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        marginBottom: '15px',
    },
    lien: {
        textAlign: 'center',
        fontSize: '14px',
        color: '#666',
        margin: 0,
    },
    lienTexte: {
        color: '#2E7D32',
        textDecoration: 'none',
        fontWeight: 'bold',
    },
    passwordRules: {
        marginTop: '8px',
        marginBottom: '15px',
        backgroundColor: '#f9f9f9',
        padding: '10px 12px',
        borderRadius: '8px',
        border: '1px solid #eee',
    },
    ruleOk: {
        color: '#2E7D32',
        fontSize: '12px',
        margin: '4px 0',
        fontWeight: '500',
    },
    ruleKo: {
        color: '#c62828',
        fontSize: '12px',
        margin: '4px 0',
        fontWeight: '500',
    },
};

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    input:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default Register;