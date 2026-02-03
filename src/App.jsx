import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CloudRain, Sun, Menu, Search, Heart, MapPin, Loader2 } from 'lucide-react';
import Virgen3D from './Virgen3D';
import Background from './Background';
import SideMenu from './SideMenu';
import clsx from 'clsx';

// --- SERVICIOS API ---

const getWeatherData = async (lat, lon) => {
  try {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'temperature_2m,relative_humidity_2m,weather_code,precipitation_probability',
        timezone: 'auto'
      }
    });
    console.log("📡 API Response:", response.data);
    return response.data.current;
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
};

const searchLocation = async (query) => {
  try {
    const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: {
        name: query,
        count: 5,
        language: 'es',
        format: 'json'
      }
    });
    return response.data.results || [];
  } catch (error) {
    console.error("Error searching location:", error);
    return [];
  }
};

// --- CONFIGURACIÓN DE FRASES DE OFRENDA ---
const OFFERING_PHRASES = [
  "Ofrenda anti-lluvia 🚫🌧️",
  "Para que salga el sol ☀️",
  "Prendé una vela virtual 🕯️",
  "Activá el milagro acá ✨",
  "Ponele una ficha al buen clima 🪙",
  "Ayudá a espantar las nubes 💨",
  "Para el barniz de la Virgen 🎨",
  "Para pagar la luz del servidor 🔌",
  "Colaborá con la estampita 🙏",
  "Para las pilas del cosito 🔋",
  "Mantené vivo el souvenir ❤️"
];

const MP_LINK = import.meta.env.VITE_MP_LINK || "https://link.mercadopago.com.ar/tu_link";

// --- APP PRINCIPAL ---

