import React from 'react'
import './NotFoundComponent.css'

export const NotFoundComponent = () => {
    return (
        <div className="not-found-container">
            <div className="not-found-icon">🌍</div>
            <h3>Ciudad no encontrada</h3>
            <p>Parece que hubo un error. Por favor, verifica el nombre e intenta nuevamente.</p>
        </div>
    )
}
