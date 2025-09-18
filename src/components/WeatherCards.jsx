import React from 'react'
import './WeatherCards.css'
import { Sunrise, Sunset, Waves, Cloud } from 'lucide-react';
import { formatUnixToCityTime } from '../utils/timeFormat';


export const WeatherCards = ({weatherForecastData, airPollutionData, weatherData}) => {
    // Función para obtener la calidad del aire en palabras
    const obtainAirQualityWord = (aqiIndex) => {
        if (!aqiIndex) return '';

        const openWeatherAirQualityScale = ["Buena", "Regular", "Moderado", "Malo", "Muy malo"]

        return `${openWeatherAirQualityScale[aqiIndex - 1]} (${aqiIndex})`
    }

    // Función para obtener descripción dinámica de nubosidad
    const getCloudinessDescription = (cloudiness) => {
        if (cloudiness <= 10) return "Cielo despejado";
        if (cloudiness <= 25) return "Pocas nubes";
        if (cloudiness <= 50) return "Nubes dispersas";
        if (cloudiness <= 75) return "Nublado parcialmente";
        if (cloudiness <= 90) return "Muy nublado";
        return "Completamente nublado";
    };

    // Función para obtener una descripción más detallada según la nubosidad
    const getCloudinessAdvice = (cloudiness) => {
        if (cloudiness <= 10) return "Perfecto para actividades al aire libre";
        if (cloudiness <= 25) return "Excelente visibilidad y condiciones";
        if (cloudiness <= 50) return "Buenas condiciones con algunas nubes";
        if (cloudiness <= 75) return "Cielo mayormente cubierto";
        if (cloudiness <= 90) return "Condiciones nubladas, posible lluvia";
        return "Cielo completamente cubierto, lluvia probable";
    };

    const cards = [
        {
          title: 'Amanecer y Atardecer',
          icon: Sunrise,
          content: (
            <div className="sun-times">
            {weatherForecastData?.city?.sunrise != null && weatherForecastData?.city?.timezone != null && (
              <div className="sun-time">
                <div className="sun-time-label">
                  <Sunrise className="sunrise" />
                  <span className="sun-time-label-text">Amanecer</span>
                </div>
                <span className="sun-time-value">{formatUnixToCityTime(weatherForecastData.city.sunrise, weatherForecastData.city.timezone)}</span>
              </div>
            )}
            {weatherForecastData?.city?.sunset != null && weatherForecastData?.city?.timezone != null && (
              <div className="sun-time">
                <div className="sun-time-label">
                  <Sunset className="sunset" />
                  <span className="sun-time-label-text">Atardecer</span>
                </div>
                <span className="sun-time-value">{formatUnixToCityTime(weatherForecastData.city.sunset, weatherForecastData.city.timezone)}</span>
              </div>
            )}
            </div>
          ),
          image: "https://images.unsplash.com/photo-1494548162494-384bba4ab999?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          title: 'Calidad del Aire',
          icon: Waves,
          content: (
            <div className="air-quality">
            {airPollutionData?.list?.[0] && (
            <>
              <div className="air-quality-main">
                <span className="air-quality-label">Índice AQI</span>
                <span className="air-quality-value">{obtainAirQualityWord(airPollutionData.list[0].main.aqi)}</span>
              </div>
              <div className="air-quality-details">
                <div className="air-quality-detail">
                  <span className="air-quality-detail-label">PM2.5</span>
                  <span className="air-quality-detail-value">{airPollutionData.list[0].components.pm2_5} μg/m³</span>
                </div>
                <div className="air-quality-detail">
                  <span className="air-quality-detail-label">PM10</span>
                  <span className="air-quality-detail-value">{airPollutionData.list[0].components.pm10} μg/m³</span>
                </div>
              </div>
            </>
            )}
            </div>
          ),
          image: "https://images.unsplash.com/photo-1679930348703-f94efd6ad369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwc2t5JTIwY2xvdWRzfGVufDF8fHx8MTc1NTYwODkwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
          title: 'Nubosidad',
          icon: Cloud,
          content: (
            <div className="cloudiness">
              <div className="cloudiness-main">
                <div className="cloudiness-value">{weatherData.clouds.all} %</div>
                <span className="cloudiness-level">{getCloudinessDescription(weatherData.clouds.all)}</span>
              </div>
              <div className="cloudiness-details">
                <p className="cloudiness-advice">{getCloudinessAdvice(weatherData.clouds.all)}</p>
                <div className="cloudiness-bar">
                  <div 
                    className="cloudiness-indicator"
                    style={{ width: `${weatherData.clouds.all}%` }}
                  >
                    <div className="cloudiness-pointer"></div>
                  </div>
                </div>
              </div>
            </div>
          ),
          image: "https://images.unsplash.com/photo-1669741249119-b6cc3b2b498e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZHklMjBza3klMjBwZXJjZW50YWdlJTIwd2VhdGhlcnxlbnwxfHx8fDE3NTc2MDczOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
      ];
    
      return (
        <div className="weather-cards">
          {cards.map((card, index) => (
            <div key={index} className="weather-info-card">
              {/* Background image */}
              <div className="weather-info-card-bg">
                <img
                  src={card.image}
                  alt={card.title}
                />
              </div>
              
              {/* Content */}
              <div className="weather-info-card-content">
                <div className="weather-info-card-header">
                  <card.icon className="weather-info-card-icon" />
                  <h3 className="weather-info-card-title">{card.title}</h3>
                </div>
                {card.content}
              </div>
            </div>
          ))}
        </div>
      );
    }

