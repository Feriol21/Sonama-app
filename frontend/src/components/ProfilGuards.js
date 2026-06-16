import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ModalCompleteProfil from './ModalCompleteProfil';

const ProfilGuard = ({ children }) => {

    const { user } = useAuth();
    const [showModal, setShowModal] = useState(false);
    const [clicsCount, setClicsCount] = useState(0);

    // Vérifier si le profil est complet
    const profilEstComplet = () => {
        if (!user) return true;
        if (user.role !== 'client') return true;

        return (
            user.email_verified_at &&
            user.nom &&
            user.nom.trim() !== '' &&
            user.prenom &&
            user.prenom.trim() !== '' &&
            user.telephone &&
            user.telephone.trim() !== '' &&
            user.adresse &&
            user.adresse.trim() !== ''
        );
    };

    // Compter les clics
    useEffect(() => {
        if (profilEstComplet()) return;

        const handleClick = () => {
            setClicsCount(prev => {
                const newCount = prev + 1;

                if (newCount >= 3) {
                    setShowModal(true);
                }

                return newCount;
            });
        };

        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, [user]);

    // Quand le profil est complété
    const handleComplete = () => {
        setShowModal(false);
        setClicsCount(0);
    };

    // Vérifier à chaque changement de page
    useEffect(() => {
        if (!profilEstComplet() && clicsCount >= 3) {
            setShowModal(true);
        }
    }, [clicsCount, user]);

    return (
        <>
            {children}

            {showModal && !profilEstComplet() && (
                <ModalCompleteProfil onComplete={handleComplete} />
            )}
        </>
    );
};

export default ProfilGuard;