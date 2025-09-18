import React from 'react'
import './SearchCity.css'
import { Search, MapPin } from 'lucide-react';

export const SearchCity = ({handleSubmit, handleInput, cityName}) => {
    return (
        <div className='city-search'>
            <div className='city-search-overlay'></div>

            <div className='city-search-content'>
                <div className='city-search-header'>
                    <MapPin />
                    <h2 className='city-search-title'>Buscar Ciudad</h2>
                </div>
                <form onSubmit={handleSubmit} className='city-search-form'>
                    <div className='city-search-input-container'>
                        <input 
                            type="text" 
                            value={cityName} 
                            onChange={handleInput} 
                            placeholder='Ingresa el nombre de la ciudad...' 
                            className='city-search-input'
                        />
                        <div className='city-search-input-overlay'></div>
                    </div>
                    <button 
                        className='city-search-button'
                        type='submit'
                    >
                        <Search />
                        <span className='city-search-button-text'>Buscar</span>
                    </button>
                </form>

                <p className='city-search-example'>Ejemplo: Madrid, Barcelona, Buenos Aires, Ciudad de México </p>
            </div>
        </div>
    )
}
