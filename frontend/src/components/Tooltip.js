import React, { useState } from 'react';

const Tooltip = ({ children, texte }) => {

    const [visible, setVisible] = useState(false);

    return (
        <div
            style={styles.container}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            {children}

            {visible && (
                <div style={styles.tooltip}>
                    {texte}
                    <div style={styles.fleche}></div>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        position: 'relative',
        display: 'inline-flex',
    },
    tooltip: {
        position: 'absolute',
        bottom: '-40px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#333',
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '8px',
        fontSize: '12px',
        fontWeight: '500',
        whiteSpace: 'nowrap',
        zIndex: 2000,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        animation: 'tooltipFadeIn 0.2s ease',
    },
    fleche: {
        position: 'absolute',
        top: '-5px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 0,
        height: 0,
        borderLeft: '6px solid transparent',
        borderRight: '6px solid transparent',
        borderBottom: '6px solid #333',
    },
};

// Animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes tooltipFadeIn {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(5px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);

export default Tooltip;