import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
    FiArrowLeft,
    FiEdit2,
    FiAlignLeft,
    FiDollarSign,
    FiToggleRight,
    FiImage,
    FiSave,
    FiXCircle,
    FiAlertCircle,
    FiPlusCircle,
    FiTrash2,
} from 'react-icons/fi';

const AjouterPrestation = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix_par_hectare: '',
        statut: 'Disponible',
    });

    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState(null);
    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhoto(file);
            const reader = new FileReader();
            reader.onloadend = () => { setPreview(reader.result); };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setLoading(true);

        try {
            const data = new FormData();
            data.append('nom', formData.nom);
            data.append('description', formData.description);
            data.append('prix_par_hectare', formData.prix_par_hectare);
            data.append('statut', formData.statut);
            if (photo) data.append('photo', photo);

            await API.post('/prestations', data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            navigate('/admin/prestations');

        } catch (error) {
            setErreur(error.response?.data?.message || 'Erreur lors de la creation');
        }

        setLoading(false);
    };

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div style={styles.headerIcone}>
                        <FiPlusCircle size={26} color="#2E7D32" />
                    </div>
                    <div>
                        <h1 style={styles.titre}>Ajouter une prestation</h1>
                        <p style={styles.sousTitre}>
                            Remplissez les informations de la nouvelle prestation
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

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiEdit2 size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Nom de la prestation
                            </label>
                            <input
                                type="text"
                                name="nom"
                                value={formData.nom}
                                onChange={handleChange}
                                style={styles.input}
                                required
                                placeholder="Ex : Labour"
                            />
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiAlignLeft size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                style={styles.textarea}
                                placeholder="Description de la prestation"
                                rows={4}
                            />
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiDollarSign size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Prix par hectare (FCFA)
                            </label>
                            <input
                                type="number"
                                name="prix_par_hectare"
                                value={formData.prix_par_hectare}
                                onChange={handleChange}
                                style={styles.input}
                                required
                                placeholder="Ex : 10000"
                                min="0"
                                step="0.01"
                            />
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiToggleRight size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Statut
                            </label>
                            <select
                                name="statut"
                                value={formData.statut}
                                onChange={handleChange}
                                style={styles.input}
                            >
                                <option value="Disponible">Disponible</option>
                                <option value="Non disponible">Non disponible</option>
                            </select>
                        </div>

                        <div style={styles.champ}>
                            <label style={styles.label}>
                                <FiImage size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Photo
                                <span style={styles.optionnel}> (optionnel)</span>
                            </label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/jpg"
                                onChange={handlePhotoChange}
                                style={{ display: 'none' }}
                                id="photo_input"
                            />
                            <label htmlFor="photo_input" style={styles.inputFileLabel}>
                                <FiImage size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                {photo ? photo.name : 'Choisir une image'}
                            </label>
                            <p style={styles.infoFichier}>
                                Formats acceptés : JPEG, PNG, JPG • Taille max : 2 Mo
                            </p>
                        </div>

                        {preview && (
                            <div style={styles.previewSection}>
                                <div style={styles.previewHeader}>
                                    <p style={styles.previewLabel}>Apercu de la photo</p>
                                    <button
                                        type="button"
                                        style={styles.boutonRetirerPhoto}
                                        onClick={() => {
                                            setPhoto(null);
                                            setPreview(null);
                                        }}
                                    >
                                        <FiTrash2 size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                                        Retirer
                                    </button>
                                </div>
                                <img
                                    src={preview}
                                    alt="Apercu"
                                    style={styles.previewImage}
                                />
                            </div>
                        )}

                        <div style={styles.boutons}>
                            <button
                                type="button"
                                style={styles.boutonAnnuler}
                                onClick={() => navigate('/admin/prestations')}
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
                                {loading ? 'Création...' : 'Créer la prestation'}
                            </button>
                        </div>

                    </form>
                </div>
                <button
                    style={styles.boutonRetour}
                    onClick={() => navigate('/admin/prestations')}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#1B5E20'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#2E7D32'}
                >
                    <FiArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                    Retour aux prestations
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

    optionnel: {
        color: '#999',
        fontWeight: '400',
        fontSize: '12px',
    },
    champ: {
        marginBottom: '18px',
    },
    label: {
        display: 'block',
        marginBottom: '7px',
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
    textarea: {
        width: '100%',
        padding: '12px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        resize: 'vertical',
        fontFamily: 'inherit',
        outline: 'none',
        transition: 'border-color 0.3s ease',
    },
    inputFileLabel: {
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        borderRadius: '8px',
        border: '2px dashed #e0e0e0',
        fontSize: '14px',
        color: '#666',
        cursor: 'pointer',
        backgroundColor: '#fafafa',
        transition: 'all 0.3s ease',
    },
    infoFichier: {
        fontSize: '12px',
        color: '#bbb',
        marginTop: '6px',
    },

    previewSection: {
        marginBottom: '18px',
        backgroundColor: '#f8f8f8',
        padding: '14px',
        borderRadius: '10px',
        border: '1px solid #eee',
    },
    previewHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px',
    },
    previewLabel: {
        fontSize: '13px',
        color: '#666',
        fontWeight: '600',
        margin: 0,
    },
    boutonRetirerPhoto: {
        backgroundColor: 'transparent',
        color: '#f44336',
        border: '1px solid #f44336',
        padding: '5px 12px',
        borderRadius: '6px',
        fontSize: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
    },
    previewImage: {
        width: '100%',
        maxHeight: '220px',
        objectFit: 'cover',
        borderRadius: '8px',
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
    input:focus, select:focus, textarea:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default AjouterPrestation;