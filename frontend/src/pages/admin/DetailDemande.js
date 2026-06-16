import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
    FiArrowLeft,
    FiUser,
    FiPhone,
    FiMail,
    FiMapPin,
    FiMaximize,
    FiCalendar,
    FiClock,
    FiGrid,
    FiFileText,
    FiCreditCard,
    FiDownload,
    FiCheckCircle,
    FiXCircle,
    FiAlertTriangle,
    FiClipboard,
    FiTruck,
    FiUserCheck,
} from 'react-icons/fi';

const DetailDemande = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [controleurs, setControleurs] = useState([]);
    const [tractoristes, setTractoristes] = useState([]);
    const [selectedControleur, setSelectedControleur] = useState('');
    const [selectedTractoriste, setSelectedTractoriste] = useState('');
    const [motifRefus, setMotifRefus] = useState('');
    const [showRefus, setShowRefus] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);
    const [datePrestation, setDatePrestation] = useState('');

    useEffect(() => {
        const fetchDemande = async () => {
            try {
                const response = await API.get(`/demandes/${id}`);
                setDemande(response.data.demande);
            } catch (error) {
                setErreur('Erreur lors du chargement');
            }
            setLoading(false);
        };
        fetchDemande();
    }, [id]);

    useEffect(() => {
        const fetchControleurs = async () => {
            try {
                const response = await API.get('/utilisateurs/controleurs');
                setControleurs(response.data.controleurs);
            } catch (error) {}
        };
        fetchControleurs();
    }, []);

    useEffect(() => {
        const fetchTractoristes = async () => {
            try {
                const response = await API.get('/utilisateurs/tractoristes');
                setTractoristes(response.data.tractoristes);
            } catch (error) {}
        };
        fetchTractoristes();
    }, []);

    const getStatutColor = (statut) => {
        switch (statut) {
            case 'En attente': return '#fcd307';
            case 'Visite confirmée': return '#1B5E20';
            case 'Visite effectuée': return '#1B5E20';
            case 'Prestation acceptée': return '#1B5E20';
            case 'Prestation refusée': return '#f44336';
            case 'En attente de paiement': return '#fcd307';
            case 'Prestation confirmée': return '#1B5E20';
            case 'En attente de paiement': return '#fcd307';
            case 'Démarrée': return '#2E7D32';
            case 'Terminée': return '#1B5E20';
            case 'Annulée': return '#e10d25';
            default: return '#333';
        }
    };

    const handleAffecterControleur = async () => {
        if (!selectedControleur) { alert('Veuillez selectionner un controleur'); return; }
        setActionLoading(true);
        try {
            await API.post('/affectations/controleurs', { demande_id: id, controleur_id: selectedControleur });
            const response = await API.get(`/demandes/${id}`);
            setDemande(response.data.demande);
            setSelectedControleur('');
        } catch (error) { alert(error.response?.data?.message || 'Erreur'); }
        setActionLoading(false);
    };

    const handleAccepter = async () => {
        setActionLoading(true);
        try {
            await API.put(`/demandes/${id}/accepter`);
            const response = await API.get(`/demandes/${id}`);
            setDemande(response.data.demande);
        } catch (error) { alert(error.response?.data?.message || 'Erreur'); }
        setActionLoading(false);
    };

    const handleRefuser = async () => {
        if (!motifRefus) { alert('Veuillez indiquer le motif de refus'); return; }
        setActionLoading(true);
        try {
            await API.put(`/demandes/${id}/refuser`, { motif_refus: motifRefus });
            const response = await API.get(`/demandes/${id}`);
            setDemande(response.data.demande);
            setShowRefus(false);
            setMotifRefus('');
        } catch (error) { alert(error.response?.data?.message || 'Erreur'); }
        setActionLoading(false);
    };

    const handleAffecterTractoriste = async () => {
        if (!selectedTractoriste) { alert('Veuillez selectionner un tractoriste'); return; }
        if (!datePrestation) { alert('Veuillez definir la date de prestation'); return; }
        setActionLoading(true);
        try {
            await API.post('/affectations/tractoristes', {
                demande_id: id,
                tractoriste_id: selectedTractoriste,
                date_prestation: datePrestation,
            });
            const response = await API.get(`/demandes/${id}`);
            setDemande(response.data.demande);
            setSelectedTractoriste('');
            setDatePrestation('');
        } catch (error) { alert(error.response?.data?.message || 'Erreur'); }
        setActionLoading(false);
    };

    const handleAnnuler = async () => {
        const confirmer = window.confirm('Voulez-vous vraiment annuler cette demande ?');
        if (!confirmer) return;
        setActionLoading(true);
        try {
            await API.put(`/admin/demandes/${id}/annuler`);
            const response = await API.get(`/demandes/${id}`);
            setDemande(response.data.demande);
        } catch (error) { alert(error.response?.data?.message || 'Erreur'); }
        setActionLoading(false);
    };

    const handleDownloadFacture = async () => {
        try {
            const response = await API.get(
                `/admin/factures/${demande.facture.id}/download`,
                { responseType: 'blob' }
            );
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'facture.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            alert('Erreur lors du telechargement');
        }
    };

    const InfoItem = ({ icone, label, valeur }) => (
        <div style={styles.infoItem}>
            <div style={styles.infoIcone}>{icone}</div>
            <div>
                <span style={styles.infoLabel}>{label}</span>
                <span style={styles.infoValeur}>{valeur || '-'}</span>
            </div>
        </div>
    );

    if (loading) return (
        <div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.loadingContainer}>
                    <div style={styles.spinner}></div>
                    <p style={styles.loadingTexte}>Chargement de la demande...</p>
                </div>
            </div>
        </div>
    );

    if (erreur && !demande) return (
        <div>
            <Navbar />
            <div style={styles.page}>
                <div style={styles.erreurContainer}>
                    <FiAlertTriangle size={40} color="#f44336" />
                    <p style={styles.erreurTexte}>{erreur}</p>
                    <button style={styles.boutonRetourErreur} onClick={() => navigate('/admin/demandes')}>
                        Retour aux demandes
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            <Navbar />

            <div style={styles.page}>

                <div style={styles.headerSection}>
                    <div style={styles.headerGauche}>
                        <p style={styles.headerLabel}>Demande</p>
                        <h1 style={styles.headerNumero}>#{demande.id}</h1>
                        <p style={styles.headerDate}>
                            <FiCalendar size={13} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                            {new Date(demande.created_at).toLocaleDateString('fr-FR')}
                        </p>
                    </div>
                    <span style={{
                        ...styles.statutBadge,
                        backgroundColor: getStatutColor(demande.statut),
                    }}>
                        {demande.statut}
                    </span>
                </div>



                <div style={styles.carte}>


                    <h2 style={styles.sectionTitre}>
                        <FiUser size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Client
                    </h2>
                    <div style={styles.infoGrille}>
                        <InfoItem icone={<FiUser size={14} color="#2E7D32" />} label="Nom complet" valeur={`${demande.client?.nom} ${demande.client?.prenom}`} />
                        <InfoItem icone={<FiPhone size={14} color="#2E7D32" />} label="Telephone" valeur={demande.client?.telephone} />
                        <InfoItem icone={<FiMail size={14} color="#2E7D32" />} label="Email" valeur={demande.client?.email} />
                        <InfoItem icone={<FiMapPin size={14} color="#2E7D32" />} label="Adresse" valeur={demande.client?.adresse} />
                    </div>

                    <div style={styles.separator}></div>

                    <h2 style={styles.sectionTitre}>
                        <FiFileText size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Demande
                    </h2>
                    <div style={styles.infoGrille}>
                        <InfoItem icone={<FiCalendar size={14} color="#2E7D32" />} label="Date" valeur={new Date(demande.created_at).toLocaleDateString('fr-FR')} />
                        <InfoItem icone={<FiMaximize size={14} color="#2E7D32" />} label="Superficie" valeur={`${demande.superficie} hectares`} />
                        <InfoItem icone={<FiMapPin size={14} color="#2E7D32" />} label="Localisation" valeur={demande.localisation} />
                        <InfoItem icone={<FiClock size={14} color="#2E7D32" />} label="Visite souhaitee" valeur={`${new Date(demande.date_visite_souhaitee).toLocaleDateString('fr-FR')} a ${demande.heure_visite_souhaitee}`} />
                    </div>

                    <div style={styles.separator}></div>

                    <h2 style={styles.sectionTitre}>
                        <FiGrid size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Prestations
                    </h2>
                    {demande.prestations && demande.prestations.length > 0 ? (
                        <div style={styles.prestationsListe}>
                            {demande.prestations.map((p) => (
                                <div key={p.id} style={styles.prestationItem}>
                                    <div style={styles.prestationGauche}>
                                        <div style={styles.prestationDot}></div>
                                        <span style={styles.prestationNom}>{p.nom}</span>
                                    </div>
                                    <span style={styles.prestationPrix}>
                                        {Number(p.prix_par_hectare).toLocaleString('fr-FR')} FCFA / ha
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={styles.vide}>Aucune prestation</p>
                    )}

                    {demande.rapport_visite && (
                        <>
                            <div style={styles.separator}></div>
                            <h2 style={styles.sectionTitre}>
                                <FiClipboard size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Rapport de visite
                            </h2>
                            <div style={styles.infoGrille}>
                                <InfoItem icone={<FiMaximize size={14} color="#2196F3" />} label="Superficie constatee" valeur={`${demande.rapport_visite.superficie_constatee} hectares`} />
                                <InfoItem icone={<FiClipboard size={14} color="#2196F3" />} label="Etat du terrain" valeur={demande.rapport_visite.etat_terrain} />
                                <InfoItem icone={<FiFileText size={14} color="#2196F3" />} label="Observations" valeur={demande.rapport_visite.observations} />
                                <InfoItem icone={<FiCheckCircle size={14} color="#2196F3" />} label="Statut visite" valeur={demande.rapport_visite.statut_visite} />
                            </div>
                        </>
                    )}

                    {demande.statut === 'Prestation refusée' && demande.motif_refus && (
                        <>
                            <div style={styles.separator}></div>
                            <div style={styles.refusSection}>
                                <div style={styles.refusHeader}>
                                    <FiXCircle size={18} color="#f44336" />
                                    <h2 style={styles.refusTitre}>Motif de refus</h2>
                                </div>
                                <p style={styles.motifRefus}>{demande.motif_refus}</p>
                            </div>
                        </>
                    )}

                    {demande.facture && (
                        <>
                            <div style={styles.separator}></div>
                            <h2 style={styles.sectionTitre}>
                                <FiFileText size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Facture
                            </h2>
                            <div style={styles.factureContainer}>
                                <div style={styles.factureInfo}>
                                    <div style={styles.factureItem}>
                                        <span style={styles.infoLabel}>Numero</span>
                                        <span style={styles.infoValeur}>{demande.facture.numero_facture}</span>
                                    </div>
                                    <div style={styles.factureItem}>
                                        <span style={styles.infoLabel}>Montant</span>
                                        <span style={styles.infoValeurPrix}>{Number(demande.facture.montant).toLocaleString('fr-FR')} FCFA</span>
                                    </div>
                                </div>
                                <button
                                    style={styles.boutonTelecharger}
                                    onClick={handleDownloadFacture}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1565C0'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                                >
                                    <FiDownload size={15} style={{ marginRight: '7px', verticalAlign: 'middle' }} />
                                    Telecharger PDF
                                </button>
                            </div>
                        </>
                    )}

                    {demande.paiement && (
                        <>
                            <div style={styles.separator}></div>
                            <h2 style={styles.sectionTitre}>
                                <FiCreditCard size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                Paiement
                            </h2>
                            <div style={styles.paiementContainer}>
                                <div style={styles.infoGrille}>
                                    <InfoItem icone={<FiCreditCard size={14} color="#2E7D32" />} label="Montant" valeur={`${Number(demande.paiement.montant).toLocaleString('fr-FR')} FCFA`} />
                                    <InfoItem icone={<FiFileText size={14} color="#2E7D32" />} label="Mode" valeur={demande.paiement.mode_paiement} />
                                    <InfoItem icone={<FiFileText size={14} color="#2E7D32" />} label="Reference" valeur={demande.paiement.reference} />
                                    <div style={styles.infoItem}>
                                        <div style={styles.infoIcone}>
                                            <FiCheckCircle size={14} color="#2E7D32" />
                                        </div>
                                        <div>
                                            <span style={styles.infoLabel}>Statut</span>
                                            <span style={{
                                                ...styles.paiementStatut,
                                                backgroundColor: demande.paiement.statut === 'Payé' ? '#4CAF50' : '#FF9800',
                                            }}>
                                                {demande.paiement.statut}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    <div style={styles.separator}></div>
                    <h2 style={styles.sectionTitre}>
                        <FiUserCheck size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                        Actions
                    </h2>

                    {demande.statut === 'En attente' && (
                        <div style={styles.actionSection}>
                            <h3 style={styles.actionTitre}>
                                <FiClipboard size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Affecter un controleur
                            </h3>
                            <div style={styles.actionRow}>
                                <select
                                    value={selectedControleur}
                                    onChange={(e) => setSelectedControleur(e.target.value)}
                                    style={styles.actionSelect}
                                >
                                    <option value="">Choisir un controleur</option>
                                    {controleurs.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.nom} {c.prenom} - {c.zone_intervention}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    style={styles.boutonAction}
                                    onClick={handleAffecterControleur}
                                    disabled={actionLoading}
                                    onMouseEnter={(e) => { if (!actionLoading) e.currentTarget.style.backgroundColor = '#1B5E20'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#2E7D32'; }}
                                >
                                    {actionLoading ? 'Affectation...' : 'Affecter'}
                                </button>
                            </div>
                        </div>
                    )}

                    {demande.statut === 'Visite effectuée' && (
                        <div style={styles.actionSection}>
                            <h3 style={styles.actionTitre}>Decision</h3>
                            {!showRefus ? (
                                <div style={styles.actionRow}>
                                    <button
                                        style={styles.boutonAccepter}
                                        onClick={handleAccepter}
                                        disabled={actionLoading}
                                        onMouseEnter={(e) => { if (!actionLoading) e.currentTarget.style.backgroundColor = '#388E3C'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#4CAF50'; }}
                                    >
                                        <FiCheckCircle size={15} style={{ marginRight: '7px', verticalAlign: 'middle' }} />
                                        {actionLoading ? 'Acceptation...' : 'Accepter'}
                                    </button>
                                    <button
                                        style={styles.boutonRefuser}
                                        onClick={() => setShowRefus(true)}
                                    >
                                        <FiXCircle size={15} style={{ marginRight: '7px', verticalAlign: 'middle' }} />
                                        Refuser
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <textarea
                                        value={motifRefus}
                                        onChange={(e) => setMotifRefus(e.target.value)}
                                        style={styles.textarea}
                                        placeholder="Motif de refus..."
                                        rows={3}
                                    />
                                    <div style={styles.actionRow}>
                                        <button
                                            style={styles.boutonAnnulerRefus}
                                            onClick={() => {
                                                setShowRefus(false);
                                                setMotifRefus('');
                                            }}
                                        >
                                            Annuler
                                        </button>
                                        <button
                                            style={styles.boutonRefuser}
                                            onClick={handleRefuser}
                                            disabled={actionLoading}
                                        >
                                            {actionLoading ? 'Refus...' : 'Confirmer le refus'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {demande.statut === 'Prestation acceptée' && !demande.facture && (
                        <div style={styles.actionSection}>
                            <button
                                style={styles.boutonAction}
                                onClick={() => navigate(`/admin/factures/${demande.id}`)}
                            >
                                <FiFileText size={15} style={{ marginRight: '7px', verticalAlign: 'middle' }} />
                                Creer et envoyer la facture
                            </button>
                        </div>
                    )}

                    {demande.statut === 'Prestation confirmée' && (
                        <div style={styles.actionSection}>
                            <h3 style={styles.actionTitre}>
                                <FiTruck size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                Affecter un tractoriste
                            </h3>

                            <div style={styles.champ}>
                                <label style={styles.label}>
                                    <FiCalendar size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                                    Date de prestation
                                </label>
                                <input
                                    type="date"
                                    value={datePrestation}
                                    onChange={(e) => setDatePrestation(e.target.value)}
                                    style={styles.input}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>

                            <div style={styles.actionRow}>
                                <select
                                    value={selectedTractoriste}
                                    onChange={(e) => setSelectedTractoriste(e.target.value)}
                                    style={styles.actionSelect}
                                >
                                    <option value="">Choisir un tractoriste</option>
                                    {tractoristes.map((t) => (
                                        <option key={t.id} value={t.id}>
                                            {t.nom} {t.prenom}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    style={styles.boutonAction}
                                    onClick={handleAffecterTractoriste}
                                    disabled={actionLoading}
                                    onMouseEnter={(e) => { if (!actionLoading) e.currentTarget.style.backgroundColor = '#1B5E20'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#2E7D32'; }}
                                >
                                    {actionLoading ? 'Affectation...' : 'Affecter'}
                                </button>
                            </div>
                        </div>
                    )}

                    {!['Terminée', 'Annulée', 'En attente de démarrage', 'Démarrée'].includes(demande.statut) && (
                        <div style={styles.actionSection}>
                            <button
                                style={styles.boutonAnnuler}
                                onClick={handleAnnuler}
                                disabled={actionLoading}
                                onMouseEnter={(e) => { if (!actionLoading) e.currentTarget.style.backgroundColor = '#d32f2f'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f44336'; }}
                            >
                                <FiXCircle size={15} style={{ marginRight: '7px', verticalAlign: 'middle' }} />
                                Annuler la demande
                            </button>
                        </div>
                    )}

                    {['Terminée', 'Annulée'].includes(demande.statut) && (
                        <p style={styles.vide}>Aucune action disponible</p>
                    )}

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

    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px',
        backgroundColor: '#fff',
        borderRadius: '14px',
    },
    spinner: {
        width: '36px',
        height: '36px',
        border: '4px solid #e0e0e0',
        borderTop: '4px solid #2E7D32',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '12px',
    },
    loadingTexte: {
        color: '#888',
        fontSize: '14px',
    },

    erreurContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px',
        backgroundColor: '#fff',
        borderRadius: '14px',
        gap: '15px',
    },
    erreurTexte: {
        color: '#f44336',
        fontSize: '16px',
        margin: 0,
    },
    boutonRetourErreur: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 25px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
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
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        backgroundColor: '#fff',
        padding: '22px 28px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    headerGauche: {},
    headerLabel: {
        color: '#999',
        fontSize: '12px',
        margin: '0 0 2px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
    },
    headerNumero: {
        color: '#1B5E20',
        fontSize: '30px',
        margin: '0 0 5px',
        fontWeight: '800',
    },
    headerDate: {
        color: '#888',
        fontSize: '13px',
        margin: 0,
    },
    statutBadge: {
        color: '#fff',
        padding: '8px 18px',
        borderRadius: '25px',
        fontSize: '13px',
        fontWeight: '600',
    },

    carte: {
        backgroundColor: '#fff',
        padding: '25px',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        marginBottom: '18px',
    },
    sectionTitre: {
        color: '#1B5E20',
        fontSize: '16px',
        margin: '0 0 16px',
        fontWeight: '600',
    },
    separator: {
        borderBottom: '1px solid #f0f0f0',
        margin: '22px 0',
    },

    infoGrille: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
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
    infoValeurPrix: {
        fontSize: '18px',
        color: '#2E7D32',
        fontWeight: '800',
        display: 'block',
    },

    prestationsListe: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    prestationItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 16px',
        backgroundColor: '#f8fdf8',
        borderRadius: '10px',
        border: '1px solid #e8f5e9',
    },
    prestationGauche: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    prestationDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: '#2E7D32',
    },
    prestationNom: {
        fontWeight: '600',
        fontSize: '14px',
        color: '#333',
    },
    prestationPrix: {
        fontSize: '13px',
        color: '#2E7D32',
        fontWeight: '700',
    },
    vide: {
        color: '#999',
        fontSize: '14px',
    },

    refusSection: {
        backgroundColor: '#FFF5F5',
        padding: '16px',
        borderRadius: '10px',
        border: '1px solid #FFCDD2',
    },
    refusHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '8px',
    },
    refusTitre: {
        color: '#f44336',
        fontSize: '15px',
        margin: 0,
        fontWeight: '600',
    },
    motifRefus: {
        color: '#c62828',
        fontSize: '14px',
        margin: 0,
        lineHeight: '1.5',
    },

    factureContainer: {
        backgroundColor: '#E3F2FD',
        padding: '16px',
        borderRadius: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '15px',
        flexWrap: 'wrap',
    },
    factureInfo: {
        display: 'flex',
        gap: '25px',
    },
    factureItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
    },
    boutonTelecharger: {
        backgroundColor: '#1976D2',
        color: '#fff',
        border: 'none',
        padding: '9px 18px',
        borderRadius: '8px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
    },

    paiementContainer: {
        backgroundColor: '#F1F8E9',
        padding: '16px',
        borderRadius: '10px',
    },
    paiementStatut: {
        color: '#fff',
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-block',
        marginTop: '2px',
    },

    actionSection: {
        marginBottom: '18px',
        padding: '16px',
        backgroundColor: '#fafafa',
        borderRadius: '10px',
        border: '1px solid #f0f0f0',
    },
    actionTitre: {
        fontSize: '14px',
        color: '#333',
        marginBottom: '12px',
        marginTop: 0,
        fontWeight: '600',
    },
    actionRow: {
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    actionSelect: {
        padding: '10px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        flex: 1,
        outline: 'none',
        fontFamily: 'inherit',
        minWidth: '200px',
    },
    boutonAction: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonAccepter: {
        backgroundColor: '#4CAF50',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonRefuser: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    boutonAnnulerRefus: {
        backgroundColor: 'transparent',
        color: '#666',
        border: '2px solid #e0e0e0',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
    },
    textarea: {
        width: '100%',
        padding: '12px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        marginBottom: '12px',
        fontFamily: 'inherit',
        outline: 'none',
    },
    boutonAnnuler: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
    },
    champ: {
        marginBottom: '12px',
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
        padding: '10px 14px',
        borderRadius: '8px',
        border: '2px solid #e0e0e0',
        fontSize: '14px',
        boxSizing: 'border-box',
        outline: 'none',
        fontFamily: 'inherit',
    },
};

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    input:focus, select:focus, textarea:focus {
        border-color: #2E7D32 !important;
    }
`;
document.head.appendChild(styleSheet);

export default DetailDemande;