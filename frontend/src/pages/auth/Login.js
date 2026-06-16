import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import backgroundImage from '../../assets/tract.jpg';
import {
     FiEye,
     FiEyeOff,
     FiMail,
     FiLock, 
} from 'react-icons/fi';

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);
    const { connexion } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setLoading(true);

        try {
            const data = await connexion({
                email,
                password
            });

            switch (data.user.role) {
                case 'admin':
                    navigate('/admin/dashboard');
                    break;
                case 'client':
                    navigate('/client/dashboard');
                    break;
                case 'controleur':
                    navigate('/controleur/visites');
                    break;
                case 'tractoriste':
                    navigate('/tractoriste/prestations');
                    break;
                default:
                    navigate('/login');
            }

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message);
            } else {
                setErreur('Erreur de connexion');
            }
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <h1 style={styles.titre}>SoNaMA</h1>

                <div style={styles.drapeau}>
                    <div style={styles.drapeauVert}></div>

                    <div style={styles.drapeauJaune}></div>

                    <div style={styles.drapeauRouge}></div>
                </div>

                <p style={styles.slogan}>REVELER LE POTENTIEL DE LA TERRE</p>
                  
                
                <h2 style={styles.sousTitre}>CONNEXION</h2>

                {erreur && (
                    <div style={styles.erreur}>
                        {erreur}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div style={styles.champ}>
                        <label style={styles.label}>
                            <FiMail size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                            required
                            placeholder="Votre email"
                        />
                    </div>

                    <div style={styles.champ}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label style={styles.label}>
                                <FiLock size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Mot de passe 
                            </label>
                            <p style={{ ...styles.lien, margin: 0 }}>
                                <a href="/mot-de-passe-oublie" style={styles.lienMotDePasse}>
                                    Mot de passe oublié ?
                                </a>
                            </p>
                        </div>
                            
                        <div style={styles.passwordContainer}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={styles.passwordInput}
                                required
                                placeholder="Votre mot de passe"
                            />
                            <span
                                style={styles.eyeIcon}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        style={styles.bouton}
                        disabled={loading}
                    >
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>

                </form>

                <p style={styles.lien}>
                    Pas encore de compte ?{' '}
                    <a href="/register" style={styles.lienTexte}>
                        S'inscrire
                    </a>
                </p>

            </div>
        </div>
    );
};


const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        
    },
    card: {
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '400px',
    },
    titre: {
    textAlign: 'center',
    color: '#2E7D32',
    marginBottom: '2px',
    marginTop: '-10px',
    fontSize: '28px',
    },
    slogan: {
        textAlign: 'center',
        color: '#1f1f1f',
        fontSize: '15px',
        letterSpacing: '2px',
        marginTop: '1px',
        marginBottom: '30px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    drapeau: {
        display: 'flex',
        width: '100%',
        height: '8px',
        borderRadius: '4px',
        overflow: 'hidden',
        marginBottom: '5px',
    },
    drapeauVert: {
        width: '33.33%',
        backgroundColor: '#008751',
    },
    drapeauJaune: {
        width: '33.33%',
        backgroundColor: '#FCD116',
    },
    drapeauRouge: {
        width: '33.33%',
        backgroundColor: '#E8112D',
    },
    sousTitre: {
        textAlign: 'center',
        color: '#1f1f1f',
        marginBottom: '25px',
        paddingTop: '30px',
        fontSize: '18px',
        fontWeight: 'bold',
    },
    erreur: {
        backgroundColor: '#ffebee',
        color: '#c62828',
        padding: '10px',
        borderRadius: '5px',
        marginBottom: '15px',
        textAlign: 'center',
        fontSize: '14px',
    },
    champ: {
        marginBottom: '15px',
    },
    label: {
        display: 'block',
        marginBottom: '5px',
        fontWeight: 'bold',
        fontSize: '14px',
        color: '#333',
    },
    input: {
        width: '100%',
        padding: '10px',
        borderRadius: '5px',
        border: '1px solid #ddd',
        fontSize: '14px',
        boxSizing: 'border-box',
    },
    bouton: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        fontSize: '16px',
        cursor: 'pointer',
        marginTop: '10px',
    },
    lien: {
        textAlign: 'center',
        marginTop: '15px',
        fontSize: '14px',
        color: '#666',
    },
    lienTexte: {
        color: '#2E7D32',
        textDecoration: 'none',
        fontWeight: 'bold',
    },
    passwordContainer: {
       position: 'relative',
    },
    passwordInput: {
        width: '100%',
        padding: '10px',
        paddingRight: '40px',
        borderRadius: '5px',
        border: '1px solid #ddd',
        fontSize: '14px',
        boxSizing: 'border-box',
    },
    eyeIcon: {
        position: 'absolute',
        right: '10px',
        top: '50%',
        transform: 'translateY(-50%)',
        cursor: 'pointer',
        color: '#999',
    },
        lienMotDePasse: {
        color: 'rgb(20, 2, 2)f0f',
        textDecoration: 'none',
        fontSize: '13px',
    },
};

export default Login;