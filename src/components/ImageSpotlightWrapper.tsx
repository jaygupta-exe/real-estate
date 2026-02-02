"use client";

import React, { useRef, useState, useEffect, ReactElement } from "react";
import { gsap } from "gsap";

interface ImageSpotlightWrapperProps {
    children: ReactElement;
    containerClassName?: string;
    radius?: number;
}

const ImageSpotlightWrapper: React.FC<ImageSpotlightWrapperProps> = ({
    children,
    containerClassName = "",
    radius = 420,
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const moveSpotlight = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            gsap.to(container, {
                "--mouse-x": `${x}px`,
                "--mouse-y": `${y}px`,
                duration: 0.5,
                ease: "power2.out",
                overwrite: "auto",
            });
        };

        container.addEventListener("mouseenter", () => setIsHovered(true));
        container.addEventListener("mouseleave", () => setIsHovered(false));
        container.addEventListener("mousemove", moveSpotlight);

        return () => {
            container.removeEventListener("mouseenter", () => setIsHovered(true));
            container.removeEventListener("mouseleave", () => setIsHovered(false));
            container.removeEventListener("mousemove", moveSpotlight);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-full overflow-hidden group spotlight-wrapper ${containerClassName}`}
            style={{
                "--mouse-x": "50%",
                "--mouse-y": "50%",
                "--r": `${radius}px`,
            } as React.CSSProperties}
        >
            {/* Base Layer: Grayscale (Original Child) */}
            <div
                className="w-full h-full relative transition-[filter] duration-[450ms] ease-out spotlight-base"
                style={{
                    filter: "grayscale(100%) contrast(1.05) brightness(0.7)",
                }}
            >
                {children}
            </div>

            {/* Spotlight Overlay: Full Color (Cloned Child) */}
            <div
                className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-[450ms] ease-out md:block hidden"
                style={{
                    opacity: isHovered ? 0.9 : 0,
                    maskImage: `radial-gradient(circle var(--r) at var(--mouse-x) var(--mouse-y), white 0%, white 25%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,0.65) 65%, rgba(255,255,255,0.45) 80%, transparent 100%)`,
                    WebkitMaskImage: `radial-gradient(circle var(--r) at var(--mouse-x) var(--mouse-y), white 0%, white 25%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,0.65) 65%, rgba(255,255,255,0.45) 80%, transparent 100%)`,
                }}
            >
                <div
                    className="w-full h-full relative"
                    style={{
                        filter: "grayscale(0%) contrast(1.1) brightness(1)",
                    }}
                >
                    {React.cloneElement(children)}
                </div>
            </div>

            {/* Mobile/Tablet Fallback & Styles */}
            <style jsx>{`
                .spotlight-wrapper {
                    --r: 420px;
                }
                @media (max-width: 1024px) {
                    .spotlight-wrapper {
                        --r: 320px;
                    }
                }
                @media (hover: none) and (pointer: coarse), (max-width: 768px) {
                    .spotlight-base {
                        filter: grayscale(0%) contrast(1.1) brightness(1) !important;
                    }
                    .md\\:block {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default ImageSpotlightWrapper;
