import React from 'react'
import './WeatherDetails.css'
import { Droplets, Wind, Eye, Gauge } from 'lucide-react';

export const WeatherDetails = ({weatherData}) => {
  const details = [
    {
      icon: Droplets,
      label: 'Humedad',
      value: weatherData.main.humidity + '%',
      color: 'cyan'
    },
    {
      icon: Wind,
      label: 'Viento',
      value: (Math.round(weatherData.wind.speed * 3.6)) +  ' Km/h',
      color: 'blue'
    },
    {
      icon: Eye,
      label: 'Visibilidad',
      value: (weatherData.visibility / 1000) + ' km',
      color: 'indigo'
    },
    {
      icon: Gauge,
      label: 'Presión',
      value: weatherData.main.pressure + ' hPa',
      color: 'purple'
    }
  ];

  return (
    <div className="weather-details">
      {details.map((detail) => {
        const IconComponent = detail.icon;
        return (
          <div key={detail.label} className="weather-detail-card">
            <div className="weather-detail-content">
              <IconComponent className={`weather-detail-icon ${detail.color}`} />
              <div className="weather-detail-info">
                <p className="weather-detail-label">{detail.label}</p>
                <p className="weather-detail-value">{detail.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  )
}
