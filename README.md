# 🌦️ Cosito de la Virgen - Clima App

Una aplicación web interactiva que muestra el clima actual visualizado a través de una estatua de la Virgen María en 3D que cambia de color según la humedad.

## 🚀 Características

- **Visualización 3D**: Modelo interactivo de la Virgen que puedes rotar.
- **Cambio de Color Dinámico**: El color del manto cambia según la humedad:
  - 🔵 **Azul**: Clima seco (Humedad <= 45%)
  - 🟣 **Violeta**: Clima variable
  - 🌸 **Rosa**: Clima húmedo / Lluvia (Humedad >= 80%)
- **Datos en Tiempo Real**: Utiliza la API de Open-Meteo para obtener temperatura, humedad y probabilidad de precipitación.
- **Geolocalización**: Detecta tu ubicación automáticamente o permite buscar cualquier ciudad del mundo.
- **Ofrendas Virtuales**: Frases divertidas y aleatorias estilo "estampita".

## 🛠️ Tecnologías

- **React 19**
- **Vite**
- **TailwindCSS**
- **Google Model Viewer** (@google/model-viewer)
- **Axios** (para peticiones API)
- **Lucide React** (iconos)

## 🏃‍♂️ Cómo ejecutar

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Abrir en el navegador:
   http://localhost:5173

