"use client";

import { useEffect, useRef } from "react";
import styles from "./Header.module.css";

export default function Header() {
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let glow = 0;
        let rafId: number;

        const loopGlow = () => {
            glow = (glow + 0.04) % (2 * Math.PI);
            const intensity = (Math.sin(glow) + 1) / 2;
            if (dotRef.current) {
                dotRef.current.style.boxShadow = `0 0 ${8 + intensity * 10}px rgba(34, 197, 94, ${0.6 + intensity * 0.3})`;
            }
            rafId = requestAnimationFrame(loopGlow);
        };

        rafId = requestAnimationFrame(loopGlow);
        return () => cancelAnimationFrame(rafId);
    }, []);

    return (
        <header className={styles.header}>
            <div className={styles.title}>
                <span>Unidad táctica</span>
                <h1>EVE CORE</h1>
            </div>
            <div className={styles.status}>
                <div ref={dotRef} className={styles.statusDot}></div>
                <div className={styles.statusTag}>GAME BUILD 0.9.2</div>
            </div>
        </header>
    );
}
