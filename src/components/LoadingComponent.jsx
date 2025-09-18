import React from 'react'
import './LoadingComponent.css'

export const LoadingComponent = () => {
    return (
        <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Cargando datos del clima...</p>
        </div>
    )
}
