import { useState } from 'react'
import './App.css'
import { SearchCity } from './components/SearchCity';
import { WeatherHeader } from './components/WeatherHeader';
import { WeatherDetails } from './components/WeatherDetails';
import { HourlyForecast } from './components/HourlyForecast';
import { RecommendedActivities } from './components/RecommendedActivities';
import { WeatherCards } from './components/WeatherCards';
import { LoadingComponent } from './components/LoadingComponent';
import { NotFoundComponent } from './components/NotFoundComponent';
import { formatUnixToCityTime } from './utils/timeFormat';
import { useWeather } from './hooks/useWeather';

function App() {
  const [cityName, setCityName] = useState("caracas");

  const handleInput = (e) => {
    e.preventDefault();
    setCityName(e.target.value);
  } 

  const handleSubmit = (e) => {
    e.preventDefault();
    if(cityName.length === 0){
      return;
    }
    fetchData();
  }
  
  const {weatherData, weatherForecastData, airPollutionData, fetchData, loading, notFound} = useWeather(cityName);

  return (
    <div className='weather-app'>
      <div className='container'>
      <SearchCity handleSubmit={handleSubmit} handleInput={handleInput} cityName={cityName} />

      {loading && <LoadingComponent />}

      {notFound && <NotFoundComponent />}

      {(weatherData.cod === 200) && !loading && !notFound && (
        <div>
          {/* Main weather header */}
          <WeatherHeader weatherData={weatherData} />

          {/* Weather details grid */}
          <div className="section">
            <h2 className="section-title">
              Detalles del Clima
            </h2>
            <WeatherDetails weatherData={weatherData} />
          </div>

          {/* Hourly forecast */}
          <div className="section">
            <HourlyForecast weatherForecastData={weatherForecastData} />
          </div>

          {/* Recommended activities */}
          <div className="section">
            <RecommendedActivities weatherData={weatherData} />
          </div>

          {/* Additional weather cards */}
          <div className='section'>
            <h2 className="section-title">
              Información Adicional
            </h2>
            <WeatherCards 
              weatherData={weatherData} 
              weatherForecastData={weatherForecastData} 
              airPollutionData={airPollutionData}
            />
          </div>

          {/* Footer */}
          <footer className="weather-footer">
            <p className="weather-footer-main">
              Datos del clima actualizados cada hora
            </p>
            <p className="weather-footer-update">
              Última actualización: {formatUnixToCityTime(weatherData.dt, weatherData.timezone)}
            </p>
            <p className="weather-footer-attribution">
              Coded with ❤️ by{' '}
              <a 
                href="https://github.com/JesusAlarconDev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="weather-footer-link"
              >
                Jesús Alarcón.
              </a>
            </p>
          </footer>

        </div>
      )}
      </div>
  </div>
  )
}

export default App
