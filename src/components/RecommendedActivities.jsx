import React from 'react'
import './RecommendedActivities.css'
import { Thermometer, Clock } from 'lucide-react'
import { getWeatherRecommendations } from '../utils/weatherRecommendations'

export const RecommendedActivities = ({ weatherData }) => {
    const activities = getWeatherRecommendations(weatherData);
    
  return (
    <div className="activities-section">
      <h2 className="activities-title">Actividades Recomendadas</h2>
      <div className="activities-grid">
        {activities.map((activity, index) => (
          <div key={index} className="activity-card">
            {/* Background image */}
            <div className="activity-card-bg">
              <img
                src={activity.image}
                alt={activity.title} 
              />
            </div>
            
            {/* Gradient overlay */}
            <div className={`activity-card-overlay ${activity.color}`}></div>
            
            {/* Content */}
            <div className="activity-card-content">
              <div className="activity-card-header">
                <activity.icon className="activity-card-icon" style={{color: activity.color}} />
                <h3 className="activity-card-title">{activity.title}</h3>
              </div>
              
              <p className="activity-card-description">{activity.description}</p>
              
              <div className="activity-card-details">
                <div className="activity-card-detail">
                  <Thermometer className="temp" />
                  <span className="activity-card-detail-text">
                    {weatherData?.main?.temp ? `${Math.round(weatherData.main.temp)}°C` : activity.temperature}
                  </span>
                </div>
                
                <div className="activity-card-detail">
                  <Clock className="clock" />
                  <span className="activity-card-detail-text secondary">{activity.duration}</span>
                </div>
                
                <div className="activity-card-footer">
                  <div className="activity-card-footer-content">
                    <span className="activity-card-difficulty">{activity.difficulty}</span>
                    <div className="activity-card-badge">
                      <span className="activity-card-badge-text">Recomendado</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <p className="activity-card-reason">{activity.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
