import React from 'react';

export const RetroCamera: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 210 155" fill="none" className={className} aria-hidden="true">
    <defs>
      <filter id="camShadow" x="-15%" y="-15%" width="130%" height="135%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#540c10" floodOpacity="0.35" />
      </filter>
      <linearGradient id="camBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#eceae8" />
      </linearGradient>
      <linearGradient id="lensGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3a3d46" />
        <stop offset="50%" stopColor="#14161b" />
        <stop offset="100%" stopColor="#2c3342" />
      </linearGradient>
    </defs>

    <g filter="url(#camShadow)">
      {/* Top shutter & dial */}
      <rect x="44" y="25" width="24" height="10" rx="4" fill="#d9d6d2" />
      <rect x="136" y="20" width="32" height="13" rx="5" fill="#e5e2de" />
      <rect x="92" y="22" width="34" height="11" rx="3" fill="#f3f1ee" />

      {/* Main camera body */}
      <rect x="18" y="32" width="166" height="102" rx="18" fill="url(#camBody)" stroke="#dad6d1" strokeWidth="1.5" />
      {/* Grip texture strip */}
      <rect x="26" y="46" width="34" height="74" rx="10" fill="#f5f3f0" stroke="#e4e0db" strokeWidth="1" />

      {/* Flash & viewfinder */}
      <rect x="34" y="42" width="24" height="13" rx="4" fill="#d5d8de" stroke="#bfc4cc" strokeWidth="1" />
      <circle cx="72" cy="49" r="4.5" fill="#2c2e33" />

      {/* Brand script */}
      <text x="35" y="72" fontFamily="Georgia, serif" fontSize="9.5" fontWeight="700" fill="#595552" letterSpacing="0.5">
        Canon
      </text>

      {/* Outer lens barrel */}
      <circle cx="116" cy="84" r="39" fill="#f8f7f5" stroke="#d1cdc7" strokeWidth="2.5" />
      <circle cx="116" cy="84" r="32" fill="#e8e6e2" stroke="#c9c5bf" strokeWidth="2" />
      <circle cx="116" cy="84" r="24" fill="#23262d" />
      <circle cx="116" cy="84" r="18" fill="url(#lensGlass)" />
      {/* Lens reflection */}
      <circle cx="109" cy="77" r="5" fill="#ffffff" opacity="0.35" />
      <circle cx="122" cy="91" r="2.2" fill="#9bb8ff" opacity="0.45" />

      {/* Cute pink/red ribbon bow on top right */}
      <g transform="translate(154, 24) rotate(16)">
        <path d="M12 12 C2 2, -6 10, 4 18 C8 21, 12 16, 12 12 Z" fill="#e35d73" />
        <path d="M12 12 C22 2, 30 10, 20 18 C16 21, 12 16, 12 12 Z" fill="#e35d73" />
        <path d="M10 15 L3 30 M14 15 L22 29" stroke="#e35d73" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="12" cy="13" r="3.4" fill="#c93e56" />
      </g>
    </g>
  </svg>
);

