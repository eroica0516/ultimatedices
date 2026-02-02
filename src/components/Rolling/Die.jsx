import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { clsx } from 'clsx';

const getRandomValue = (data) => {
    if (data.type === 'range') {
        const { min, max } = data.config;
        return Math.floor(Math.random() * (max - min + 1)) + min;
    } else {
        const { items } = data.config;
        if (!items || items.length === 0) return '?';
        return items[Math.floor(Math.random() * items.length)];
    }
};

export default function Die({ data, value, isRolling, index }) {
    // Generate random values for the other 5 faces
    // We regenerate these when rolling starts so they look different each time
    const faces = useMemo(() => {
        return Array(5).fill(0).map(() => getRandomValue(data));
    }, [data, isRolling]);

    // Random rotation axis for the rolling animation to make it look organic
    const randomRotate = useMemo(() => ({
        x: (Math.random() < 0.5 ? 1 : -1) * 360 * (2 + Math.random()),
        y: (Math.random() < 0.5 ? 1 : -1) * 360 * (2 + Math.random()),
        z: (Math.random() < 0.5 ? 1 : -1) * 360 * (2 + Math.random())
    }), [isRolling]);

    // Random landing position (within the box range)
    // Box is roughly 300x300.
    const landingPos = useMemo(() => ({
        x: (Math.random() - 0.5) * 150, // -75 to 75
        y: (Math.random() - 0.5) * 150  // -75 to 75
    }), [isRolling]);

    // Font size helper
    const getFontSize = (val) => {
        const str = String(val);
        if (str.length > 8) return '1rem';
        if (str.length > 4) return '1.5rem';
        if (str.length <= 1) return '2.5rem'; // 4xl
        if (str.length <= 2) return '2rem';   // 3xl
        if (str.length <= 4) return '1.5rem'; // 2xl
        return '1rem'; // base
    };

    // Helper function to convert hex to RGB for glow effect
    const hexToRgb = (hex) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 255, g: 255, b: 255 };
    };

    const rgb = hexToRgb(data.color);
    const glowColor = `${rgb.r}, ${rgb.g}, ${rgb.b}`;

    // Type Check
    const isTextType = data.type === 'series-text';

    if (isTextType) {
        return (
            <div
                className="text-generator-card relative justify-center"
                style={{
                    boxShadow: `0 0 20px rgba(${glowColor}, 0.6), 0 0 40px rgba(${glowColor}, 0.4), 0 0 60px rgba(${glowColor}, 0.2)`,
                    border: `2px solid rgba(${glowColor}, 0.8)`,
                    backgroundColor: data.color
                }}
            >
                {/* Label removed as requested */}

                {/* Reel Window */}
                <div className="relative h-full w-full overflow-hidden mask-fade-y flex items-center justify-center">
                    {isRolling ? (
                        <motion.div
                            className="flex flex-col items-center gap-4 py-2"
                            animate={{ y: [0, -500] }}
                            transition={{ duration: 0.2, repeat: Infinity, ease: "linear" }}
                        >
                            {/* Repeat items to create a seamless loop effect */}
                            {[...Array(10)].map((_, i) => (
                                <div key={i} className="text-3xl font-bold opacity-30 blur-[0.5px] text-white" style={{ fontFamily: 'Inter, system-ui, sans-serif', letterSpacing: '-0.02em' }}>
                                    {getRandomValue(data)}
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key={value}
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="font-bold text-white"
                            style={{
                                fontSize: getFontSize(value),
                                fontFamily: 'Inter, system-ui, sans-serif',
                                fontWeight: 700,
                                letterSpacing: '-0.03em',
                                textRendering: 'optimizeLegibility',
                                textShadow: `0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(${glowColor}, 0.6)`
                            }}
                        >
                            {value}
                        </motion.div>
                    )}
                </div>
            </div>
        );
    }

    // Default 3D Cube Render with Neon Glow
    return (
        <div className="dice-scene">
            <motion.div
                className="dice-cube"
                animate={isRolling ? {
                    rotateX: [0, randomRotate.x],
                    rotateY: [0, randomRotate.y],
                    rotateZ: [0, randomRotate.z],
                } : {
                    rotateX: 0,
                    rotateY: 0,
                    rotateZ: 0
                }}
                transition={isRolling ? {
                    duration: 0.5,
                    repeat: Infinity,
                    ease: "linear",
                } : {
                    type: "spring",
                    stiffness: 60,
                    damping: 10
                }}
                style={{
                    filter: `drop-shadow(0 0 20px rgba(${glowColor}, 0.6)) drop-shadow(0 0 40px rgba(${glowColor}, 0.4))`
                }}
            >
                {/* Front Face - Result */}
                <div
                    className="dice-face face-front"
                    style={{
                        backgroundColor: data.color,
                        boxShadow: `inset 0 0 20px rgba(${glowColor}, 0.3), 0 0 30px rgba(${glowColor}, 0.5)`,
                        border: `2px solid rgba(${glowColor}, 0.8)`
                    }}
                >
                    <span style={{
                        fontSize: getFontSize(value === '?' ? '?' : value),
                        textShadow: `0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(${glowColor}, 0.6)`
                    }}>
                        {value === '?' ? '?' : value}
                    </span>
                </div>

                {/* Other Faces */}
                <div className="dice-face face-back" style={{ backgroundColor: data.color }}>
                    <span style={{ fontSize: getFontSize(faces[0]) }}>{faces[0]}</span>
                </div>
                <div className="dice-face face-right" style={{ backgroundColor: data.color }}>
                    <span style={{ fontSize: getFontSize(faces[1]) }}>{faces[1]}</span>
                </div>
                <div className="dice-face face-left" style={{ backgroundColor: data.color }}>
                    <span style={{ fontSize: getFontSize(faces[2]) }}>{faces[2]}</span>
                </div>
                <div className="dice-face face-top" style={{ backgroundColor: data.color }}>
                    <span style={{ fontSize: getFontSize(faces[3]) }}>{faces[3]}</span>
                </div>
                <div className="dice-face face-bottom" style={{ backgroundColor: data.color }}>
                    <span style={{ fontSize: getFontSize(faces[4]) }}>{faces[4]}</span>
                </div>
            </motion.div>
        </div>
    );
}
