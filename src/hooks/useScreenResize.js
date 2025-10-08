import { useEffect } from "react";

export default function useScreenResize(callback) {
    useEffect(() => {
        callback();

        window.addEventListener('resize', callback);
        return () => window.removeEventListener('resize', callback);
    }, [callback]);
}