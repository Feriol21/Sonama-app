import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ totalItems, itemsParPage, pageActuelle, onChangerPage }) => {

    const totalPages = Math.ceil(totalItems / itemsParPage);

    if (totalPages <= 1) return null;

    const getPages = () => {
        const pages = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (pageActuelle > 3) {
                pages.push('...');
            }

            for (let i = Math.max(2, pageActuelle - 1); i <= Math.min(totalPages - 1, pageActuelle + 1); i++) {
                pages.push(i);
            }

            if (pageActuelle < totalPages - 2) {
                pages.push('...');
            }

            pages.push(totalPages);
        }

        return pages;
    };

    return (
        <div style={styles.container}>

            <div style={styles.info}>
                <span style={styles.infoTexte}>
                    {((pageActuelle - 1) * itemsParPage) + 1}
                    -
                    {Math.min(pageActuelle * itemsParPage, totalItems)}
                    {' '}sur{' '}
                    {totalItems}
                </span>
            </div>

            <div style={styles.pagination}>

                {/* Précédent */}
                <button
                    style={{
                        ...styles.bouton,
                        ...(pageActuelle === 1 ? styles.boutonDesactive : {}),
                    }}
                    onClick={() => onChangerPage(pageActuelle - 1)}
                    disabled={pageActuelle === 1}
                >
                    <FiChevronLeft size={16} />
                </button>

                {/* Pages */}
                {getPages().map((page, index) => (
                    page === '...' ? (
                        <span key={`dots-${index}`} style={styles.dots}>...</span>
                    ) : (
                        <button
                            key={page}
                            style={{
                                ...styles.boutonPage,
                                ...(pageActuelle === page ? styles.boutonPageActive : {}),
                            }}
                            onClick={() => onChangerPage(page)}
                        >
                            {page}
                        </button>
                    )
                ))}

                {/* Suivant */}
                <button
                    style={{
                        ...styles.bouton,
                        ...(pageActuelle === totalPages ? styles.boutonDesactive : {}),
                    }}
                    onClick={() => onChangerPage(pageActuelle + 1)}
                    disabled={pageActuelle === totalPages}
                >
                    <FiChevronRight size={16} />
                </button>

            </div>

        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '20px',
        flexWrap: 'wrap',
        gap: '10px',
    },
    info: {},
    infoTexte: {
        color: '#888',
        fontSize: '13px',
    },
    pagination: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    },
    bouton: {
        width: '36px',
        height: '36px',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        backgroundColor: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        color: '#333',
        transition: 'all 0.2s ease',
    },
    boutonDesactive: {
        opacity: 0.4,
        cursor: 'not-allowed',
    },
    boutonPage: {
        width: '36px',
        height: '36px',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        backgroundColor: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        color: '#333',
        transition: 'all 0.2s ease',
    },
    boutonPageActive: {
        backgroundColor: '#2E7D32',
        color: '#fff',
        border: '1px solid #2E7D32',
        fontWeight: '700',
    },
    dots: {
        color: '#999',
        fontSize: '14px',
        padding: '0 4px',
    },
};

export default Pagination;