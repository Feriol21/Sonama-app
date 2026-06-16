import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import { FiMapPin, FiSearch, FiX } from 'react-icons/fi';
import donneesMasque from '../benin-masque.json';

// ─────────────────────────────────────
// STYLE DU MASQUE AUTOUR DU BÉNIN
// ─────────────────────────────────────

const styleMasque = {
    fillColor: "#2c3e50",
    fillOpacity: 0.7,
    color: "#e74c3c",
    weight: 2,
    dashArray: "5, 5"
};

const LIMITES_BENIN = [
    [6.1, 0.7],
    [12.5, 4.0]
];

// ─────────────────────────────────────
// ICÔNE DU MARQUEUR
// ─────────────────────────────────────

const markerIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

// ─────────────────────────────────────
// COMPOSANT POUR CLIQUER SUR LA CARTE
// ─────────────────────────────────────

const ClickHandler = ({ onLocationSelect }) => {
    useMapEvents({
        click: async (e) => {
            const { lat, lng } = e.latlng;

            // Vérifier que le clic est au Bénin
            if (lat < 6.0 || lat > 12.5 || lng < 0.5 || lng > 4.0) {
                alert('Veuillez selectionner un emplacement au Benin');
                return;
            }

            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
                );
                const data = await response.json();

                // Vérifier que l'adresse est au Bénin
                if (data.address && data.address.country_code !== 'bj') {
                    alert('Veuillez selectionner un emplacement au Benin');
                    return;
                }

                const adresse = data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`;

                onLocationSelect({
                    latitude: lat,
                    longitude: lng,
                    adresse: adresse,
                });

            } catch (error) {
                onLocationSelect({
                    latitude: lat,
                    longitude: lng,
                    adresse: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
                });
            }
        },
    });

    return null;
};

// ─────────────────────────────────────
// COMPOSANT PRINCIPAL
// ─────────────────────────────────────

const CarteLocalisation = ({ value, onChange }) => {

    const [position, setPosition] = useState(null);
    const [recherche, setRecherche] = useState('');
    const [searching, setSearching] = useState(false);
    const [mapCenter, setMapCenter] = useState([6.3654, 2.4183]);
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchRef = useRef(null);

    // ─────────────────────────────────────
    // QUAND UNE POSITION EST SÉLECTIONNÉE
    // ─────────────────────────────────────

    const handleLocationSelect = (location) => {
        setPosition([location.latitude, location.longitude]);
        onChange(location.adresse);
        setRecherche(location.adresse);
    };

    // ─────────────────────────────────────
    // FERMER LES SUGGESTIONS SI CLIC DEHORS
    // ─────────────────────────────────────

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // ─────────────────────────────────────
    // RECHERCHER UNE ADRESSE (AUTOCOMPLÉTION)
    // ─────────────────────────────────────

    const handleSearch = async (query) => {
        if (!query || query.trim().length < 3) {
            setSuggestions([]);
            setShowSuggestions(false);
            return;
        }

        setSearching(true);

        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=bj&limit=5`
            );

            const data = await response.json();

            setSuggestions(data);
            setShowSuggestions(data.length > 0);
        } catch (error) {
            setSuggestions([]);
            setShowSuggestions(false);
        }

        setSearching(false);
    };

    // ─────────────────────────────────────
    // SÉLECTIONNER UNE SUGGESTION
    // ─────────────────────────────────────

    const handleSelectSuggestion = (result) => {
        const lat = parseFloat(result.lat);
        const lon = parseFloat(result.lon);

        setPosition([lat, lon]);
        setMapCenter([lat, lon]);

        onChange(result.display_name);
        setRecherche(result.display_name);
        setSuggestions([]);
        setShowSuggestions(false);
    };

    // ─────────────────────────────────────
    // EFFACER LA POSITION
    // ─────────────────────────────────────

    const handleClear = () => {
        setPosition(null);
        onChange('');
        setRecherche('');
        setSuggestions([]);
        setShowSuggestions(false);
    };

    return (
        <div style={styles.container}>

            {/* ── RECHERCHE AVEC AUTOCOMPLÉTION ── */}
            <div style={styles.searchSection} ref={searchRef}>
                <div style={styles.searchContainer}>
                    <FiSearch size={16} color="#999" style={{ flexShrink: 0 }} />
                    <input
                        type="text"
                        value={recherche}
                        onChange={(e) => {
                            setRecherche(e.target.value);
                            handleSearch(e.target.value);
                        }}
                        style={styles.searchInput}
                        placeholder="Tapez le nom d'une ville au Benin..."
                    />
                    {recherche && (
                        <FiX
                            size={16}
                            color="#999"
                            style={{ cursor: 'pointer', flexShrink: 0 }}
                            onClick={handleClear}
                        />
                    )}
                    {searching && (
                        <div style={styles.searchSpinner}></div>
                    )}
                </div>

                {/* Suggestions */}
                {showSuggestions && (
                    <div style={styles.suggestionsContainer}>
                        {suggestions.map((suggestion, index) => (
                            <div
                                key={index}
                                style={styles.suggestionItem}
                                onClick={() => handleSelectSuggestion(suggestion)}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#E8F5E9';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#fff';
                                }}
                            >
                                <FiMapPin
                                    size={14}
                                    color="#2E7D32"
                                    style={{ flexShrink: 0, marginTop: '2px' }}
                                />
                                <span style={styles.suggestionTexte}>
                                    {suggestion.display_name}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── INFO ── */}
            <p style={styles.info}>
                <FiMapPin size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                Tapez le nom d'une ville ou cliquez directement sur la carte
            </p>

            {/* ── CARTE ── */}
            <div style={styles.mapContainer}>
                <MapContainer
                    center={[9.0, 2.3]}
                    zoom={6}
                    minZoom={6}
                    maxBounds={[[5.5, -0.5], [13.0, 5.0]]}
                    style={{ height: '100%', width: '100%' }}
                    key={`${mapCenter[0]}-${mapCenter[1]}`}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <GeoJSON
                        data={donneesMasque}
                        style={styleMasque}
                        interactive={false}
                    />

                    <ClickHandler onLocationSelect={handleLocationSelect} />

                    {position && (
                        <Marker position={position} icon={markerIcon} />
                    )}
                </MapContainer>
            </div>

            {/* ── ADRESSE SÉLECTIONNÉE ── */}
            {value && (
                <div style={styles.selectedLocation}>
                    <div style={styles.selectedLocationGauche}>
                        <FiMapPin size={16} color="#2E7D32" />
                        <div>
                            <p style={styles.selectedLabel}>Emplacement selectionne</p>
                            <p style={styles.selectedAdresse}>{value}</p>
                        </div>
                    </div>
                    <button
                        style={styles.clearButton}
                        onClick={handleClear}
                    >
                        <FiX size={14} />
                    </button>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────
// STYLES
// ─────────────────────────────────────

const styles = {
    container: {
        marginBottom: '5px',
    },

    // ── RECHERCHE ──
    searchSection: {
        position: 'relative',
        marginBottom: '8px',
    },
    searchContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        backgroundColor: '#fff',
    },
    searchInput: {
        flex: 1,
        border: 'none',
        outline: 'none',
        fontSize: '14px',
        fontFamily: 'inherit',
    },
    searchSpinner: {
        width: '16px',
        height: '16px',
        border: '2px solid #e0e0e0',
        borderTop: '2px solid #2E7D32',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
        flexShrink: 0,
    },

    // ── SUGGESTIONS ──
    suggestionsContainer: {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        marginTop: '4px',
        backgroundColor: '#fff',
        borderRadius: '10px',
        boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
        border: '1px solid #eee',
        zIndex: 1000,
        maxHeight: '220px',
        overflowY: 'auto',
    },
    suggestionItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        padding: '12px 14px',
        cursor: 'pointer',
        borderBottom: '1px solid #f5f5f5',
        backgroundColor: '#fff',
        transition: 'background-color 0.2s ease',
    },
    suggestionTexte: {
        fontSize: '13px',
        color: '#333',
        lineHeight: '1.4',
    },

    // ── INFO ──
    info: {
        color: '#999',
        fontSize: '12px',
        margin: '0 0 8px',
        fontStyle: 'italic',
    },

    // ── CARTE ──
    mapContainer: {
        width: '100%',
        height: '300px',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '2px solid #e0e0e0',
        marginBottom: '10px',
    },

    // ── ADRESSE SÉLECTIONNÉE ──
    selectedLocation: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '10px',
        backgroundColor: '#E8F5E9',
        padding: '12px 14px',
        borderRadius: '10px',
        border: '1px solid #C5E1A5',
    },
    selectedLocationGauche: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        flex: 1,
    },
    selectedLabel: {
        fontSize: '11px',
        color: '#2E7D32',
        fontWeight: '700',
        textTransform: 'uppercase',
        margin: '0 0 3px',
    },
    selectedAdresse: {
        fontSize: '13px',
        color: '#333',
        margin: 0,
        lineHeight: '1.4',
    },
    clearButton: {
        backgroundColor: 'transparent',
        color: '#999',
        border: '1px solid #ccc',
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
    },
};

export default CarteLocalisation ;