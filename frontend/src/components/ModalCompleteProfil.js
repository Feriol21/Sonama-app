import React, { useState, useEffect, useRef } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import {
    FiUser,
    FiPhone,
    FiMapPin,
    FiMail,
    FiAlertCircle,
    FiCheckCircle,
    FiSave,
    FiRefreshCw,
} from 'react-icons/fi';

const ModalCompleteProfil = ({ onComplete }) => {

    const { user, updateUser } = useAuth();

    const [etape, setEtape] = useState(
        user?.email_verified_at ? 'profil' : 'otp'
    );

    // ─────────────────────────────────────
    // ÉTAT OTP
    // ─────────────────────────────────────

    const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
    const [otpEnvoye, setOtpEnvoye] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpErreur, setOtpErreur] = useState('');
    const [otpSucces, setOtpSucces] = useState('');
    const [countdown, setCountdown] = useState(0);
    const inputRefs = useRef([]);

    // ─────────────────────────────────────
    // ÉTAT PROFIL
    // ─────────────────────────────────────

    const [formData, setFormData] = useState({
        nom: user?.nom || '',
        prenom: user?.prenom || '',
        telephone: user?.telephone || '',
        adresse: user?.adresse || '',
    });

    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);

    // ─────────────────────────────────────
    // ENVOYER LE CODE OTP
    // ─────────────────────────────────────

    const envoyerOtp = async () => {
        setOtpErreur('');
        setOtpSucces('');
        setOtpLoading(true);

        try {
            await API.post('/otp/envoyer');
            setOtpEnvoye(true);
            setOtpSucces('Code envoye a ' + user?.email);
            setCountdown(60);
        } catch (error) {
            setOtpErreur(error.response?.data?.message || 'Erreur lors de l\'envoi');
        }

        setOtpLoading(false);
    };

    // Envoyer automatiquement au premier affichage
    useEffect(() => {
        if (etape === 'otp' && !otpEnvoye) {
            envoyerOtp();
        }
    }, [etape]);

    // Countdown pour renvoyer
    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    // ─────────────────────────────────────
    // GÉRER LES INPUTS OTP
    // ─────────────────────────────────────

    const handleOtpChange = (index, value) => {
        if (value.length > 1) return;
        if (value && !/^\d$/.test(value)) return;

        const newCode = [...otpCode];
        newCode[index] = value;
        setOtpCode(newCode);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otpCode[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').trim();
        if (!/^\d{6}$/.test(pasted)) return;

        const newCode = pasted.split('');
        setOtpCode(newCode);
        inputRefs.current[5]?.focus();
    };

    // ─────────────────────────────────────
    // VÉRIFIER LE CODE
    // ─────────────────────────────────────

    const verifierOtp = async () => {
        const code = otpCode.join('');

        if (code.length !== 6) {
            setOtpErreur('Veuillez entrer le code complet');
            return;
        }

        setOtpErreur('');
        setOtpLoading(true);

        try {
            await API.post('/otp/verifier', { code });
            await updateUser();
            setEtape('profil');
        } catch (error) {
            setOtpErreur(error.response?.data?.message || 'Code incorrect');
        }

        setOtpLoading(false);
    };

    // ─────────────────────────────────────
    // SAUVEGARDER LE PROFIL
    // ─────────────────────────────────────

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmitProfil = async (e) => {
        e.preventDefault();
        setErreur('');

        if (!formData.nom.trim()) { setErreur('Le nom est obligatoire'); return; }
        if (!formData.prenom.trim()) { setErreur('Le prenom est obligatoire'); return; }
        if (!formData.telephone.trim()) { setErreur('Le telephone est obligatoire'); return; }
        if (!formData.adresse.trim()) { setErreur('L\'adresse est obligatoire'); return; }

        setLoading(true);

        try {
            await API.put('/profil', formData);
            await updateUser();
            onComplete();
        } catch (error) {
            setErreur(error.response?.data?.message || 'Erreur');
        }

        setLoading(false);
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>

                {/* ══════════════════════════════ */}
                {/* ÉTAPE 1 : VÉRIFICATION EMAIL   */}
                {/* ══════════════════════════════ */}

                {etape === 'otp' && (
                    <div>
                        <div style={styles.header}>
                            <div style={styles.headerIcone}>
                                <FiMail size={30} color="#2E7D32" />
                            </div>
                            <h2 style={styles.titre}>Verifiez votre email</h2>
                            <p style={styles.sousTitre}>
                                Un code de verification a ete envoye a
                            </p>
                            <p style={styles.email}>{user?.email}</p>
                        </div>

                        {otpErreur && (
                            <div style={styles.erreur}>
                                <FiAlertCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {otpErreur}
                            </div>
                        )}

                        {otpSucces && (
                            <div style={styles.succes}>
                                <FiCheckCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {otpSucces}
                            </div>
                        )}

                        {/* Inputs OTP */}
                        <div style={styles.otpContainer}>
                            {otpCode.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => inputRefs.current[index] = el}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                    onPaste={index === 0 ? handleOtpPaste : undefined}
                                    style={{
                                        ...styles.otpInput,
                                        ...(digit ? styles.otpInputFilled : {}),
                                    }}
                                />
                            ))}
                        </div>

                        <button
                            style={styles.boutonVerifier}
                            onClick={verifierOtp}
                            disabled={otpLoading || otpCode.join('').length !== 6}
                        >
                            <FiCheckCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                            {otpLoading ? 'Verification...' : 'Verifier le code'}
                        </button>

                        <div style={styles.renvoyerSection}>
                            {countdown > 0 ? (
                                <p style={styles.renvoyerTexte}>
                                    Renvoyer dans {countdown}s
                                </p>
                            ) : (
                                <button
                                    style={styles.boutonRenvoyer}
                                    onClick={envoyerOtp}
                                    disabled={otpLoading}
                                >
                                    <FiRefreshCw size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Renvoyer le code
                                </button>
                            )}
                        </div>

                    </div>
                )}

                {/* ══════════════════════════════ */}
                {/* ÉTAPE 2 : COMPLÉTER PROFIL     */}
                {/* ══════════════════════════════ */}

                {etape === 'profil' && (
                    <div>
                        <div style={styles.header}>
                            <div style={styles.headerIcone}>
                                <FiUser size={30} color="#2E7D32" />
                            </div>
                            <h2 style={styles.titre}>Completez votre profil</h2>
                            <p style={styles.sousTitre}>
                                Renseignez vos informations pour continuer
                            </p>
                        </div>

                        {erreur && (
                            <div style={styles.erreur}>
                                <FiAlertCircle size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {erreur}
                            </div>
                        )}

                        <form onSubmit={handleSubmitProfil}>

                            <div style={styles.row}>
                                <div style={styles.champ}>
                                    <label style={styles.label}>
                                        <FiUser size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Nom
                                    </label>
                                    <input
                                        type="text"
                                        name="nom"
                                        value={formData.nom}
                                        onChange={handleChange}
                                        style={styles.input}
                                        placeholder="Votre nom"
                                    />
                                </div>

                                <div style={styles.champ}>
                                    <label style={styles.label}>
                                        <FiUser size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                        Prenom
                                    </label>
                                    <input
                                        type="text"
                                        name="prenom"
                                        value={formData.prenom}
                                        onChange={handleChange}
                                        style={styles.input}
                                        placeholder="Votre prenom"
                                    />
                                </div>
                            </div>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiPhone size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Telephone
                                </label>
                                <input
                                    type="text"
                                    name="telephone"
                                    value={formData.telephone}
                                    onChange={handleChange}
                                    style={styles.input}
                                    placeholder="Votre numero"
                                />
                            </div>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiMapPin size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Adresse
                                </label>
                                <input
                                    type="text"
                                    name="adresse"
                                    value={formData.adresse}
                                    onChange={handleChange}
                                    style={styles.input}
                                    placeholder="Votre adresse"
                                />
                            </div>

                            <button
                                type="submit"
                                style={styles.boutonSauvegarder}
                                disabled={loading}
                            >
                                <FiSave size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {loading ? 'Sauvegarde...' : 'Sauvegarder et continuer'}
                            </button>

                        </form>
                    </div>
                )}

            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 3000,
    },
    modal: {
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '14px',
        width: '450px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '20px',
    },
    headerIcone: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#E8F5E9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '0 auto 15px',
        border: '3px solid #2E7D32',
    },
    titre: {
        color: '#1B5E20',
        fontSize: '22px',
        margin: '0 0 8px',
        fontWeight: '700',
    },
    sousTitre: {
        color: '#888',
        fontSize: '13px',
        margin: '0 0 5px',
        lineHeight: '1.5',
    },
    email: {
        color: '#2E7D32',
        fontSize: '14px',
        fontWeight: '600',
        margin: 0,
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
    succes: {
        backgroundColor: '#F1F8E9',
        color: '#2E7D32',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '15px',
        fontSize: '13px',
        border: '1px solid #C5E1A5',
        display: 'flex',
        alignItems: 'center',
    },

    // OTP
    otpContainer: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '20px',
    },
    otpInput: {
        width: '48px',
        height: '56px',
        borderRadius: '10px',
        border: '2px solid #e0e0e0',
        fontSize: '24px',
        fontWeight: '700',
        textAlign: 'center',
        outline: 'none',
        transition: 'border-color 0.3s ease',
        fontFamily: 'inherit',
    },
    otpInputFilled: {
        borderColor: '#2E7D32',
        backgroundColor: '#F1F8E9',
    },
    boutonVerifier: {
        width: '100%',
        padding: '13px',
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '15px',
    },
    renvoyerSection: {
        textAlign: 'center',
    },
    renvoyerTexte: {
        color: '#999',
        fontSize: '13px',
    },
    boutonRenvoyer: {
        backgroundColor: 'transparent',
        color: '#2E7D32',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
    },

    // Profil
    row: {
        display: 'flex',
        gap: '12px',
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
    },
    boutonSauvegarder: {
        width: '100%',
        padding: '13px',
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '5px',
    },
};

export default ModalCompleteProfil;