# 🗺️ Walkthrough del Código

Este documento describe la estructura y funcionamiento del proyecto "Cosito de la Virgen".

## 📂 Estructura de Archivos

- **src/App.jsx**: Componente principal. Maneja el estado global (clima, ubicación, frases), la lógica de geolocalización y la estructura general de la UI (Navbar, Buscador, Footer).
- **src/Virgen3D.jsx**: Wrapper que decide si mostrar el modelo 3D (`VirgenModel`) o una imagen estática (`VirgenImage`) en caso de error o carga.
- **src/VirgenModel.jsx**: Componente clave que renderiza el modelo GLB usando `<model-viewer>`. Contiene la lógica `getColor(humidity)` que cambia el material del modelo según la humedad.
- **src/Background.jsx**: Maneja el fondo animado (video) o gradiente según el clima.
- **public/models/**: Contiene los archivos `.glb` (modelo 3D).
- **public/images/**: Contiene texturas (cara) e imágenes de fallback.

## 🧠 Lógica Principal

### Cambio de Color (VirgenModel.jsx)
El color se aplica modificando el `pbrMetallicRoughness` del material del modelo 3D.
- **Seco (<45%)**: Se aplica un color base Azul.
- **Húmedo (>80%)**: Se aplica un color base Rosa.
- **Intermedio**: Se aplica un color base Violeta.

### API de Clima (App.jsx)
Se utiliza `Open-Meteo` para obtener datos sin necesidad de API Key.
1. `navigator.geolocation` obtiene lat/lon del usuario.
2. `axios.get` consulta la API de Open-Meteo.
3. Se actualizan los estados `temp`, `humidity`, `weatherCode`.

## 🎨 Estilos
Se utiliza **TailwindCSS** para todo el estilizado, con clases de utilidad para layouts, tipografía y efectos (blur, sombras).