export const RoseBouquet: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 210 240" fill="none" className={className} aria-hidden="true">
    <defs>
      <filter id="bqShadow" x="-15%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#540c10" floodOpacity="0.35" />
      </filter>
    </defs>

    <g filter="url(#bqShadow)" transform="rotate(10 105 120)">
      {/* Back cream wrapping paper */}
      <path d="M35 72 L105 16 L178 72 L126 198 L82 198 Z" fill="#f7f1e6" stroke="#e4d9c8" strokeWidth="1.5" />
      <path d="M52 55 L105 24 L160 58 L124 190 L84 190 Z" fill="#fdfaf4" />

      {/* Greenery leaves */}
      <ellipse cx="72" cy="76" rx="18" ry="9" transform="rotate(-35 72 76)" fill="#4a6b43" />
      <ellipse cx="142" cy="74" rx="19" ry="9" transform="rotate(30 142 74)" fill="#3f5d39" />
      <ellipse cx="105" cy="54" rx="16" ry="8" transform="rotate(-10 105 54)" fill="#52754a" />
      <ellipse cx="64" cy="108" rx="17" ry="8" transform="rotate(-20 64 108)" fill="#466640" />
      <ellipse cx="146" cy="106" rx="17" ry="8" transform="rotate(24 146 106)" fill="#466640" />

      {/* Roses cluster */}
      {[
        { cx: 88, cy: 76, r: 17, c1: '#b81d27', c2: '#df3340' },
        { cx: 122, cy: 74, r: 18, c1: '#a51822', c2: '#d42c38' },
        { cx: 105, cy: 95, r: 20, c1: '#b21a24', c2: '#e23a46' },
        { cx: 74, cy: 100, r: 16, c1: '#9b151e', c2: '#cf2a36' },
        { cx: 136, cy: 98, r: 16, c1: '#a91922', c2: '#d9323e' },
        { cx: 94, cy: 118, r: 15, c1: '#95141d', c2: '#cb2834' },
        { cx: 120, cy: 117, r: 15, c1: '#a21821', c2: '#d52f3b' },
      ].map((rose, i) => (
        <g key={i}>
          <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.c1} />
          <circle cx={rose.cx - 2} cy={rose.cy - 2} r={rose.r * 0.72} fill={rose.c2} />
          <path
            d={`M${rose.cx - 6} ${rose.cy} C${rose.cx - 4} ${rose.cy - 6}, ${rose.cx + 6} ${rose.cy - 6}, ${rose.cx + 5} ${rose.cy + 1} C${rose.cx + 4} ${rose.cy + 6}, ${rose.cx - 3} ${rose.cy + 5}, ${rose.cx - 1} ${rose.cy + 1}`}
            stroke="#7f1018"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}

      {/* Baby's breath tiny white dots */}
      {[
        [66, 68], [76, 60], [134, 62], [148, 86], [58, 92], [108, 66], [84, 128], [132, 126],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.7" fill="#fffdf9" opacity="0.95" />
      ))}

      {/* Front wrap fold */}
      <path d="M44 108 L106 146 L168 106 L124 205 L84 205 Z" fill="#f5ede0" stroke="#e2d5c1" strokeWidth="1.5" />
      <path d="M52 114 L106 150 L84 205 Z" fill="#efe4d3" />

      {/* Red satin ribbon & tails */}
      <path d="M84 156 L124 156 L121 168 L87 168 Z" fill="#c71d29" />
      <path d="M104 162 C82 146, 62 162, 78 176 C88 184, 100 172, 104 162 Z" fill="#d92633" />
      <path d="M104 162 C126 146, 146 162, 130 176 C120 184, 108 172, 104 162 Z" fill="#d92633" />
      <path d="M101 166 C92 186, 82 204, 72 220" stroke="#c71d29" strokeWidth="7" strokeLinecap="round" />
      <path d="M107 166 C116 186, 124 205, 136 220" stroke="#b61823" strokeWidth="7" strokeLinecap="round" />
      <circle cx="104" cy="163" r="6" fill="#a81620" />
    </g>
  </svg>
);

export const BirthdayCupcake: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 90 105" fill="none" className={className} aria-hidden="true">
    {/* Cupcake wrapper */}
    <path d="M22 58 L68 58 L61 92 C60 95 57 97 54 97 L36 97 C33 97 30 95 29 92 Z" fill="#d9a574" />
    <path d="M30 58 L34 96 M40 58 L41 96 M50 58 L49 96 M60 58 L56 96" stroke="#c08854" strokeWidth="1.8" />
    {/* Frosting swirls */}
    <path d="M17 57 C17 44, 30 39, 45 39 C60 39, 73 44, 73 57 C73 63, 66 65, 59 63 C54 66, 48 66, 45 63 C41 66, 35 66, 31 63 C24 65, 17 63, 17 57 Z" fill="#f7c8d0" />
    <path d="M24 44 C26 32, 36 27, 45 27 C55 27, 64 32, 66 44 Z" fill="#fbd8de" />
    <path d="M33 31 C36 21, 44 17, 47 16 C48 21, 56 24, 57 31 Z" fill="#ffe6ea" />
    {/* Cherry on top */}
    <circle cx="45" cy="18" r="6.5" fill="#c92331" />
    <circle cx="43" cy="16" r="1.8" fill="#ffffff" opacity="0.65" />
    {/* Sprinkles */}
    <rect x="30" y="47" width="5" height="2" rx="1" transform="rotate(-25 30 47)" fill="#d63b4b" />
    <rect x="46" y="42" width="5" height="2" rx="1" transform="rotate(20 46 42)" fill="#e8a938" />
    <rect x="57" y="49" width="5" height="2" rx="1" transform="rotate(-15 57 49)" fill="#58a67d" />
    <rect x="39" y="53" width="5" height="2" rx="1" transform="rotate(12 39 53)" fill="#e86e89" />
  </svg>
);

