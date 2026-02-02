import { useState, useEffect, useCallback } from 'react';

export default function useShake(onShake, threshold = 15) {
    const [permissionGranted, setPermissionGranted] = useState(false);

    const requestPermission = useCallback(async () => {
        if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
            try {
                const response = await DeviceMotionEvent.requestPermission();
                if (response === 'granted') {
                    setPermissionGranted(true);
                } else {
                    console.warn('Device motion permission denied');
                }
            } catch (e) {
                console.error(e);
            }
        } else {
            // Non-iOS 13+ devices typically don't need permission or support it implicitly
            setPermissionGranted(true);
        }
    }, []);

    useEffect(() => {
        if (!permissionGranted) return;

        let lastX = 0, lastY = 0, lastZ = 0;
        let lastTime = 0;

        const handleMotion = (e) => {
            const current = e.accelerationIncludingGravity;
            if (!current) return;

            const currentTime = Date.now();
            if ((currentTime - lastTime) > 100) {
                const diffTime = currentTime - lastTime;
                lastTime = currentTime;

                const speed = Math.abs(current.x + current.y + current.z - lastX - lastY - lastZ) / diffTime * 10000;

                if (speed > threshold) {
                    onShake();
                }

                lastX = current.x;
                lastY = current.y;
                lastZ = current.z;
            }
        };

        window.addEventListener('devicemotion', handleMotion);
        return () => window.removeEventListener('devicemotion', handleMotion);
    }, [onShake, threshold, permissionGranted]);

    return { requestPermission, permissionGranted, isSupported: typeof window !== 'undefined' && 'DeviceMotionEvent' in window };
}
