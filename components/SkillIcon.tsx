"use client";

import Image from "next/image";
import { useState, useRef } from "react";

export default function SkillIcon(props: any) {
    const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });
    const [hovered, setHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
 
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setGlow({ x, y, opacity: 1 });
    };
 
    const handleMouseEnter = () => setHovered(true);
 
    const handleMouseLeave = () => {
        setGlow((g) => ({ ...g, opacity: 0 }));
        setHovered(false);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl p-3 flex flex-col items-center justify-center gap-1 h-[90px]"
        >
            {/* Shine overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/30 to-transparent opacity-20" />
 
            {/* Mouse glow */}
            <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                    opacity: glow.opacity,
                    background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.15) 0%, transparent 70%)`,
                }}
            />
 
            {/* Image */}
            <div
                className="relative w-full h-[45px] transition-transform duration-300"
                style={{ transform: hovered ? "scale(1.2)" : "scale(1)" }}
            >
                <Image
                    src={props.img.src}
                    alt=""
                    fill
                    className="object-contain"
                />
            </div>
 
            {/* Label */}
            <p className="text-xs leading-tight text-center">{props.icon}</p>
        </div>
    )
}