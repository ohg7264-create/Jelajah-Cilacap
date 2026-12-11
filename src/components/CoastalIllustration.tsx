import type { IllustrationKey } from '../types/cilacap';

interface CoastalIllustrationProps {
  variant?: IllustrationKey;
  title: string;
  className?: string;
}

/**
 * Editorial coastal vector artwork for secondary slots and image error fallbacks.
 */
export function CoastalIllustration({
  variant = 'nusakambangan-permisan',
  title,
  className = '',
}: CoastalIllustrationProps) {
  return (
    <div
      role="img"
      aria-label={title}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
    >
      {variant === 'nusakambangan-permisan' && (
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="nk-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F4C81" />
              <stop offset="62%" stopColor="#1CA39E" />
              <stop offset="100%" stopColor="#FAF8F5" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#nk-sky)" />
          <circle cx="305" cy="76" r="28" fill="#F59E0B" opacity="0.9" />
          <path d="M0 175 Q90 120 190 158 T400 142 L400 220 L0 220 Z" fill="#0D3D68" opacity="0.85" />
          <path d="M0 195 Q120 185 240 202 T400 192 L400 300 L0 300 Z" fill="#14638E" />
          <path d="M0 232 Q95 218 205 236 T400 228 L400 300 L0 300 Z" fill="#FAF8F5" opacity="0.28" />
          <path d="M18 242 Q125 224 238 248 T400 245 L400 300 L0 300 Z" fill="#FAF8F5" opacity="0.45" />
          {/* Cliff & lighthouse silhouette */}
          <path d="M225 186 L254 148 L272 152 L286 112 L338 118 L372 186 Z" fill="#0B2D4D" />
          <path d="M24 218 Q72 204 114 218" fill="none" stroke="#FAF8F5" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />
          <path d="M168 232 Q216 218 272 232" fill="none" stroke="#FAF8F5" strokeWidth="2.5" opacity="0.5" strokeLinecap="round" />
          <rect x="298" y="84" width="12" height="30" rx="2" fill="#FAF8F5" />
          <polygon points="295,84 313,84 304,72" fill="#F59E0B" />
        </svg>
      )}

      {variant === 'jetis-cemara' && (
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="jt-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1CA39E" />
              <stop offset="55%" stopColor="#8BD3CE" />
              <stop offset="100%" stopColor="#FAF8F5" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#jt-sky)" />
          <circle cx="96" cy="74" r="24" fill="#F59E0B" opacity="0.85" />
          <path d="M230 165 Q310 120 400 155 L400 190 L230 190 Z" fill="#0F4C81" opacity="0.45" />
          <rect y="185" width="400" height="115" fill="#0F4C81" />
          <path d="M0 222 Q110 205 230 226 T400 218 L400 300 L0 300 Z" fill="#E8DCCB" />
          {/* Casuarina trees along shore */}
          {[42, 78, 114, 152].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${118 + (idx % 2) * 10})`}>
              <rect x="-2" y="34" width="4" height="58" fill="#5B432C" />
              <polygon points="0,0 -18,45 18,45" fill="#0F514E" />
              <polygon points="0,16 -22,62 22,62" fill="#136A65" />
            </g>
          ))}
          {/* Fishing boat */}
          <path d="M262 204 L326 204 L314 218 L272 218 Z" fill="#FAF8F5" />
          <line x1="294" y1="168" x2="294" y2="204" stroke="#0B2D4D" strokeWidth="2.5" />
          <polygon points="294,170 322,196 294,196" fill="#F59E0B" />
        </svg>
      )}

      {variant === 'kerupuk-tengiri' && (
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="300" fill="#F3ECE1" />
          <circle cx="200" cy="155" r="108" fill="#1CA39E" opacity="0.14" />
          <ellipse cx="200" cy="212" rx="116" ry="38" fill="#C68B59" />
          <ellipse cx="200" cy="198" rx="108" ry="32" fill="#E4B88A" />
          {/* Crispy fish crackers */}
          {[
            { cx: 155, cy: 174, rx: 28, ry: 18, rot: -15, fill: '#FAF0DA' },
            { cx: 205, cy: 164, rx: 30, ry: 19, rot: 8, fill: '#F7E3B8' },
            { cx: 245, cy: 178, rx: 26, ry: 17, rot: 22, fill: '#FAF0DA' },
            { cx: 180, cy: 188, rx: 29, ry: 17, rot: -6, fill: '#F4D598' },
            { cx: 222, cy: 190, rx: 27, ry: 16, rot: 12, fill: '#FAF0DA' },
          ].map((chip, i) => (
            <ellipse
              key={i}
              cx={chip.cx}
              cy={chip.cy}
              rx={chip.rx}
              ry={chip.ry}
              fill={chip.fill}
              stroke="#D99B52"
              strokeWidth="2"
              transform={`rotate(${chip.rot} ${chip.cx} ${chip.cy})`}
            />
          ))}
          {/* Subtle wave emblem */}
          <path d="M135 82 Q165 68 195 82 T255 82" fill="none" stroke="#0F4C81" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M150 96 Q175 84 200 96 T250 96" fill="none" stroke="#1CA39E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'sale-lanting' && (
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="300" fill="#FAF2E4" />
          <circle cx="200" cy="150" r="102" fill="#F59E0B" opacity="0.14" />
          {/* Woven bamboo tray */}
          <ellipse cx="200" cy="172" rx="118" ry="64" fill="#B57B45" />
          <ellipse cx="200" cy="166" rx="108" ry="56" fill="#DFB27D" />
          <ellipse cx="200" cy="166" rx="92" ry="44" fill="#3D7B4A" opacity="0.88" />
          {/* Sale pisang strips */}
          <rect x="132" y="138" width="64" height="18" rx="9" fill="#B45309" transform="rotate(-12 164 147)" />
          <rect x="142" y="156" width="68" height="18" rx="9" fill="#D97706" transform="rotate(-4 176 165)" />
          <rect x="136" y="174" width="62" height="17" rx="8.5" fill="#92400E" transform="rotate(6 167 182)" />
          {/* Figure-8 lanting */}
          {[
            { x: 235, y: 148 },
            { x: 256, y: 168 },
            { x: 224, y: 178 },
          ].map((pos, idx) => (
            <g key={idx} transform={`translate(${pos.x}, ${pos.y}) rotate(${idx * 18})`}>
              <circle cx="0" cy="-7" r="9" fill="none" stroke="#FDE68A" strokeWidth="5.5" />
              <circle cx="0" cy="7" r="9" fill="none" stroke="#FCD34D" strokeWidth="5.5" />
            </g>
          ))}
        </svg>
      )}

      {variant === 'seafood-bakar' && (
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="300" fill="#133859" />
          <circle cx="200" cy="150" r="112" fill="#1CA39E" opacity="0.18" />
          {/* Platter */}
          <ellipse cx="200" cy="164" rx="122" ry="68" fill="#FAF8F5" />
          <ellipse cx="200" cy="164" rx="104" ry="52" fill="#3B8251" opacity="0.9" />
          {/* Grilled snapper */}
          <path
            d="M126 162 Q178 124 242 152 L274 138 L266 164 L276 188 L242 174 Q178 202 126 162 Z"
            fill="#D97706"
          />
          <line x1="164" y1="145" x2="178" y2="176" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="188" y1="142" x2="202" y2="178" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="212" y1="145" x2="224" y2="176" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          {/* Sambal & lime */}
          <circle cx="152" cy="196" r="16" fill="#9A3412" />
          <circle cx="152" cy="196" r="11" fill="#DC2626" />
          <circle cx="242" cy="192" r="12" fill="#84CC16" />
        </svg>
      )}
    </div>
  );
}
