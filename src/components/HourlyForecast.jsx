import React from 'react'
import "./HourlyForecast.css"
import { Sun, Cloud, CloudFog, CloudRain, Zap, CloudDrizzle, Snowflake,  } from 'lucide-react';
import { formatTime, formatDate } from '../utils/timeFormat';

export const HourlyForecast = ({weatherForecastData}) => {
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
            return CloudFog;
        }
    };  


    return (
        <div className="hourly-forecast">
            <h2 className="hourly-forecast-title">Pronóstico por Horas</h2>
            <div className="hourly-forecast-scroll">
                <div className="hourly-forecast-container">
                {weatherForecastData?.list?.map((forecast, index) => {
                    const IconComponent = getWeatherIcon(forecast.weather[0].main);
                    return (
                    <div key={index} className="hourly-forecast-item">
                        <div className="hourly-forecast-date">{formatDate(forecast.dt_txt)}</div>
                        <span className="hourly-forecast-time">{formatTime(forecast.dt_txt)}</span>
                        <IconComponent className="hourly-forecast-icon" />
                        <span className="hourly-forecast-temp">{Math.round(forecast.main.temp)}°</span>
                        <span className="hourly-forecast-desc">{(forecast.weather[0].description).charAt(0).toUpperCase() + (forecast.weather[0].description).slice(1)}</span>
                    </div>
                    );
                })}
                </div>
            </div>
        </div>
    )
}
