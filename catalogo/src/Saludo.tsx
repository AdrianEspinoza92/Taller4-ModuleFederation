// catalogo/src/Saludo.tsx
import React from 'react';
export default function Saludo() {
    return (
        <div
            style={{
                padding: '16px',
                border: '2px solid #00B8A9',
                borderRadius: '8px',
                fontFamily: 'sans-serif',
            }}
        >
            <h2>¡Esta línea cambió sin tocar el shell!</h2>
            <p>Este componente vive en un proyecto completamente aparte.</p>
        </div>
    );
}