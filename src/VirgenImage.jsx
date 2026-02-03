import React, { useState, useRef, useEffect } from 'react';
import { RotateCw } from 'lucide-react';

const IMAGES = {
    front: {
        blue: "/images/azul 2.webp",
        pink: "/images/rosa 2.webp",
        violet: "/images/violeta 2.webp"
    },
    back: "/images/dorso 2.webp",
    left: "/images/lateral 2.webp",
    right: "/images/lateral 2.0.webp"
};

const VirgenImage = ({ humidity, loading }) => {
    const [rotation, setRotation] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const lastX = useRef(0);

    const getFrontImage = () => {
        if (humidity <= 45) return IMAGES.front.blue;
        if (humidity >= 80) return IMAGES.front.pink;
        return IMAGES.front.violet;
    };

    const handleStart = (clientX) => {
        setIsDragging(true);
        lastX.current = clientX;
    };

    const handleMove = (clientX) => {
        if (!isDragging) return;
        const delta = clientX - lastX.current;
        setRotation((prev) => prev + delta * 0.5);
        lastX.current = clientX;
    };

    const handleEnd = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        const handleWindowMove = (e) => handleMove(e.clientX);
        const handleWindowUp = () => handleEnd();
        const handleTouchMove = (e) => handleMove(e.touches[0].clientX);

        if (isDragging) {
            window.addEventListener('mousemove', handleWindowMove);
            window.addEventListener('mouseup', handleWindowUp);
            window.addEventListener('touchmove', handleTouchMove);
            window.addEventListener('touchend', handleWindowUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleWindowMove);
            window.removeEventListener('mouseup', handleWindowUp);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleWindowUp);
        };
    }, [isDragging]);

    return (
        <div
            className="perspective-container w-64 h-96 relative flex justify-center items-center cursor-grab active:cursor-grabbing select-none"
            onMouseDown={(e) => handleStart(e.clientX)}
            onTouchStart={(e) => handleStart(e.touches[0].clientX)}
            style={{ perspective: '1000px' }}
        >
            <div
                className="cube-3d relative w-40 h-80 transition-transform duration-100 ease-linear"
                style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${rotation}deg) ${loading ? 'scale(0.9)' : 'scale(1)'}`
                }}
            >
                {/* FRENTE */}
                <div
                    className="absolute inset-0 backface-hidden flex items-center justify-center bg-transparent"
                    style={{ transform: 'translateZ(25px)' }}
                >
                    <img
                        src={getFrontImage()}
                        alt="Frente"
                        className="h-full w-full object-contain drop-shadow-2xl pointer-events-none"
                    />
                </div>

                {/* DORSO */}
                <div
                    className="absolute inset-0 backface-hidden flex items-center justify-center bg-transparent"
                    style={{ transform: 'rotateY(180deg) translateZ(25px)' }}
                >
                    <img
                        src={IMAGES.back}
                        alt="Dorso"
                        className="h-full w-full object-contain drop-shadow-2xl pointer-events-none"
                    />
                </div>

                {/* Lateral Derecho */}
                <div
                    className="absolute top-0 bottom-0 flex items-center justify-center bg-transparent w-[50px] left-[55px]"
                    style={{ transform: 'rotateY(90deg) translateZ(60px)' }}
                >
                    <img src={IMAGES.right} alt="Lateral" className="h-full w-full object-fill opacity-95 brightness-95 pointer-events-none" />
                </div>

                {/* Lateral Izquierdo */}
                <div
                    className="absolute top-0 bottom-0 backface-hidden flex items-center justify-center bg-transparent w-[50px] left-[55px]"
                    style={{ transform: 'rotateY(-90deg) translateZ(60px)' }}
                >
                    <img src={IMAGES.left} alt="Lateral" className="h-full w-full object-fill opacity-95 brightness-95 pointer-events-none" />
                </div>
            </div>

            <div className="absolute bottom-[-20px] flex items-center gap-2 text-white/70 text-xs uppercase tracking-widest animate-pulse pointer-events-none">
                <RotateCw className="w-4 h-4" />
                Gírala
            </div>
        </div>
    );
};

export default VirgenImage;
