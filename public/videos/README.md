# Videos de Fondo para Cosito de la Virgen

## 📥 Cómo Obtener los Videos

### Opción 1: Pexels (Recomendado)
1. Ve a [Pexels Videos](https://www.pexels.com/videos/)
2. Busca los siguientes términos:
   - **Despejado**: "blue sky clouds timelapse"
   - **Nublado**: "overcast cloudy sky"
   - **Lluvia**: "rain falling window" o "rain drops"
   - **Tormenta**: "dark storm clouds lightning"
   - **Niebla**: "fog mist morning"

### Opción 2: Pixabay
1. Ve a [Pixabay Videos](https://pixabay.com/videos/)
2. Usa los mismos términos de búsqueda
3. Filtra por "HD" o "Full HD"

## 🎬 Especificaciones de Video

- **Resolución**: 1920x1080 (Full HD)
- **Duración**: 10-15 segundos
- **Formato**: MP4 (H.264) y WebM (VP9)
- **Tamaño objetivo**: 2-4 MB por video
- **FPS**: 30fps

## 🛠️ Optimización de Videos

### Usando FFmpeg (Recomendado)

```bash
# Convertir a WebM optimizado
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 1M -c:a libopus -b:a 64k -vf scale=1920:1080 output.webm

# Convertir a MP4 optimizado
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 28 -vf scale=1920:1080 -c:a aac -b:a 64k output.mp4
```

### Usando Herramientas Online
- [CloudConvert](https://cloudconvert.com/) - Conversión de formatos
- [Clideo](https://clideo.com/compress-video) - Compresión de video

## 📁 Estructura de Archivos

Coloca los videos optimizados en `public/videos/` con estos nombres:

```
public/videos/
├── clear-sky.webm
├── clear-sky.mp4
├── cloudy.webm
├── cloudy.mp4
├── rain.webm
├── rain.mp4
├── storm.webm
├── storm.mp4
├── fog.webm
└── fog.mp4
```

## 🔄 Actualizar las Rutas en el Código

Una vez que tengas los videos, actualiza `src/Background.jsx`:

```javascript
const WEATHER_VIDEOS = {
    clear: {
        webm: '/videos/clear-sky.webm',
        mp4: '/videos/clear-sky.mp4',
        fallback: 'linear-gradient(to bottom, #87CEEB 0%, #E0F6FF 100%)'
    },
    cloudy: {
        webm: '/videos/cloudy.webm',
        mp4: '/videos/cloudy.mp4',
        fallback: 'linear-gradient(to bottom, #778899 0%, #B0C4DE 100%)'
    },
    // ... resto de los videos
};
```

## ✅ Verificación

1. Abre la app en `http://localhost:5173/`
2. Busca diferentes ciudades con diferentes climas
3. Verifica que los videos cambian suavemente
4. Comprueba que el loop es perfecto (sin cortes)

## 🎨 Tips para Mejores Resultados

- **Loop Perfecto**: Busca videos que ya sean loops o edítalos para que el final coincida con el inicio
- **Colores Consistentes**: Elige videos con paletas de colores similares para transiciones más suaves
- **Sin Texto**: Evita videos con watermarks o texto
- **Movimiento Sutil**: Videos con movimiento lento funcionan mejor como fondo