export const GinghamHeart: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 60" fill="none" className={className} aria-hidden="true">
    <defs>
      <pattern id="gingham" width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#ffffff" />
        <rect width="5" height="10" fill="#d9454f" opacity="0.45" />
        <rect width="10" height="5" fill="#d9454f" opacity="0.45" />
        <rect width="5" height="5" fill="#c72734" opacity="0.72" />
      </pattern>
    </defs>
    {/* White sticker border */}
    <path
      d="M32 54 C32 54 6 38 6 20 C6 11 13 5 21 5 C26 5 30 8 32 12 C34 8 38 5 43 5 C51 5 58 11 58 20 C58 38 32 54 32 54 Z"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M32 52 C32 52 8 37 8 20 C8 12 14 7 21 7 C26 7 30 10 32 14 C34 10 38 7 43 7 C50 7 56 12 56 20 C56 37 32 52 32 52 Z"
      fill="url(#gingham)"
    />
  </svg>
);

export const RibbonBow: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#ffffff',
}) => (
  <svg viewBox="0 0 84 68" fill="none" className={className} aria-hidden="true">
    <path
      d="M42 26 C26 8, 6 14, 14 29 C19 38, 34 32, 42 26 Z"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M42 26 C58 8, 78 14, 70 29 C65 38, 50 32, 42 26 Z"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M39 30 C30 42, 24 52, 18 62 M45 30 C52 42, 58 53, 66 61"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <circle cx="42" cy="27" r="3.6" fill={color} />
  </svg>
);

export const StickerStar: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#f0c43e',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 4 L29.8 16.4 L43.5 18 L33.3 27.3 L36 40.8 L24 34 L12 40.8 L14.7 27.3 L4.5 18 L18.2 16.4 Z"
      fill={color}
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const TeddyBears: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 130 96" fill="none" className={className} aria-hidden="true">
    {/* Left teddy */}
    <g transform="translate(8, 12)">
      <circle cx="16" cy="14" r="9" fill="#b97b4c" />
      <circle cx="44" cy="14" r="9" fill="#b97b4c" />
      <circle cx="16" cy="14" r="4.5" fill="#dfb08a" />
      <circle cx="44" cy="14" r="4.5" fill="#dfb08a" />
      <ellipse cx="30" cy="56" rx="20" ry="22" fill="#c68757" />
      <ellipse cx="30" cy="59" rx="11" ry="13" fill="#e5bd99" />
      <circle cx="30" cy="29" r="19" fill="#c68757" />
      <ellipse cx="30" cy="34" rx="9" ry="7" fill="#ecd0b5" />
      <circle cx="24" cy="26" r="2.2" fill="#3a2316" />
      <circle cx="36" cy="26" r="2.2" fill="#3a2316" />
      <ellipse cx="30" cy="32" rx="3" ry="2.2" fill="#4f2c1a" />
      <ellipse cx="14" cy="70" rx="8" ry="6" fill="#b57446" />
      <ellipse cx="44" cy="70" rx="8" ry="6" fill="#b57446" />
      {/* Little red bow */}
      <path d="M23 45 L30 48 L23 51 Z M37 45 L30 48 L37 51 Z" fill="#c92935" />
      <circle cx="30" cy="48" r="2.3" fill="#9c1a24" />
    </g>

    {/* Right teddy cuddling */}
    <g transform="translate(56, 20)">
      <circle cx="15" cy="13" r="8" fill="#a86a3d" />
      <circle cx="41" cy="13" r="8" fill="#a86a3d" />
      <circle cx="15" cy="13" r="4" fill="#d9a67e" />
      <circle cx="41" cy="13" r="4" fill="#d9a67e" />
      <ellipse cx="28" cy="50" rx="18" ry="19" fill="#b77749" />
      <ellipse cx="28" cy="53" rx="10" ry="11" fill="#e2b792" />
      <circle cx="28" cy="26" r="17" fill="#b77749" />
      <ellipse cx="28" cy="31" rx="8" ry="6" fill="#e8c7aa" />
      <circle cx="22.5" cy="24" r="2" fill="#3a2316" />
      <circle cx="33.5" cy="24" r="2" fill="#3a2316" />
      <ellipse cx="28" cy="29" rx="2.7" ry="2" fill="#4f2c1a" />
      <ellipse cx="14" cy="64" rx="7.5" ry="5.5" fill="#9f6137" />
      <ellipse cx="42" cy="64" rx="7.5" ry="5.5" fill="#9f6137" />
    </g>

    {/* Tiny floating heart between them */}
    <path
      d="M64 18 C64 18 57 13.5 57 9.5 C57 7.4 58.6 6 60.5 6 C61.9 6 63.2 6.8 64 8 C64.8 6.8 66.1 6 67.5 6 C69.4 6 71 7.4 71 9.5 C71 13.5 64 18 64 18 Z"
      fill="#d9323f"
    />
  </svg>
);

