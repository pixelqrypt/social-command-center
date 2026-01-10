import React from 'react';

interface SideTowerProps {
  side: 'left' | 'right';
  width?: number;
  className?: string;
}

export function SideTower({ 
  side, 
  width = 120, 
  className = '' 
}: SideTowerProps) {
  const isLeft = side === 'left';
  const greenColor = '#22c55e';
  const redColor = '#ef4444';
  const yellowColor = '#eab308';
  
  // "More apart" -> larger height for the tooth cycle.
  const toothHeight = 160; 
  const centerX = width / 2;
  const radius = Math.floor(Math.min(width * 0.14, toothHeight * 0.085));
  const insetX = Math.floor(width * 0.18);
  const rowYs = [Math.floor(toothHeight * 0.48), Math.floor(toothHeight * 0.62)];
  const rowStep = rowYs[1] - rowYs[0];
  const bottomMargin = Math.floor(radius * 1.5);
  const bottomRowY = Math.min(toothHeight - bottomMargin, rowYs[1] + 2 * rowStep);
  const rowYsAll = [rowYs[0], rowYs[1], rowYs[1] + rowStep, bottomRowY];
  const colXs = [insetX, centerX, width - insetX];
  const topMargin = Math.floor(radius * 1.5);
  const redCenterY = Math.floor((2 * toothHeight) / 3);
  const clusterRadius = Math.floor(radius * 0.75);
  const spacing = Math.floor(clusterRadius * 2.1);
  const circlesRed = [
    { cx: centerX - spacing, cy: redCenterY - spacing, r: clusterRadius },
    { cx: centerX,           cy: redCenterY - spacing, r: clusterRadius },
    { cx: centerX + spacing, cy: redCenterY - spacing, r: clusterRadius },
    { cx: centerX - spacing, cy: redCenterY,           r: clusterRadius },
    { cx: centerX,           cy: redCenterY,           r: clusterRadius },
    { cx: centerX + spacing, cy: redCenterY,           r: clusterRadius },
    { cx: centerX - spacing, cy: redCenterY + spacing, r: clusterRadius },
    { cx: centerX,           cy: redCenterY + spacing, r: clusterRadius },
    { cx: centerX + spacing, cy: redCenterY + spacing, r: clusterRadius },
  ];
  const circlesGreenTip = [{ cx: centerX, cy: Math.max(1, toothHeight - Math.floor(radius * 0.5)), r: radius }];
  // Yellow circles centered within the red triangle area
  
  const greenFill = `M0 0 L${width} 0 L${width / 2} ${toothHeight} Z`;
  const greenStroke = `M0 0 L${width} 0 L${width / 2} ${toothHeight} Z`;
  const redFill = `M0 ${toothHeight} L${width} ${toothHeight} L${width / 2} 0 Z`;
  const redStroke = `M0 ${toothHeight} L${width} ${toothHeight} L${width / 2} 0 Z`;
 
  return (
    <div 
      className={`fixed top-0 bottom-0 z-0 opacity-25 mix-blend-multiply blur-sm pointer-events-none ${isLeft ? 'left-0' : 'right-0'} ${className}`}
      style={{ width: `${width}px` }}
    >
      {/* Background (Transparent) */}
      
      {/* Foreground (Interlocking Triangles) */}
      <svg width="100%" height="100%">
        <defs>
          <pattern 
            id={`tower-pattern-${side}-${width}`} 
            x="0" 
            y="0" 
            width={width} 
            height={toothHeight} 
            patternUnits="userSpaceOnUse"
          >
            <path d={greenFill} fill={greenColor} stroke="none" />
            <path d={greenStroke} fill="none" stroke="black" strokeWidth="1" strokeLinejoin="round" />

            <path d={redFill} fill={redColor} stroke="none" />
            <path d={redStroke} fill="none" stroke="black" strokeWidth="1" strokeLinejoin="round" />
            {circlesRed.map((c, i) => (
              <g key={`yc-${i}-${side}-${width}`}>
                <circle
                  cx={c.cx}
                  cy={c.cy}
                  r={c.r}
                  fill={"black"}
                  stroke="black"
                  strokeWidth="1"
                />
                <circle
                  cx={c.cx}
                  cy={c.cy}
                  r={Math.floor(c.r * 0.5)}
                  fill={yellowColor}
                  stroke="black"
                  strokeWidth="1"
                />
              </g>
            ))}
            {circlesGreenTip.map((c, i) => (
              <g key={`gc-tip-${i}-${side}-${width}`}>
                <circle
                  cx={c.cx}
                  cy={c.cy}
                  r={c.r}
                  fill={yellowColor}
                  stroke="black"
                  strokeWidth="1"
                />
              </g>
            ))}
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill={`url(#tower-pattern-${side}-${width})`} />
      </svg>
    </div>
  );
}
