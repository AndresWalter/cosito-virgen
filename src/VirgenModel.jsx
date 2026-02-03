import React, { useEffect, useRef, useState } from 'react';
import '@google/model-viewer';

const VirgenModel = ({ humidity, loading, autoRotate, onError }) => {
    const modelViewerRef = useRef(null);
    const [modelLoaded, setModelLoaded] = useState(false);

    // Colores MUY INTENSOS según humedad (Azul -> Violeta -> Rosa)
    const getColor = (hum) => {
        if (hum <= 45) {
            // AZUL MUY INTENSO: Buen tiempo / Seco
            return [0.0, 0.4, 1.0, 1]; // Azul eléctrico
        } else if (hum >= 80) {
            // ROSA MUY INTENSO: Lluvia / Muy húmedo
            return [1.0, 0.2, 0.5, 1]; // Rosa/Magenta intenso
        } else {
            // VIOLETA MUY INTENSO: Variable
            return [0.6, 0.2, 1.0, 1]; // Violeta brillante
        }
    };

    // Aplicar color al modelo
    const applyColor = () => {
        const modelViewer = modelViewerRef.current;
        if (!modelViewer || !modelViewer.model) {
            console.log('Modelo no listo todavía');
            return;
        }

        const color = getColor(humidity);
        const materials = modelViewer.model.materials;

        if (materials && materials.length > 0) {
            materials.forEach((material, index) => {
                if (material.pbrMetallicRoughness) {
                    material.pbrMetallicRoughness.setBaseColorFactor(color);
                    material.pbrMetallicRoughness.setRoughnessFactor(0.2);
                    material.pbrMetallicRoughness.setMetallicFactor(0.0);
                }
            });
            console.log('✅ Color aplicado:', color, 'Humedad:', humidity);
        }
    };

    // Configurar eventos cuando el componente se monta
    useEffect(() => {
        const modelViewer = modelViewerRef.current;
        if (!modelViewer) return;

        const handleLoad = () => {
            console.log('✅ Modelo 3D cargado correctamente');
            setModelLoaded(true);
            // Aplicar color inicial
            setTimeout(() => applyColor(), 100);
        };

        const handleError = (e) => {
            console.warn("❌ Error cargando modelo 3D:", e);
            if (onError) onError();
        };

        // Agregar event listeners
        modelViewer.addEventListener('load', handleLoad);
        modelViewer.addEventListener('error', handleError);

        // Si el modelo ya está cargado
        if (modelViewer.model) {
            handleLoad();
        }

        return () => {
            modelViewer.removeEventListener('load', handleLoad);
            modelViewer.removeEventListener('error', handleError);
        };
    }, []);

    // Aplicar color cuando cambia la humedad
    useEffect(() => {
        if (modelLoaded) {
            applyColor();
        }
    }, [humidity, modelLoaded]);

    return (
        <div className={`w-64 h-96 relative flex justify-center items-center transition-opacity duration-500 ${loading ? 'opacity-50' : 'opacity-100'}`}>
            <model-viewer
                ref={modelViewerRef}
                src="/models/object_0.glb"
                alt="Virgen del Clima 3D"
                auto-rotate={autoRotate ? "" : undefined}
                camera-controls
                shadow-intensity="1"
                disable-zoom
                rotation-per-second="30deg"
                style={{ width: '100%', height: '100%' }}
            >

            </model-viewer>

            <style dangerouslySetInnerHTML={{
                __html: `
                model-viewer::part(default-progress-bar) {
                    display: none;
                }
                model-viewer [slot^="hotspot"] {
                    display: block;
                    position: absolute;
                }
                model-viewer [slot^="hotspot"]:not([data-visible]) {
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.3s ease;
                }
                model-viewer [slot^="hotspot"][data-visible] {
                    opacity: 1;
                    transition: opacity 0.3s ease;
                }
            `}} />
        </div>
    );
};

export default VirgenModel;
