import React, { useState, useRef, useEffect } from 'react';
import {
    FiChevronDown,
    FiCheck,
    FiClock,
    FiCheckCircle,
    FiXCircle,
    FiDollarSign,
    FiLoader,
    FiTruck,
    FiAlertCircle,
    FiUser,
    FiClipboard,
    FiShield,
} from 'react-icons/fi';

const SelectStatut = ({ value, onChange, options = 'demandes' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    // ─────────────────────────────────────
    // FERMER SI ON CLIQUE DEHORS
    // ─────────────────────────────────────
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // ─────────────────────────────────────
    // OPTIONS
    // ─────────────────────────────────────
    const allOptions = options === 'demandes'
        ? [
            { value: 'tous', label: 'Tous les statuts', color: '#333', icone: null },
            { value: 'En attente', label: 'En attente', color: '#fcd307', icone: <FiClock size={14} /> },
            { value: 'Visite confirmée', label: 'Visite confirmée', color: '#1B5E20', icone: <FiCheckCircle size={14} /> },
            { value: 'Visite effectuée', label: 'Visite effectuée', color: '#1B5E20', icone: <FiCheckCircle size={14} /> },
            { value: 'Visite effectuée', label: 'Visite effectuée', color: '#1B5E20', icone: <FiCheckCircle size={14} /> },
            { value: 'Prestation acceptée', label: 'Prestation acceptée', color: '#1B5E20', icone: <FiCheck size={14} /> },
            { value: 'Prestation refusée', label: 'Prestation refusée', color: '#f44336', icone: <FiXCircle size={14} /> },
            { value: 'En attente de paiement', label: 'En attente de paiement', color: '#fcd307', icone: <FiDollarSign size={14} /> },
            { value: 'Prestation confirmée', label: 'Prestation confirmée', color: '#1B5E20', icone: <FiCheckCircle size={14} /> },
            { value: 'En attente de démarrage', label: 'En attente de démarrage', color: '#fcd307', icone: <FiLoader size={14} /> },
            { value: 'Démarrée', label: 'Démarrée', color: '#2E7D32', icone: <FiTruck size={14} /> },
            { value: 'Terminée', label: 'Terminée', color: '#1B5E20', icone: <FiCheckCircle size={14} /> },
            { value: 'Annulée', label: 'Annulée', color: '#f44336', icone: <FiXCircle size={14} /> },
        ]
        : [
            { value: 'tous', label: 'Tous les rôles', color: '#333', icone: null },
            { value: 'admin', label: 'Admin', color: '#f44336', icone: <FiShield size={14} /> },
            { value: 'client', label: 'Client', color: '#4CAF50', icone: <FiUser size={14} /> },
            { value: 'controleur', label: 'Contrôleur', color: '#fcd307', icone: <FiClipboard size={14} /> },
            { value: 'tractoriste', label: 'Tractoriste', color: '#fcd307', icone: <FiTruck size={14} /> },
        ];

    const selectedOption = allOptions.find((opt) => opt.value === value);

    const handleSelect = (val) => {
        onChange(val);
        setIsOpen(false);
    };

    return (
        <div ref={ref} style={styles.container}>
            {/* SELECT PRINCIPAL */}
            <div
                style={styles.selectBox}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div style={styles.selectedValue}>
                    {selectedOption?.icone && (
                        <span style={{ color: selectedOption.color, display: 'flex', alignItems: 'center' }}>
                            {selectedOption.icone}
                        </span>
                    )}

                    {selectedOption?.value !== 'tous' && (
                        <span
                            style={{
                                ...styles.dot,
                                backgroundColor: selectedOption?.color,
                            }}
                        ></span>
                    )}

                    <span style={styles.selectedText}>
                        {selectedOption?.label || 'Choisir'}
                    </span>
                </div>

                <FiChevronDown
                    size={18}
                    color="#666"
                    style={{
                        transition: 'transform 0.3s ease',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                />
            </div>

            {/* DROPDOWN */}
            {isOpen && (
                <div style={styles.dropdown}>
                    {allOptions.map((option) => (
                        <div
                            key={option.value}
                            style={{
                                ...styles.option,
                                ...(value === option.value ? styles.optionActive : {}),
                            }}
                            onClick={() => handleSelect(option.value)}
                        >
                            {option.icone && (
                                <span style={{ color: option.color, display: 'flex', alignItems: 'center' }}>
                                    {option.icone}
                                </span>
                            )}

                            {option.value !== 'tous' && (
                                <span
                                    style={{
                                        ...styles.optionDot,
                                        backgroundColor: option.color,
                                    }}
                                ></span>
                            )}

                            <span style={styles.optionText}>{option.label}</span>

                            {value === option.value && (
                                <FiCheck size={15} color="#2E7D32" style={{ marginLeft: 'auto' }} />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        position: 'relative',
        minWidth: '250px',
    },

    selectBox: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 14px',
        borderRadius: '10px',
        border: '2px solid #e0e0e0',
        backgroundColor: '#fff',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },

    selectedValue: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },

    dot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        flexShrink: 0,
    },

    selectedText: {
        fontSize: '14px',
        color: '#333',
        fontWeight: '500',
    },

    dropdown: {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        marginTop: '6px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
        border: '1px solid #eee',
        zIndex: 1000,

        maxHeight: '132px',
        // 44px × 3 = 132px
        // donc seulement 3 options visibles max

        overflowY: 'auto',
        overflowX: 'hidden',

        padding: '0',
        // très important : pas de padding
        // sinon ça fausse le calcul des 3 options
    },

    option: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        height: '44px',
        // hauteur fixe par option

        padding: '0 12px',
        // seulement horizontal
        // pas de padding vertical

        boxSizing: 'border-box',
        cursor: 'pointer',
        backgroundColor: '#fff',
        transition: 'background-color 0.2s ease',
    },

    optionActive: {
        backgroundColor: '#E8F5E9',
    },

    optionDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        flexShrink: 0,
    },

    optionText: {
        fontSize: '14px',
        color: '#333',
        fontWeight: '500',
    },
};

export default SelectStatut;