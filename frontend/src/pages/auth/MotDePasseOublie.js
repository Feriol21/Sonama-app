import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import backgroundImage from '../../assets/tract.jpg';
import {
    FiMail,
    FiArrowLeft,
    FiSend,
    FiAlertCircle,
    FiCheckCircle,
} from 'react-icons/fi';

const MotDePasseOublie = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [etape, setEtape] = useState('email');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setLoading(true);

        try {
            await API.post('/mot-de-passe-oublie', { email });

            setEtape('succes');

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors de l\'envoi');
            } else {
                setErreur('Erreur lors de l\'envoi');
            }
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>

            <div style={styles.background}></div>

            <div style={styles.card}>

                <h1 style={styles.titre}>SoNaMA</h1>
                <div style={styles.drapeau}>
                    <div style={styles.drapeauVert}></div>
                    <div style={styles.drapeauJaune}></div>
                    <div style={styles.drapeauRouge}></div>
                </div>
                <p style={styles.slogan}>REVELER LE POTENTIEL DE LA TERRE</p>

                {etape === 'email' ? (

                    <div>
                        <h2 style={styles.sousTitre}>Mot de passe oublié</h2>
                        <p style={styles.description}>
                            Entrez votre adresse email et nous vous enverrons
                            un lien pour reinitialiser votre mot de passe.
                        </p>

                        {erreur && (
                            <div style={styles.erreur}>
                                <FiAlertCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {erreur}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiMail size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Adresse email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={styles.input}
                                    required
                                    placeholder="Votre adresse email"
                                />
                            </div>

                            <button
                                type="submit"
                                style={styles.boutonEnvoyer}
                                disabled={loading}
                                onMouseEnter={(e) => {
                                    if (!loading) e.currentTarget.style.backgroundColor = '#1B5E20';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2E7D32';
                                }}
                            >
                                <FiSend size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {loading ? 'Envoi en cours...' : 'Envoyer le lien'}
                            </button>

                        </form>

                        <button
                            style={styles.boutonRetour}
                            onClick={() => navigate('/login')}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#1B5E20'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#2E7D32'}
                        >
                            <FiArrowLeft size={15} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Retour à la connexion
                        </button>
                    </div>

                ) : (

                    <div style={styles.succesContainer}>
                        <div style={styles.succesIcone}>
                            <FiCheckCircle size={50} color="#2E7D32" />
                        </div>
                        <h2 style={styles.succesTitle}>Email envoyé !</h2>
                        <p style={styles.succesTexte}>
                            Un lien de reinitialisation a ete envoye a
                        </p>
                        <p style={styles.succesEmail}>{email}</p>
                        <p style={styles.succesInfo}>
                            Verifiez votre boite mail et cliquez sur le lien
                            pour reinitialiser votre mot de passe.
                            Le lien expire dans 60 minutes.
                        </p>

                        <button
                            style={styles.boutonRetourSucces}
                            onClick={() => navigate('/login')}
                        >
                            <FiArrowLeft size={15} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                            Retour à la connexion
                        </button>

                        <button
                            style={styles.boutonRenvoyer}
                            onClick={() => {
                                setEtape('email');
                                setEmail('');
                            }}
                        >
                            Renvoyer un email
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
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        filter: 'blur(5px)',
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
    slogan: {
        textAlign: 'center',
        color: '#1f1f1f',
        fontSize: '10px',
        letterSpacing: '2px',
        marginTop: '1px',
        marginBottom: '25px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },

    sousTitre: {
        textAlign: 'center',
        color: '#333',
        marginBottom: '10px',
        fontSize: '20px',
        fontWeight: 'bold',
    },
    description: {
        textAlign: 'center',
        color: '#888',
        fontSize: '13px',
        marginBottom: '20px',
        lineHeight: '1.5',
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
        marginBottom: '18px',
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
    boutonEnvoyer: {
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
        transition: 'color 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        margin: '0 auto',
        padding: 0,
    },


    succesContainer: {
        textAlign: 'center',
    },
    succesIcone: {
        marginBottom: '15px',
        display: 'flex',
        justifyContent: 'center',
    },
    succesTitle: {
        color: '#2E7D32',
        fontSize: '22px',
        fontWeight: '700',
        margin: '0 0 10px',
    },
    succesTexte: {
        color: '#888',
        fontSize: '14px',
        margin: '0 0 5px',
    },
    succesEmail: {
        color: '#2E7D32',
        fontSize: '15px',
        fontWeight: '700',
        margin: '0 0 15px',
    },
    succesInfo: {
        color: '#999',
        fontSize: '12px',
        lineHeight: '1.6',
        margin: '0 0 25px',
        backgroundColor: '#f9f9f9',
        padding: '12px',
        borderRadius: '8px',
    },
    boutonRetourSucces: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 25px',
        borderRadius: '10px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        margin: '0 auto 12px',
    },
    boutonRenvoyer: {
        backgroundColor: 'transparent',
        color: '#999',
        border: 'none',
        fontSize: '13px',
        cursor: 'pointer',
        textDecoration: 'underline',
        display: 'block',
        margin: '0 auto',
    },
};

export default MotDePasseOublie;