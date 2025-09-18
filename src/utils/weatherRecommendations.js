import { MapPin, Clock, Thermometer, Users, Sun, Snowflake, BookOpen, Landmark, Camera, Popcorn, ChefHat, BowArrow, Bubbles, Coffee, Flame, BookHeart } from 'lucide-react';

const weatherActivities = {
  sunny: [
      {
        title: 'Día de Playa',
        description: 'Perfecto para disfrutar del sol y el mar',
        temperature: '25-35°C',
        duration: '4-8 horas',
        difficulty: 'Fácil',
        reason: 'Sol radiante y temperatura ideal',
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bm55JTIwZGF5fGVufDF8fHx8MTc1NTY0ODQwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        icon: Sun,
      },
      {
        title: 'Picnic en el Parque',
        description: 'Día soleado ideal para comer al aire libre',
        temperature: '25-35°C',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        reason: 'Sol y temperatura perfecta',
        image: "https://images.unsplash.com/photo-1528163353686-48373b77425f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWNuaWMlMjBvdXRkb29yJTIwZmFtaWx5fGVufDF8fHx8MTc1NTY0ODQwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        icon: Users,
      },
      {
        title: 'Paseo en Bicicleta',
        description: 'Condiciones perfectas para ciclismo',
        temperature: '25-35°C',
        duration: '1-2 horas',
        difficulty: 'Moderado',
        reason: 'Viento suave y buena visibilidad',
        image: "https://images.unsplash.com/photo-1605271998276-db59cb8455bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwYmlrZSUyMG91dGRvb3J8ZW58MXx8fHwxNzU1NjQ4NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        icon: Clock,
      },
      {
        title: 'Caminata por la Ciudad',
        description: 'Explora nuevos lugares caminando',
        temperature: '25-35°C',
        duration: '1-3 horas',
        difficulty: 'Fácil',
        reason: 'Clima agradable para caminar',
        image: "https://plus.unsplash.com/premium_photo-1663088536688-4cb396a7f827?q=80&w=1146&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Thermometer,
      }
  ],

  cloudy: [
      {
        title: 'Visita a Museos',
        description: 'Día nublado perfecto para actividades culturales',
        temperature: '15-25°C',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        reason: 'Clima ideal para actividades interiores',
        image: "https://images.unsplash.com/photo-1513038630932-13873b1a7f29?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Landmark,
      },
      {
        title: 'Café y Lectura',
        description: 'Momento perfecto para hacer una pausa y relajarse',
        temperature: '15-25°C',
        duration: '1-3 horas',
        difficulty: 'Fácil',
        reason: 'Ambiente cómodo para leer',
        image: "https://plus.unsplash.com/premium_photo-1664006988924-16f386bcd40e?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: BookOpen,
      },
      {
        title: 'Caminata Ligera',
        description: 'Paseo cómodo sin sol intenso',
        temperature: '15-25°C',
        duration: '30-60 min',
        difficulty: 'Fácil',
        reason: 'Temperatura agradable para caminar',
        image: "https://images.unsplash.com/photo-1609284082175-eb10835d5a3d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: MapPin,
      },
      {
        title: 'Fotografía Urbana',
        description: 'Luz difusa perfecta para fotos',
        temperature: '15-25°C',
        duration: '1-2 horas',
        difficulty: 'Moderado',
        reason: 'Iluminación suave ideal',
        image: "https://plus.unsplash.com/premium_photo-1674389991678-0836ca77c7f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Camera,
      }
  ],

  rainy: [
      {
        title: 'Cine en Casa',
        description: 'Perfecto para pasar el rato con una maratón de películas',
        temperature: '10-20°C',
        duration: '2-6 horas',
        difficulty: 'Fácil',
        reason: 'Día ideal para quedarse en casa',
        image: "https://images.unsplash.com/photo-1571973966231-2cc0eb61f6be?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Popcorn,
      },
      {
        title: 'Cocinar',
        description: 'Momento perfecto para experimentar esa receta guardada',
        temperature: '10-20°C',
        duration: '1-3 horas',
        difficulty: 'Moderado',
        reason: 'Ambiente acogedor para cocinar',
        image: "https://images.unsplash.com/photo-1653233797467-1a528819fd4f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: ChefHat,      
      },
      {
        title: 'Juegos de Mesa',
        description: 'Diversión en casa con familia o amigos',
        temperature: '10-20°C',
        duration: '1-4 horas',
        difficulty: 'Fácil',
        reason: 'Entretenimiento perfecto para un día lluvioso',
        image: 'https://images.unsplash.com/photo-1549056572-75914d5d5fd4?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        icon: BowArrow,
      },
      {
        title: 'Spa en Casa',
        description: 'Relajación y cuidado personal',
        temperature: '10-20°C',
        duration: '1-2 horas',
        difficulty: 'Fácil',
        reason: 'Ambiente perfecto para relajarse',
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBob21lfGVufDF8fHx8MTc1NTY0ODQwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        icon: Bubbles,
      }
  ],

  cold: [
      {
        title: 'Deportes de Invierno',
        description: 'Esquí, snowboard o patinaje',
        temperature: '-5 a 5°C',
        duration: '2-6 horas',
        difficulty: 'Difícil',
        reason: 'Condiciones perfectas para deportes de invierno',
        image: "https://plus.unsplash.com/premium_photo-1664300626678-f2a2ffa770d0?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Snowflake,
      },
      {
        title: 'Chocolate Caliente',
        description: 'Bebida perfecta para el frío',
        temperature: '-5 a 5°C',
        duration: '30-60 min',
        difficulty: 'Fácil',
        reason: 'Disfruta de una bebida caliente con un amigo',
        image: "https://images.unsplash.com/photo-1637572815755-c4b80092dce1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Coffee,
      },
      {
        title: 'Fogata Interior',
        description: 'Ambiente cálido y acogedor',
        temperature: '-5 a 5°C',
        duration: '2-4 horas',
        difficulty: 'Fácil',
        reason: 'Calor y ambiente relajante',
        image: "https://images.unsplash.com/photo-1586299576722-e14abcdcfcb3?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: Flame,      
      },
      {
        title: 'Lectura con Manta',
        description: 'Momento perfecto para leer',
        temperature: '-5 a 5°C',
        duration: '1-3 horas',
        difficulty: 'Fácil',
        reason: 'Ambiente perfecto para concentrarse',
        image: "https://images.unsplash.com/photo-1548191194-b3d4f051fd7d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        icon: BookHeart,
      }
  ],
};

