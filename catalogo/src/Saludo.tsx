// catalogo/src/Saludo.tsx
import React from 'react';

interface SaludoProps {
    nombre?: string;
}

export default function Saludo({ nombre = 'Mundo' }: SaludoProps) {
    return (
        <div
            style={{
                padding: '16px',
                border: '2px solid #00B8A9',
                borderRadius: '8px',
                fontFamily: 'sans-serif',
            }}
        >
            <h2>¡Hola, {nombre}!</h2>
            <p>Este componente vive en un proyecto completamente aparte.</p>
        </div>
    );
}