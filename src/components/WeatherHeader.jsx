import React from 'react'
import './WeatherHeader.css'
import { Cloud, Sun, Thermometer, CloudFog, CloudRain, CloudDrizzle, Zap, Snowflake } from 'lucide-react';

export const WeatherHeader = ({weatherData}) => {
  const obtainCurrentDate = (currentDate, timezone) => {
    const date = new Date((currentDate + timezone) * 1000);
    const monthNumber = date.getMonth();
    const dayOfTheMonth = date.getDate();
    const dayOfTheWeekNumber = date.getDay();

    const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const daysOfTheWeek = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

    return `${daysOfTheWeek[dayOfTheWeekNumber]}, ${dayOfTheMonth} de ${months[monthNumber]}`
  }

  const getWeatherIcon = (weatherCondition) => {
    const condition = weatherCondition.toLowerCase();
    if (condition.includes('clear')) {
        return Sun;
    } else if (condition.includes('clouds')) {
        return Cloud;
    } else if (condition.includes('rain')) {
        return CloudRain;
    } else if (condition.includes('drizzle')){
        return CloudDrizzle;
    } else if (condition.includes('thunderstorm')) {
        return Zap;
    } else if (condition.includes('snow')) {
        return Snowflake;
    } else {
        return CloudFog; // Para los demas íconos de clima solo hay una palabra asignada en la API, pero para el ícono de niebla, se usa 
    }                   //  en 10 diferentes! incluyendo "fog, mist, haze, smoke, etc" por eso lo puse en el return por defecto.
};  

  const IconComponent = getWeatherIcon(weatherData.weather[0].main);

  // Color por condición climática usando variables del tema
  const getWeatherIconColor = (weatherCondition) => {
    const c = weatherCondition.toLowerCase();
    if (c.includes('clear')) return 'var(--yellow-300)'; 
    if (c.includes('clouds')) return 'var(--blue-300)'; 
    if (c.includes('rain')) return 'var(--blue-400)'; 
    if (c.includes('drizzle')) return 'var(--blue-200)'; 
    if (c.includes('thunderstorm')) return 'var(--yellow-300)'; 
    if (c.includes('snow')) return 'var(--white)'; 
    return 'var(--blue-200)'; 
  };

  const iconColor = getWeatherIconColor(weatherData.weather[0].main);

  return (
    <div className='weather-header'>
      {/* Background image overlay */}
      <div className="weather-header-bg">
        <img
          src="https://images.unsplash.com/photo-1679930348703-f94efd6ad369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwc2t5JTIwY2xvdWRzfGVufDF8fHx8MTc1NTYwODkwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cielo azul con nubes"
        />
      </div>

      {/* Glassmorphism overlay */}
      <div className="weather-header-overlay"></div>
      
      <div className="weather-header-content">

      <div className="weather-header-top">
          <div>
            <h1 className="weather-header-title">{weatherData.name}, {weatherData.sys.country}</h1>
            <p className="weather-header-date">{obtainCurrentDate(weatherData.dt, weatherData.timezone)}</p>
          </div>
          <div className="weather-header-status">
            <IconComponent color={iconColor} />
            <span className="weather-header-status-text">{(weatherData.weather[0].description).charAt(0).toUpperCase() + (weatherData.weather[0].description).slice(1)}</span>
          </div>
      </div>
        
        <div className="weather-header-main">
          <div className="weather-header-temp">
            <Thermometer />
            <div>
              <span className="weather-header-temp-value">{Math.round(weatherData.main.temp)}°</span>
              <span className="weather-header-temp-unit">C</span>
            </div>
          </div>
          
          <div className="weather-header-details">
            <div className="weather-header-detail">
              <span className="weather-header-detail-label">Sensación térmica:</span>
              <span className="weather-header-detail-value">{Math.round(weatherData.main.feels_like)}°C</span>
            </div>
            <div className="weather-header-detail">
              <span className="weather-header-detail-label">Máx/Mín:</span>
              <span className="weather-header-detail-value">{Math.round(weatherData.main.temp_max)}°C / {Math.round(weatherData.main.temp_min)}°C</span>
            </div>
          </div>
        </div>
      </div>
  </div>
  )
}
