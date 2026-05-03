import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TattooCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    // 1. Define the mouse listener
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      const newDrop = {
        id: Date.now() + Math.random(),
        x: e.clientX, y: e.clientY,
        size: Math.random() * 20 + 10,
        rotate: Math.random() * 360,
      };
      setTrail((prev) => [...prev.slice(-25), newDrop]);
    };

    // 2. Add the listener
    window.addEventListener("mousemove", handleMouseMove);

    // 3. IMPORTANT: The Cleanup Function
    // This ensures that if the component remounts, the old listener is destroyed.
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []); // Empty dependency array ensures this only runs once on mount.

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000]">
      {/* ... (keep your existing motion.div mapping logic here) */}
    </div>
  );
}