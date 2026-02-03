import React, { useEffect, useState, useRef } from 'react';

// Videos de fondo para diferentes condiciones climáticas
const WEATHER_VIDEOS = {
    clear: {
        mp4: '/videos/blue sky clouds timelapse.mp4',
        fallback: 'linear-gradient(to bottom, #87CEEB 0%, #E0F6FF 100%)'
    },
    cloudy: {
        mp4: '/videos/overcast cloudy sky.mp4',
        fallback: 'linear-gradient(to bottom, #778899 0%, #B0C4DE 100%)'
    },
    rain: {
        mp4: '/videos/rain falling window.mp4',
        fallback: 'linear-gradient(to bottom, #2F4F4F 0%, #696969 100%)'
    },
    storm: {
        mp4: '/videos/dark storm clouds lightning.mp4',
        fallback: 'linear-gradient(to bottom, #1a1a1a 0%, #4a4a4a 100%)'
    },
    fog: {
        mp4: '/videos/fog mist morning.mp4',
        fallback: 'linear-gradient(to bottom, #D3D3D3 0%, #F5F5F5 100%)'
    }
};

const Background = ({ weatherCode, humidity }) => {
    const [currentWeather, setCurrentWeather] = useState('clear');
    const [videoError, setVideoError] = useState(false);
    const videoRef = useRef(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Mapeo de weather codes a estados de video
    const getWeatherState = (code, hum) => {
        // Open-Meteo weather codes
        if (code >= 95) return 'storm';           // Tormenta
        if (code >= 80 && code <= 82) return 'rain';  // Lluvia intensa
        if (code >= 61 && code <= 67) return 'rain';  // Lluvia moderada
        if (code >= 51 && code <= 57) return 'rain';  // Llovizna
        if (code === 45 || code === 48) return 'fog'; // Niebla
        if (code >= 2 && code <= 3) return 'cloudy';  // Nublado
        if (code === 0 || code === 1) return 'clear'; // Despejado

        // Fallback basado en humedad
        if (hum > 80) return 'rain';
        if (hum > 60) return 'cloudy';
        return 'clear';
    };

    useEffect(() => {
        const newWeather = getWeatherState(weatherCode, humidity);

        if (newWeather !== currentWeather) {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrentWeather(newWeather);
                setVideoError(false);
                setIsTransitioning(false);
            }, 300);
        }
    }, [weatherCode, humidity, currentWeather]);

    useEffect(() => {
        // Forzar reproducción del video cuando esté listo
        if (videoRef.current && !videoError) {
            videoRef.current.play().catch(err => {
                console.warn('Auto-play bloqueado:', err);
            });
        }
    }, [currentWeather, videoError]);

    const handleVideoError = (e) => {
        console.warn('Error cargando video:', currentVideo.mp4, e);
        setVideoError(true);
    };

    const handleVideoLoaded = () => {
        console.log('Video cargado exitosamente:', currentVideo.mp4);
        setVideoError(false);
    };

    const currentVideo = WEATHER_VIDEOS[currentWeather];

    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
            {!videoError ? (
                <video
                    ref={videoRef}
                    key={currentWeather}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={handleVideoError}
                    onLoadedData={handleVideoLoaded}
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'
                        }`}
                    src={currentVideo.mp4}
                />
            ) : (
                <div
                    className="absolute top-0 left-0 w-full h-full transition-all duration-1000"
                    style={{ background: currentVideo.fallback }}
                />
            )}

            {/* Overlay sutil para mejorar legibilidad */}
            <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
        </div>
    );
};

export default Background;
