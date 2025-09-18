import { useEffect, useState } from 'react';

export const useWeather = (cityName) => {
  const [weatherData, setWeatherData] = useState({});
  const [weatherForecastData, setWeatherForecastData] = useState({});
  const [airPollutionData, setAirPollutionData] = useState({});
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setNotFound(false);

    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

    const query = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=es`;

    const numberOfForecast = 10;
    const queryForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=es&cnt=${numberOfForecast}`;

    try {
      const data = await obtainData(query);
      const dataForecast = await obtainData(queryForecast);

      if (data.cod == '404') {
        setNotFound(true);
        setLoading(false);
        return;
      }

      // Una vez que tenemos weatherData, obtenemos lat y lon para la API de Calidad del Aire
      if (data?.coord?.lat && data?.coord?.lon) {
        const lat = data.coord.lat;
        const lon = data.coord.lon;
        const queryAirPollution = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;

        const dataAirPollution = await obtainData(queryAirPollution);
        setAirPollutionData(dataAirPollution);
      }

      setWeatherData(data);
      setWeatherForecastData(dataForecast);
    } catch (error) {
      console.error('Error al obtener datos:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(); // Para que cargue la información la primera vez con el valor por defecto (Caracas)
  }, []);

  const obtainData = async (query) => {
    const respuesta = await fetch(query);
    const data = await respuesta.json();
    return data;
  };

  return {
    weatherData,
    weatherForecastData,
    airPollutionData,
    loading,
    notFound,
    fetchData,
  };
};
