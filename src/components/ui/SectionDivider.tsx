import React from 'react';

interface SectionDividerProps {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}

export function SectionDivider({ 
  topColor = '#22c55e', // Green-500
  bottomColor = '#ef4444', // Red-500
  className 
}: SectionDividerProps) {
  // Isosceles triangles "teeth"
  // Green on top (pointing down), Red on bottom (background).
  // Black outline.
  
  // We'll use a pattern that repeats.
  // ViewBox 0 0 100 10.
  // We want the green shape to hang from the top.
  // M0 0 (Top Left) -> L100 0 (Top Right) -> L100 0 (start of zigzag?)
  // Let's draw the zigzag from left to right.
  // Start at (0,0).
  // Teeth point down. So first point is (0,0). Next is (2.5, 10). Next is (5,0).
  // This forms one tooth.
  
  const width = 100;
  const height = 10;
  const teethCount = 20;
  const toothWidth = width / teethCount; // 5
  const halfTooth = toothWidth / 2; // 2.5
  
  let pathD = `M0 0`;
  
  for (let i = 0; i < teethCount; i++) {
    const xStart = i * toothWidth;
    const xMid = xStart + halfTooth;
    const xEnd = xStart + toothWidth;
    
    // Line to tip
    pathD += ` L${xMid} ${height}`;
    // Line back to top
    pathD += ` L${xEnd} 0`;
  }
  
  // Close the path by going back to start along the top (though we are already at y=0 at the end)
  // M0 0 ... L100 0.
  // To fill it properly, we need to ensure it's closed.
  pathD += " Z";

  return (
    <div className={`w-full h-12 relative ${className}`}>
      {/* Background (Bottom Color - Red) */}
      <div className="absolute inset-0" style={{ backgroundColor: bottomColor }}></div>
      
      {/* Foreground (Top Color - Green) */}
      <svg 
        className="absolute inset-0 w-full h-full block" 
        viewBox="0 0 100 10" 
        preserveAspectRatio="none"
      >
        <path 
          d={pathD} 
          fill={topColor} 
          stroke="black" 
          strokeWidth="0.5" 
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
