import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import API from '../../api/axios';
import backgroundImage from '../../assets/tract.jpg';
import {
    FiLock,
    FiEye,
    FiEyeOff,
    FiCheckCircle,
    FiXCircle,
    FiAlertCircle,
    FiArrowLeft,
    FiShield,
} from 'react-icons/fi';

const ReinitialiserMotDePasse = () => {

    const { token } = useParams();
    // On récupère le token depuis l'URL
    // /reinitialiser-mot-de-passe/abc123

    const [searchParams] = useSearchParams();
    const email = searchParams.get('email');
    // On récupère l'email depuis l'URL
    // ?email=jean@gmail.com

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        password: '',
        password_confirmation: '',
    });

    const [loading, setLoading] = useState(false);
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    // Vérifier que le token et l'email existent
    useEffect(() => {
        if (!token || !email) {
            navigate('/mot-de-passe-oublie');
        }
    }, [token, email, navigate]);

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

        setLoading(true);

        try {
            await API.post('/reinitialiser-mot-de-passe', {
                email: email,
                token: token,
                password: formData.password,
                password_confirmation: formData.password_confirmation,
            });

            setSucces(true);
            // On affiche le message de succès

            // Rediriger vers login après 3 secondes
            setTimeout(() => {
                navigate('/login');
            }, 3000);

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors de la reinitialisation');
            } else {
                setErreur('Erreur lors de la reinitialisation');
            }
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>

            <div style={styles.background}></div>
            <div style={styles.overlay}></div>

            <div style={styles.card}>

                <h1 style={styles.titre}>SoNaMA</h1>
                <div style={styles.drapeau}>
                    <div style={styles.drapeauVert}></div>
                    <div style={styles.drapeauJaune}></div>
                    <div style={styles.drapeauRouge}></div>
                </div>
                <p style={styles.slogan}>REVELER LE POTENTIEL DE LA TERRE</p>

                {!succes ? (


                    <div>
                        <div style={styles.iconeTitre}>
                            <FiShield size={30} color="#2E7D32" />
                        </div>
                        <h2 style={styles.sousTitre}>Nouveau mot de passe</h2>
                        <p style={styles.description}>
                            Choisissez un nouveau mot de passe
                            pour votre compte SoNaMA.
                        </p>

                        {email && (
                            <p style={styles.emailInfo}>
                                Compte : <strong>{email}</strong>
                            </p>
                        )}

                        {erreur && (
                            <div style={styles.erreur}>
                                <FiAlertCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {erreur}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiLock size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Nouveau mot de passe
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
                                </div>
                            </div>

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
                                        placeholder="Confirmez le mot de passe"
                                    />
                                    <span
                                        style={styles.eyeIcon}
                                        onClick={() => setShowConfirm(!showConfirm)}
                                    >
                                        {showConfirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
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

                            <button
                                type="submit"
                                style={styles.boutonReinitialiser}
                                disabled={loading}
                                onMouseEnter={(e) => {
                                    if (!loading) e.currentTarget.style.backgroundColor = '#1B5E20';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2E7D32';
                                }}
                            >
                                <FiShield size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {loading ? 'Reinitialisation...' : 'Reinitialiser le mot de passe'}
                            </button>

                        </form>

                        <button
                            style={styles.boutonRetour}
                            onClick={() => navigate('/login')}
                        >
                            <FiArrowLeft size={15} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Retour à la connexion
                        </button>

                    </div>

                ) : (

                    <div style={styles.succesContainer}>
                        <div style={styles.succesIcone}>
                            <FiCheckCircle size={55} color="#2E7D32" />
                        </div>
                        <h2 style={styles.succesTitle}>
                            Mot de passe modifié !
                        </h2>
                        <p style={styles.succesTexte}>
                            Votre mot de passe a ete reinitialise avec succes.
                        </p>
                        <div style={styles.succesInfo}>
                            <p style={{ margin: 0, fontSize: '13px', color: '#999' }}>
                                Vous allez etre redirige vers la page de
                                connexion dans 3 secondes...
                            </p>
                        </div>
                        <button
                            style={styles.boutonConnexion}
                            onClick={() => navigate('/login')}
                        >
                            Se connecter maintenant
                        </button>
                    </div>

                )}

            </div>
        </div>
    );
};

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
    iconeTitre: {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '10px',
    },
    sousTitre: {
        textAlign: 'center',
        color: '#333',
        marginBottom: '8px',
        fontSize: '20px',
        fontWeight: 'bold',
    },
    description: {
        textAlign: 'center',
        color: '#888',
        fontSize: '13px',
        marginBottom: '15px',
        lineHeight: '1.5',
    },
    emailInfo: {
        textAlign: 'center',
        color: '#666',
        fontSize: '13px',
        backgroundColor: '#f5f5f5',
        padding: '8px',
        borderRadius: '8px',
        marginBottom: '15px',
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
        marginBottom: '15px',
    },
    label: {
        display: 'block',
        marginBottom: '6px',
        fontWeight: '600',
        fontSize: '14px',
        color: '#333',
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
        marginBottom: '15px',
        fontSize: '13px',
    },
    boutonReinitialiser: {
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
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '15px',
    },
    boutonRetour: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        margin: '0 auto',
        padding: 0,
    },
    succesContainer: {
        textAlign: 'center',
    },
    succesIcone: {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '15px',
    },
    succesTitle: {
        color: '#2E7D32',
        fontSize: '22px',
        fontWeight: '700',
        margin: '0 0 10px',
    },
    succesTexte: {
        color: '#666',
        fontSize: '14px',
        margin: '0 0 15px',
    },
    succesInfo: {
        backgroundColor: '#f9f9f9',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    boutonConnexion: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 25px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
    },
};

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    input:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default ReinitialiserMotDePasse;