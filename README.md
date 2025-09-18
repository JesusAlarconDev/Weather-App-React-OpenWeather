# ⛅ Weather App - React + Vite

Aplicación del clima con React y OpenWeather que muestra el clima actual con gran cantidad de detalles, pronóstico por horas, calidad del aire, actividades recomendadas de manera dinámica en función de las condiciones actuales, y más. Aprovecha de toda la información disponible de los 3 endpoints gratuitos que ofrece OpenWeather. UI moderna y responsive con enfoque en performance y accesibilidad.

## 🌐 Demo en Vivo

**¡Prueba la aplicación aquí!** 👉 [Ver Demo](https://weather-app-react-open-weather.vercel.app/)

## 🚀 Características

- **Clima actual por ciudad** (OpenWeather Current Weather API)
- **Pronóstico por horas** (OpenWeather 5 Day / 3 Hour Forecast)
- **Calidad del aire** por coordenadas (OpenWeather Air Pollution API)
- **Actividades recomendadas** Lo innovador, actividades dinámicas según las condiciones climáticas
- **Diseño responsive** Diseñado con Figma Make, con tarjetas y scroll horizontal donde aplica

## 🛠️ Tecnologías

- **React 19 + Vite 7**
- **JavaScript (ESNext)**
- **CSS3** modular por componente
- **Íconos**: lucide-react
- **APIs**: OpenWeather Current Weather API, OpenWeather Air Pollution API, OpenWeather 5 Day / 3 Hour Forecast API

## 📱 Responsive Design

- Adaptación móvil/tablet/desktop
- Carrusel de horas con **overflow-x: auto**
- Tipografía base ajustable desde `html { font-size }`

## 📝 Requisitos
- Node.js >= 18
- Cuenta/clave API en OpenWeather

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/JesusAlarconDev/weather-app.git
cd weather-app
```

2. Instala dependencias:
```bash
npm install
```

3. Configura variables de entorno (crea `.env`):
```bash
# Importante: en Vite las variables deben empezar con VITE_
VITE_OPENWEATHER_API_KEY=TU_API_KEY_AQUI
```

4. Ejecuta en desarrollo:
```bash
npm run dev
```

5. Compila para producción y previsualiza:
```bash
npm run build
npm run preview
```

## 📁 Estructura del Proyecto

```
weather-app/
├── index.html
├── src/
│   ├── components/
│   │   ├── WeatherHeader.jsx / .css
│   │   ├── SearchCity.jsx / .css
│   │   ├── WeatherDetails.jsx / .css
│   │   ├── HourlyForecast.jsx / .css
│   │   ├── RecommendedActivities.jsx / .css
│   │   └── WeatherCards.jsx / .css
│   ├── hooks/
│   │   └── useWeather.js
│   ├── utils/
│   │   ├── timeFormat.js
│   │   └── weatherRecommendations.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Características Técnicas

- **Hook personalizado** `useWeather`: maneja los 3 endpoints (clima, pronóstico, calidad del aire)
- **Render condicional**: loading, not-found y contenido exitoso
- **Recomendaciones dinámicas**: `weatherRecommendations.js` utiliza la descripción del clima y la temperatura para sugerir actividades, esta construido para ser escalado fácilmente.
- **Tarjetas dinámicas**: `WeatherCards.jsx` muestra información relevante como amanecer/atardecer, calidad del aire y nubosidad.

## 📸 Capturas de Pantalla

![Vista Desktop](public/images/app-screenshot.png)

## 🌟 Desafíos y Aprendizajes

- Consumo de APIs con OpenWeather
- Diseño responsive y organización de CSS por componente
- Buenas prácticas con variables de entorno en Vite
- Uso de custom hooks
- Utilidades para formatear fechas y manejar las recomendaciones dinámicas
- Como utilizar la información de la API para construir funciones que muestren esa información de manera más amigable para el usuario
- Y en general mucha información y aprendizaje sobre qué datos maneja una app del clima y sus valores 🌦️

## 📄 Licencia

MIT — Uso libre para fines educativos y demostrativos.

## 👨‍💻 Autor

**Jesús Alarcón Maldonado** — [GitHub](https://github.com/JesusAlarconDev)

## 📚 Créditos
- Datos: [OpenWeather](https://openweathermap.org/)
- Íconos: [lucide-react](https://lucide.dev/)
- Build: [Vite](https://vitejs.dev/)