export const getWeatherType = (temperature, description) => {
  const temp = temperature;
  const desc = description.toLowerCase();
  
  if (desc.includes('nieve') || desc.includes('snow') || desc.includes('aguanieve') || temp < 5) {
    return 'cold';
  }
  
  if (desc.includes('lluvia') || desc.includes('rain') || desc.includes('chubasco') || 
      desc.includes('tormenta') || desc.includes('thunderstorm') || desc.includes('granizada') ||
      desc.includes('llovizna') || desc.includes('drizzle')
    ) {
    return 'rainy';
  }
  
  if (desc.includes('despejado') || desc.includes('clear') || desc.includes('claro')) {
    return 'sunny';
  }
  
  // Uso Cloudy como Default porque es el que tiene más palabras relacionadas
  return 'cloudy';
};

export const getWeatherRecommendations = (weatherData) => {
  if (!weatherData || !weatherData.main || !weatherData.weather) {
    return weatherActivities.sunny; // Actividades por defecto
  }

  const temperature = weatherData.main.temp;
  const description = weatherData.weather[0].description;
  const weatherType = getWeatherType(temperature, description);
  
  return weatherActivities[weatherType] || weatherActivities.sunny;
}

// Función para formatear la temperatura en el formato de actividades
export const formatTemperatureForActivity = (temperature) => {
  const temp = Math.round(temperature);
  if (temp < 0) return `${temp}°C`;
  if (temp < 10) return `0-10°C`;
  if (temp < 20) return `10-20°C`;
  if (temp < 30) return `20-30°C`;
  return `30+°C`;
};