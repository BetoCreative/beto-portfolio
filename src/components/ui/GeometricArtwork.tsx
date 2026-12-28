import { useId } from 'react';
import type { GeometricPreset } from '../../data/projects';

interface GeometricArtworkProps {
  preset: GeometricPreset;
  className?: string;
  label?: string;
  showFrame?: boolean;
}

export function GeometricArtwork({
  preset,
  className = '',
  label,
  showFrame = false,
}: GeometricArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const glowId = `geo-glow-${uid}`;
  const floorId = `geo-floor-${uid}`;
  const scale = preset.scale ?? 1;
  const rotation = preset.rotation ?? 0;
  const floorGlow = preset.floorGlow ?? 0.3;
  const lines = preset.accentLines ?? 4;

  const renderShape = () => {
    switch (preset.shape) {
      case 'hexagon':
        return (
          <g>
            {/* Outer isometric hexagon */}
            <polygon
              points="200,72 288,122 288,222 200,272 112,222 112,122"
              fill="rgba(255,255,255,0.015)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            {/* Inner architectural hexagon */}
            <polygon
              points="200,104 260,138 260,206 200,240 140,206 140,138"
              fill="none"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="0.85"
            />
            {/* Vertex rays */}
            <line x1="200" y1="72" x2="200" y2="172" stroke="rgba(255,255,255,0.28)" strokeWidth="0.75" />
            <line x1="288" y1="222" x2="200" y2="172" stroke="rgba(255,255,255,0.22)" strokeWidth="0.75" />
            <line x1="112" y1="222" x2="200" y2="172" stroke="rgba(255,255,255,0.22)" strokeWidth="0.75" />
            {lines >= 5 && (
              <polygon
                points="200,136 232,154 232,190 200,208 168,190 168,154"
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="0.9"
              />
            )}
            <circle cx="200" cy="172" r="2.2" fill="#FFFFFF" />
          </g>
        );

      case 'cube':
        return (
          <g>
            {/* Outer cube silhouette */}
            <polygon
              points="200,76 284,124 284,220 200,268 116,220 116,124"
              fill="rgba(255,255,255,0.015)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            {/* Front inner edges */}
            <path
              d="M116 124 L200 172 L284 124 M200 172 L200 268"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1"
            />
            {/* Back hidden isometric edges */}
            <path
              d="M200 76 L200 172 M116 220 L200 172 M284 220 L200 172"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.75"
              strokeDasharray="3 4"
            />
            {/* Suspended inner cube */}
            <polygon
              points="200,118 242,142 242,190 200,214 158,190 158,142"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="0.85"
            />
            <path
              d="M158 142 L200 166 L242 142 M200 166 L200 214"
              fill="none"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="0.75"
            />
            <circle cx="200" cy="172" r="2.2" fill="#FFFFFF" />
          </g>
        );

      case 'circle':
        return (
          <g>
            {/* Outer aperture ring */}
            <circle
              cx="200"
              cy="170"
              r="94"
              fill="rgba(255,255,255,0.012)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            <circle cx="200" cy="170" r="68" fill="none" stroke="rgba(255,255,255,0.36)" strokeWidth="0.85" />
            <circle cx="200" cy="170" r="38" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" />
            {/* Meridian hairlines */}
            <line x1="94" y1="170" x2="306" y2="170" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
            <line x1="200" y1="64" x2="200" y2="276" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
            <ellipse
              cx="200"
              cy="170"
              rx="94"
              ry="28"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="0.75"
            />
            <circle cx="200" cy="170" r="2.5" fill="#FFFFFF" />
          </g>
        );

      case 'diamond':
        return (
          <g>
            <polygon
              points="200,66 286,170 200,274 114,170"
              fill="rgba(255,255,255,0.015)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            <polygon
              points="200,104 252,170 200,236 148,170"
              fill="rgba(255,255,255,0.025)"
              stroke="rgba(255,255,255,0.48)"
              strokeWidth="0.85"
            />
            <line x1="200" y1="66" x2="200" y2="274" stroke="rgba(255,255,255,0.28)" strokeWidth="0.75" />
            <line x1="114" y1="170" x2="286" y2="170" stroke="rgba(255,255,255,0.28)" strokeWidth="0.75" />
            {lines >= 5 && (
              <polygon
                points="200,136 226,170 200,204 174,170"
                fill="none"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="0.9"
              />
            )}
            <circle cx="200" cy="170" r="2.2" fill="#FFFFFF" />
          </g>
        );

      case 'prism':
        return (
          <g>
            {/* Front triangular face */}
            <polygon
              points="178,80 264,238 98,238"
              fill="rgba(255,255,255,0.016)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            {/* Back offset prism face */}
            <polygon
              points="226,96 302,226 146,226"
              fill="none"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="0.85"
            />
            {/* Connecting edges */}
            <line x1="178" y1="80" x2="226" y2="96" stroke="rgba(255,255,255,0.68)" strokeWidth="0.9" />
            <line x1="264" y1="238" x2="302" y2="226" stroke="rgba(255,255,255,0.68)" strokeWidth="0.9" />
            <line x1="98" y1="238" x2="146" y2="226" stroke="rgba(255,255,255,0.28)" strokeWidth="0.75" strokeDasharray="3 4" />
            {/* Internal refraction plane */}
            <line x1="76" y1="186" x2="210" y2="162" stroke="rgba(255,255,255,0.25)" strokeWidth="0.75" />
            <line x1="210" y1="162" x2="324" y2="178" stroke="rgba(255,255,255,0.52)" strokeWidth="0.85" />
            <circle cx="210" cy="162" r="2.2" fill="#FFFFFF" />
          </g>
        );

      case 'octahedron':
        return (
          <g>
            <polygon
              points="200,66 284,168 200,270 116,168"
              fill="rgba(255,255,255,0.015)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            {/* Equatorial faceted ring */}
            <polygon
              points="116,168 186,192 284,168 214,144"
              fill="rgba(255,255,255,0.025)"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="0.9"
            />
            {/* Spine facets */}
            <line x1="200" y1="66" x2="186" y2="192" stroke="rgba(255,255,255,0.72)" strokeWidth="0.9" />
            <line x1="200" y1="270" x2="186" y2="192" stroke="rgba(255,255,255,0.72)" strokeWidth="0.9" />
            <line x1="200" y1="66" x2="214" y2="144" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" strokeDasharray="3 4" />
            <line x1="200" y1="270" x2="214" y2="144" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" strokeDasharray="3 4" />
            <circle cx="186" cy="192" r="2.2" fill="#FFFFFF" />
          </g>
        );

      case 'rings':
        return (
          <g>
            <ellipse
              cx="200"
              cy="170"
              rx="102"
              ry="46"
              transform="rotate(-18 200 170)"
              fill="none"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="1.2"
              filter={`url(#${glowId})`}
            />
            <ellipse
              cx="200"
              cy="170"
              rx="102"
              ry="46"
              transform="rotate(24 200 170)"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.85"
            />
            <ellipse
              cx="200"
              cy="170"
              rx="64"
              ry="64"
              fill="rgba(255,255,255,0.015)"
              stroke="rgba(255,255,255,0.58)"
              strokeWidth="0.9"
            />
            <ellipse
              cx="200"
              cy="170"
              rx="32"
              ry="32"
              fill="none"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="0.75"
            />
            <circle cx="200" cy="170" r="2.6" fill="#FFFFFF" />
          </g>
        );

      case 'pyramid':
      default:
        return (
          <g>
            {/* Outer pyramid */}
            <polygon
              points="200,70 292,238 108,238"
              fill="rgba(255,255,255,0.015)"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="1.25"
              filter={`url(#${glowId})`}
            />
            {/* Inner vertical perspective ridge */}
            <line x1="200" y1="70" x2="200" y2="262" stroke="rgba(255,255,255,0.68)" strokeWidth="0.9" />
            <path
              d="M108 238 L200 262 L292 238"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="0.9"
            />
            {/* Horizontal contour slices */}
            <line x1="168" y1="128" x2="232" y2="128" stroke="rgba(255,255,255,0.28)" strokeWidth="0.75" />
            <line x1="142" y1="176" x2="258" y2="176" stroke="rgba(255,255,255,0.34)" strokeWidth="0.75" />
            <line x1="124" y1="210" x2="276" y2="210" stroke="rgba(255,255,255,0.24)" strokeWidth="0.75" />
            <circle cx="200" cy="70" r="2.2" fill="#FFFFFF" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#050505] select-none ${
        showFrame ? 'border border-white/[0.12]' : ''
      } ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {/* Subtle radial depth backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 48%, rgba(255,255,255,0.06) 0%, rgba(5,5,5,0) 58%), radial-gradient(ellipse 60% 24% at 50% 90%, rgba(255,255,255,${floorGlow * 0.42}) 0%, rgba(5,5,5,0) 72%)`,
        }}
      />

      <svg
        viewBox="0 0 400 320"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id={floorId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={`rgba(255,255,255,${floorGlow})`} />
            <stop offset="55%" stopColor={`rgba(255,255,255,${floorGlow * 0.22})`} />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>

        {/* Ambient sculptural floor light */}
        <ellipse cx="200" cy="286" rx="116" ry="11" fill={`url(#${floorId})`} />
        <line
          x1="96"
          y1="286"
          x2="304"
          y2="286"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.6"
        />

        {/* Subtle corner registration ticks */}
        <g stroke="rgba(255,255,255,0.16)" strokeWidth="0.75">
          <path d="M18 28 V18 H28" fill="none" />
          <path d="M382 28 V18 H372" fill="none" />
          <path d="M18 292 V302 H28" fill="none" />
          <path d="M382 292 V302 H372" fill="none" />
        </g>

        {/* Sculptural geometric specimen */}
        <g transform={`translate(200 166) rotate(${rotation}) scale(${scale}) translate(-200 -170)`}>
          {renderShape()}
        </g>
      </svg>
    </div>
  );
}