export default function App() {
  const [loading, setLoading] = useState(false);
  const [locationName, setLocationName] = useState("Cargando ubicación...");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Estado para la frase aleatoria
  const [offeringPhrase, setOfferingPhrase] = useState("Dejar Ofrenda");
  const [autoRotate, setAutoRotate] = useState(true);

  /* Valores por defecto restaurados */
  const [weatherData, setWeatherData] = useState({
    humidity: 50,
    temp: 20,
    weatherCode: 0,
    precipProb: 0
  });

  // Selección de frase basada en humedad
  useEffect(() => {
    if (weatherData.humidity > 80) {
      setOfferingPhrase("Ofrenda anti-lluvia 🚫🌧️");
    } else if (offeringPhrase === "Ofrenda anti-lluvia 🚫🌧️" || offeringPhrase === "Dejar Ofrenda") {
      // Solo cambiar si viene de lluvia o es la frase inicial
      const randomPhrase = OFFERING_PHRASES[Math.floor(Math.random() * OFFERING_PHRASES.length)];
      setOfferingPhrase(randomPhrase);
    }
  }, [weatherData.humidity]);


  // Cargar ubicación inicial
  useEffect(() => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          // Obtener nombre de la ciudad (reversa geocodificación aproximada o usar coordenadas)
          // Open-Meteo no tiene reverse geocoding simple en la free tier paramétrica directa, 
          // usaremos las coordenadas par el clima y mostraremos "Tu Ubicación" o intentaremos buscar.
          // Para visualización bonita, seteamos "Mi Ubicación" inicialmente.

          console.log("📍 Ubicación obtenida:", latitude, longitude);
          setLocationName("Mi Ubicación actual");

          const data = await getWeatherData(latitude, longitude);
          if (data) {
            console.log("🌤️ Clima actualizado (Geo):", data);
            setWeatherData({
              humidity: data.relative_humidity_2m,
              temp: data.temperature_2m,
              weatherCode: data.weather_code,
              precipProb: data.precipitation_probability || 0
            });
          }
          setLoading(false);
        },
        (error) => {
          console.error("❌ Error obteniendo ubicación:", error);
          setLocationName("Buenos Aires (Default)");
          fetchWeatherForLocation(-34.6037, -58.3816);
        },
        { timeout: 5000, enableHighAccuracy: false } // Timeout de 5s para evitar bloqueo
      );
    } else {
      setLocationName("Ubicación no soportada");
      setLoading(false);
    }
  }, []);

  const fetchWeatherForLocation = async (lat, lon, name) => {
    setLoading(true);
    if (name) setLocationName(name);

    console.log("🔍 Buscando clima para:", name || "Coords", lat, lon);
    const data = await getWeatherData(lat, lon);
    if (data) {
      console.log("✅ Datos recibidos para ubicación:", data);
      setWeatherData({
        humidity: data.relative_humidity_2m,
        temp: data.temperature_2m,
        weatherCode: data.weather_code,
        precipProb: data.precipitation_probability || 0
      });
    }
    setLoading(false);
    setShowResults(false);
    setSearchQuery("");
  };

  const handleSearchChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 2) {
      const results = await searchLocation(query);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-white relative overflow-hidden flex flex-col items-center">

      {/* MENU LATERAL */}
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Background weatherCode={weatherData.weatherCode} humidity={weatherData.humidity} />

      {/* NAVBAR */}
      <nav className="w-full p-4 flex justify-between items-center max-w-2xl z-20 gap-2">
        <div className="font-bold text-lg tracking-tighter flex items-center gap-2 text-white drop-shadow-md">
          <Menu
            className="w-6 h-6 hover:text-purple-300 transition-colors cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
          <span className="hidden sm:inline tracking-widest cursor-default">COSITO DE LA VIRGEN</span>
          <span className="sm:hidden cursor-default text-xs font-bold tracking-tight">Cosito de la Virgen</span>
        </div>

        <a
          href={MP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#009EE3] hover:bg-[#008ED0] text-white px-4 py-2 rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95 text-xs sm:text-sm border border-white/20 whitespace-nowrap animate-wiggle-interval"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>{offeringPhrase}</span>
        </a>
      </nav>

      {/* BUSCADOR */}
      <div className="w-full max-w-sm px-4 mt-2 z-30 relative mb-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={locationName}
            className="w-full py-2.5 px-5 pr-10 rounded-full bg-black/30 backdrop-blur-md border border-white/20 shadow-lg text-center font-medium focus:ring-2 focus:ring-purple-400 outline-none placeholder-white/70 text-white transition-all focus:bg-black/50"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 pointer-events-none">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          </div>
        </div>

        {/* Resultados de búsqueda */}
        {showResults && searchResults.length > 0 && (
          <ul className="absolute top-full left-0 right-0 mt-2 bg-black/80 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl overflow-hidden z-50 animate-fade-in-up mx-4">
            {searchResults.map((result) => (
              <li
                key={result.id}
                onClick={() => fetchWeatherForLocation(result.latitude, result.longitude, `${result.name}, ${result.admin1 || ''} ${result.country_code}`)}
                className="px-4 py-3 hover:bg-white/20 cursor-pointer flex items-center gap-3 transition-colors border-b border-white/5 last:border-0"
              >
                <MapPin className="w-4 h-4 text-purple-400" />
                <div className="text-left">
                  <span className="font-bold text-sm block">{result.name}</span>
                  <span className="text-xs text-white/50">{result.admin1}, {result.country}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col items-center justify-start w-full relative z-10 perspective-1000 pt-4">

        {/* COMPONENTE VIRGEN 3D */}
        <div className="relative z-20 transition-transform duration-500 hover:scale-105">
          {/* Halo de luz mística behind */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/20 blur-[80px] rounded-full pointer-events-none" />
          <Virgen3D humidity={weatherData.humidity} loading={loading} autoRotate={autoRotate} />

          {/* BOTÓN ROTACIÓN */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="absolute bottom-4 right-4 bg-black/40 hover:bg-black/60 backdrop-blur-md p-2 rounded-full border border-white/20 transition-all active:scale-90 z-30"
            title={autoRotate ? "Desactivar rotación" : "Activar rotación"}
          >
            <Loader2 className={clsx("w-5 h-5 text-white/80", autoRotate && "animate-spin-slow")} />
          </button>
        </div>

        <div className="text-center w-full px-6 animate-fade-in-up z-20 select-none mt-6">
          <h2 key={weatherData.temp} className="text-3xl font-black text-white tracking-tight flex items-center justify-center gap-2 drop-shadow-lg pointer-events-none" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            {Math.round(weatherData.temp)}°C
            {weatherData.weatherCode > 50 ? <CloudRain className="w-6 h-6 text-blue-300" /> : <Sun className="w-6 h-6 text-yellow-300" />}
          </h2>
          <p className="text-sm font-medium text-white/80 uppercase tracking-widest mt-1 mb-4 drop-shadow-md pointer-events-none">
            {locationName}
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto pointer-events-none">
            <div key={weatherData.humidity} className="bg-black/30 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/10">
              <p className="text-[10px] uppercase tracking-widest font-bold text-white/60">Humedad</p>
              <p className="text-2xl font-bold tracking-tight text-white">{weatherData.humidity}%</p>
            </div>
            <div key={weatherData.precipProb} className="bg-black/30 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/10">
              <p className="text-[10px] uppercase tracking-widest font-bold text-white/60">Lluvia</p>
              <p className="text-2xl font-bold tracking-tight text-blue-300">{weatherData.precipProb}%</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer minimalista */}
      <footer className="w-full p-4 z-10 text-center text-[10px] text-white/40 uppercase tracking-widest">
        Powered by Andres
      </footer>

    </div>
  );
}
