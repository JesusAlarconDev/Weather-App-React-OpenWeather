import { useEffect, useRef, useState } from 'react';

export const useWeather = (cityName) => {
  const [weatherData, setWeatherData] = useState({});
  const [weatherForecastData, setWeatherForecastData] = useState({});
  const [airPollutionData, setAirPollutionData] = useState({});
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const controllerRef = useRef(null);

  const fetchData = async () => {
    setLoading(true);
    setNotFound(false);

    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

    const query = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=es`;

    const numberOfForecast = 10;
    const queryForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=es&cnt=${numberOfForecast}`;

    try {
      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      const controller = new AbortController();
      controllerRef.current = controller;
      const { signal } = controller;

      const data = await obtainData(query, signal);
      const dataForecast = await obtainData(queryForecast, signal);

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

        const dataAirPollution = await obtainData(queryAirPollution, signal);
        setAirPollutionData(dataAirPollution);
      }

      setWeatherData(data);
      setWeatherForecastData(dataForecast);
    } catch (error) {
      if (error?.name === 'AbortError') {
        return;
      }
      console.error('Error al obtener datos:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
      if (controllerRef.current?.signal?.aborted) {
        controllerRef.current = null;
      }
    }
  };

  useEffect(() => {
    fetchData(); // Para que cargue la información la primera vez con el valor por defecto (Caracas)

    return () => {
      if (controllerRef.current) {
        controllerRef.current.abort();
        controllerRef.current = null;
      }
    }
  }, []);

  const obtainData = async (query, signal) => {
    const respuesta = await fetch(query, { signal });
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
