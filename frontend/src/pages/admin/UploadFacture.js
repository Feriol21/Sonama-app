import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
    FiUpload,
    FiFileText,
    FiCheckCircle,
    FiXCircle,
    FiAlertCircle,
    FiArrowLeft,
    FiSend,
    FiTrash2,
} from 'react-icons/fi';

const UploadFacture = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [fichier, setFichier] = useState(null);
    const [nomFichier, setNomFichier] = useState('');
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState('');
    const [loading, setLoading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);


    const validerFichier = (file) => {
        if (!file) return false;

        if (file.type !== 'application/pdf') {
            setErreur('Veuillez selectionner un fichier PDF uniquement');
            return false;
        }

        if (file.size > 10 * 1024 * 1024) {
            setErreur('Le fichier ne doit pas depasser 10 Mo');
            return false;
        }

        return true;
    };

    const handleFichierChange = (e) => {
        const file = e.target.files[0];
        if (file && validerFichier(file)) {
            setFichier(file);
            setNomFichier(file.name);
            setErreur('');
        } else {
            setFichier(null);
            setNomFichier('');
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file && validerFichier(file)) {
            setFichier(file);
            setNomFichier(file.name);
            setErreur('');
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        setErreur('');
        setSucces('');

        if (!fichier) {
            setErreur('Veuillez selectionner un fichier PDF');
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            data.append('fichier_pdf', fichier);

            await API.post(`/factures/${id}/upload`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            setSucces('Facture uploadee et envoyee au client avec succes !');

            setTimeout(() => {
                navigate('/admin/demandes');
            }, 2000);

        } catch (error) {
            if (error.response && error.response.data) {
                setErreur(error.response.data.message || 'Erreur lors de l\'upload');
            } else {
                setErreur('Erreur lors de l\'upload');
            }
        }

        setLoading(false);
    };


    const formatTaille = (bytes) => {
        if (bytes < 1024) return `${bytes} o`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
    };

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div style={styles.headerIcone}>
                        <FiUpload size={26} color="#2E7D32" />
                    </div>
                    <div>
                        <h1 style={styles.titre}>Upload de la facture PDF</h1>
                        <p style={styles.sousTitre}>
                            Deposez ou selectionnez le fichier PDF de la facture pro-forma
                        </p>
                    </div>
                </div>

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


                <div style={styles.etapesSection}>
                    <div style={styles.etape}>
                        <div style={styles.etapeNumero}>
                            <FiCheckCircle size={14} />
                        </div>
                        <span style={styles.etapeTexte}>Facture creee</span>
                    </div>

                    <div style={styles.etapeLigne}></div>

                    <div style={styles.etapeActive}>
                        <div style={styles.etapeNumeroActive}>2</div>
                        <span style={{...styles.etapeTexte, color: '#2E7D32', fontWeight: '600'}}>
                            Upload du PDF
                        </span>
                    </div>

                    <div style={styles.etapeLigne}></div>

                    <div style={styles.etape}>
                        <div style={styles.etapeNumero}>3</div>
                        <span style={styles.etapeTexte}>Envoyee au client</span>
                    </div>
                </div>

                <div style={styles.carte}>
                    <h2 style={styles.carteTitre}>
                        <FiFileText size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Fichier PDF de la facture pro-forma
                    </h2>

                    <form onSubmit={handleUpload}>

                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={handleFichierChange}
                            style={{ display: 'none' }}
                            id="fichier_pdf"
                        />

                        <label
                            htmlFor="fichier_pdf"
                            style={{
                                ...styles.dropLabel,
                                ...(isDragging ? styles.dropLabelDragging : {}),
                                ...(fichier ? styles.dropLabelFichier : {}),
                            }}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            {fichier ? (

                                <div style={styles.fichierInfo}>
                                    <div style={styles.fichierIcone}>
                                        <FiFileText size={40} color="#2E7D32" />
                                    </div>
                                    <p style={styles.fichierNom}>{nomFichier}</p>
                                    <p style={styles.fichierTaille}>
                                        {formatTaille(fichier.size)}
                                    </p>
                                    <p style={styles.fichierChanger}>
                                        Cliquez pour changer de fichier
                                    </p>
                                </div>

                            ) : (

                                <div style={styles.dropContenu}>
                                    <div style={styles.dropIcone}>
                                        <FiUpload size={36} color={isDragging ? '#2E7D32' : '#ccc'} />
                                    </div>
                                    <p style={styles.dropTexte}>
                                        {isDragging
                                            ? 'Deposez le fichier ici'
                                            : 'Glissez-deposez votre PDF ici'}
                                    </p>
                                    <p style={styles.dropOu}>ou</p>
                                    <div style={styles.dropBouton}>
                                        Parcourir les fichiers
                                    </div>
                                    <p style={styles.dropInfo}>
                                        Format accepte : PDF | Taille max : 10 Mo
                                    </p>
                                </div>

                            )}
                        </label>

                        {/* Retirer le fichier */}
                        {fichier && (
                            <button
                                type="button"
                                style={styles.boutonRetirer}
                                onClick={() => {
                                    setFichier(null);
                                    setNomFichier('');
                                }}
                            >
                                <FiTrash2 size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Retirer le fichier
                            </button>
                        )}

                        <div style={styles.boutons}>
                            <button
                                type="button"
                                style={styles.boutonAnnuler}
                                onClick={() => navigate('/admin/demandes')}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                <FiArrowLeft size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Annuler
                            </button>

                            <button
                                type="submit"
                                style={{
                                    ...styles.boutonUpload,
                                    opacity: (loading || !fichier) ? 0.6 : 1,
                                    cursor: (loading || !fichier) ? 'not-allowed' : 'pointer',
                                }}
                                disabled={loading || !fichier}
                                onMouseEnter={(e) => {
                                    if (!loading && fichier) {
                                        e.currentTarget.style.backgroundColor = '#1B5E20';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2E7D32';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <FiSend size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {loading ? 'Upload en cours...' : 'Uploader et envoyer'}
                            </button>
                        </div>

                    </form>
                </div>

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

    etapesSection: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '20px',
        backgroundColor: '#fff',
        padding: '18px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    etape: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        opacity: 0.45,
    },
    etapeActive: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    etapeNumero: {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        backgroundColor: '#4CAF50',
        color: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '13px',
        fontWeight: '700',
    },
    etapeNumeroActive: {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        backgroundColor: '#2E7D32',
        color: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '13px',
        fontWeight: '700',
    },
    etapeTexte: {
        fontSize: '13px',
        color: '#555',
    },
    etapeLigne: {
        width: '40px',
        height: '2px',
        backgroundColor: '#e0e0e0',
    },

    carte: {
        backgroundColor: '#fff',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    carteTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        marginTop: 0,
        marginBottom: '20px',
        paddingBottom: '12px',
        borderBottom: '1px solid #f0f0f0',
        fontWeight: '600',
    },

    dropLabel: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '200px',
        border: '2px dashed #ccc',
        borderRadius: '12px',
        cursor: 'pointer',
        backgroundColor: '#fafafa',
        textAlign: 'center',
        padding: '25px',
        marginBottom: '15px',
        transition: 'all 0.3s ease',
    },
    dropLabelDragging: {
        border: '2px dashed #2E7D32',
        backgroundColor: '#E8F5E9',
        transform: 'scale(1.01)',
    },
    dropLabelFichier: {
        border: '2px solid #2E7D32',
        backgroundColor: '#F1F8E9',
    },

    dropContenu: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
    },
    dropIcone: {
        marginBottom: '5px',
    },
    dropTexte: {
        color: '#555',
        fontSize: '15px',
        margin: 0,
        fontWeight: '500',
    },
    dropOu: {
        color: '#999',
        fontSize: '13px',
        margin: '3px 0',
    },
    dropBouton: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        padding: '8px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    dropInfo: {
        color: '#bbb',
        fontSize: '12px',
        margin: '5px 0 0',
    },

    fichierInfo: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '5px',
    },
    fichierIcone: {
        marginBottom: '5px',
    },
    fichierNom: {
        color: '#2E7D32',
        fontWeight: '700',
        fontSize: '15px',
        margin: 0,
        wordBreak: 'break-all',
    },
    fichierTaille: {
        color: '#888',
        fontSize: '12px',
        margin: '2px 0 0',
    },
    fichierChanger: {
        color: '#999',
        fontSize: '12px',
        margin: '8px 0 0',
        fontStyle: 'italic',
    },

    boutonRetirer: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '7px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        fontWeight: '600',
    },
    boutons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginTop: '5px',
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
    boutonUpload: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(46,125,50,0.3)',
        display: 'flex',
        alignItems: 'center',
    },
};

export default UploadFacture;