export const CassetteTape: React.FC<{
  className?: string;
  label: string;
  isPlaying: boolean;
}> = ({ className, label, isPlaying }) => (
  <svg viewBox="0 0 210 132" fill="none" className={className} aria-hidden="true">
    <defs>
      <filter id="cassShadow" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#3d0b0e" floodOpacity="0.35" />
      </filter>
    </defs>

    <g filter="url(#cassShadow)">
      {/* Cassette shell */}
      <rect x="8" y="8" width="194" height="114" rx="10" fill="#2d3036" stroke="#1e2025" strokeWidth="2" />
      {/* Corner screws */}
      {[
        [18, 18],
        [192, 18],
        [18, 112],
        [192, 112],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.2" fill="#595e68" />
      ))}

      {/* Paper label */}
      <rect x="22" y="20" width="166" height="68" rx="4" fill="#f7f4ee" />
      <rect x="22" y="20" width="166" height="14" rx="3" fill="#c7323b" />
      <text
        x="105"
        y="31"
        textAnchor="middle"
        fontFamily="Caveat, cursive"
        fontSize="13"
        fontWeight="700"
        fill="#fff8f5"
      >
        {label}
      </text>

      {/* Tape window */}
      <rect x="48" y="42" width="114" height="32" rx="6" fill="#22252b" />

      {/* Left reel */}
      <g className={isPlaying ? 'cassette-reel-spin' : ''} style={{ transformOrigin: '72px 58px' }}>
        <circle cx="72" cy="58" r="12" fill="#e8e5df" />
        <circle cx="72" cy="58" r="5" fill="#22252b" />
        <line x1="72" y1="47" x2="72" y2="53" stroke="#22252b" strokeWidth="2" />
        <line x1="72" y1="63" x2="72" y2="69" stroke="#22252b" strokeWidth="2" />
        <line x1="61" y1="58" x2="67" y2="58" stroke="#22252b" strokeWidth="2" />
        <line x1="77" y1="58" x2="83" y2="58" stroke="#22252b" strokeWidth="2" />
      </g>

      {/* Right reel */}
      <g className={isPlaying ? 'cassette-reel-spin' : ''} style={{ transformOrigin: '138px 58px' }}>
        <circle cx="138" cy="58" r="12" fill="#e8e5df" />
        <circle cx="138" cy="58" r="5" fill="#22252b" />
        <line x1="138" y1="47" x2="138" y2="53" stroke="#22252b" strokeWidth="2" />
        <line x1="138" y1="63" x2="138" y2="69" stroke="#22252b" strokeWidth="2" />
        <line x1="127" y1="58" x2="133" y2="58" stroke="#22252b" strokeWidth="2" />
        <line x1="143" y1="58" x2="149" y2="58" stroke="#22252b" strokeWidth="2" />
      </g>

      {/* Bottom trapezoid */}
      <path d="M48 122 L58 96 L152 96 L162 122 Z" fill="#3a3e46" stroke="#22252b" strokeWidth="1.5" />
      <circle cx="74" cy="111" r="4" fill="#1b1d22" />
      <circle cx="136" cy="111" r="4" fill="#1b1d22" />
    </g>
  </svg>
);
