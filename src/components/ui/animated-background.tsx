"use client";

import { useEffect, useState } from "react";

const currencies = ["$", "€", "£", "¥", "₴", "₿", "₽"];

interface FloatingItem {
  id: number;
  char: string;
  left: number;
  animationDuration: number;
  animationDelay: number;
  fontSize: number;
  opacity: number;
}

export function AnimatedBackground() {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    // Generate random items only on the client side to prevent hydration mismatches
    const generated = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      char: currencies[Math.floor(Math.random() * currencies.length)],
      left: Math.random() * 100, // random left position 0-100%
      animationDuration: 10 + Math.random() * 20, // 10-30s
      animationDelay: -Math.random() * 20, // Start randomly throughout the animation
      fontSize: 20 + Math.random() * 40, // 20-60px
      opacity: 0.1 + Math.random() * 0.2, // 0.1-0.3
    }));
    setItems(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-slate-50">
      {/* Soft gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/50 via-white to-white" />
      
      {/* Floating currencies */}
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute text-indigo-400 font-bold select-none"
          style={{
            left: `${item.left}%`,
            fontSize: `${item.fontSize}px`,
            opacity: item.opacity,
            bottom: "-10%",
            animation: `floatUp ${item.animationDuration}s linear infinite`,
            animationDelay: `${item.animationDelay}s`,
          }}
        >
          {item.char}
        </div>
      ))}

      <style jsx global>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          100% {
            transform: translateY(-120vh) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
