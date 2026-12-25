import React from 'react';

export const InsectraLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 7C14.8 7 12.5 9.8 12.5 13.5V21.5C12.5 25.5 15 28.5 18 29.5C21 28.5 23.5 25.5 23.5 21.5V13.5C23.5 9.8 21.2 7 18 7Z"
      fill="#B4F042"
    />
    <path d="M18 7V29.5" stroke="#07251B" strokeWidth="1.6" />
    <path d="M14 9L11 5M22 9L25 5" stroke="#B4F042" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M12.5 14L7 11M12.5 18.5L6 19.5M13 23L8 27"
      stroke="#B4F042"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M23.5 14L29 11M23.5 18.5L30 19.5M23 23L28 27"
      stroke="#B4F042"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const HeroProtectionIllustration: React.FC<{
  variant?: 'residential' | 'termite' | 'botanical';
}> = ({ variant = 'residential' }) => {
  const domeStroke =
    variant === 'termite' ? '#F59E0B' : variant === 'botanical' ? '#34D399' : '#4ADE80';

  return (
    <div className="relative w-full h-full min-h-[360px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#13251D] border border-white/10 flex items-center justify-center p-6">
      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[580px]"
        role="img"
        aria-label="Architectural residential property perimeter protection diagram"
      >
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor={variant === 'termite' ? '#B45309' : '#2E7D32'} stopOpacity="0.42" />
            <stop offset="100%" stopColor="#13251D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="shieldFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={domeStroke} stopOpacity="0.16" />
            <stop offset="100%" stopColor="#2E7D32" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <rect width="640" height="480" fill="url(#heroGlow)" />

        {/* Ground Contour Rings */}
        <ellipse cx="320" cy="368" rx="260" ry="62" stroke={domeStroke} strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="6 6" />
        <ellipse cx="320" cy="368" rx="205" ry="44" stroke="#86EFAC" strokeOpacity="0.32" strokeWidth="1.5" />

        {/* Protective Perimeter Dome */}
        <path
          d="M115 362C115 210 205 112 320 112C435 112 525 210 525 362"
          stroke={domeStroke}
          strokeOpacity="0.52"
          strokeWidth="2"
          strokeDasharray="8 6"
          fill="url(#shieldFill)"
        />

        {/* Modern House Elevation */}
        <rect x="175" y="220" width="290" height="145" rx="4" fill="#1B3227" stroke="#6EE7B7" strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M150 225L320 130L490 225H150Z" fill="#234133" stroke="#6EE7B7" strokeOpacity="0.6" strokeWidth="2" />
        <rect x="292" y="280" width="56" height="85" rx="3" fill="#0F1F18" stroke="#F59E0B" strokeWidth="1.5" />
        <circle cx="337" cy="324" r="3" fill="#F59E0B" />

        {/* Warm Lit Windows */}
        <rect x="204" y="255" width="58" height="52" rx="3" fill="#FEF3C7" fillOpacity="0.88" />
        <line x1="233" y1="255" x2="233" y2="307" stroke="#1B3227" strokeWidth="2" />
        <line x1="204" y1="281" x2="262" y2="281" stroke="#1B3227" strokeWidth="2" />

        <rect x="378" y="255" width="58" height="52" rx="3" fill="#FEF3C7" fillOpacity="0.88" />
        <line x1="407" y1="255" x2="407" y2="307" stroke="#1B3227" strokeWidth="2" />
        <line x1="378" y1="281" x2="436" y2="281" stroke="#1B3227" strokeWidth="2" />

        {/* Sub-slab Termite Trenching Highlight when termite slide active */}
        {variant === 'termite' && (
          <path d="M165 368H475" stroke="#F59E0B" strokeWidth="4" strokeDasharray="10 6" strokeLinecap="round" />
        )}

        {/* Perimeter Monitoring Nodes */}
        <g>
          <circle cx="155" cy="364" r="10" fill="#13251D" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="155" cy="364" r="4" fill="#F59E0B" />
          <circle cx="485" cy="364" r="10" fill="#13251D" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="485" cy="364" r="4" fill="#F59E0B" />
          <circle cx="320" cy="112" r="18" fill="#2E7D32" stroke="#A7F3D0" strokeWidth="2" />
          <path d="M312 112L317.5 117.5L329 106" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Architectural Trees */}
        <circle cx="118" cy="300" r="28" fill="#1F4D37" stroke="#4ADE80" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="115" y="325" width="6" height="40" fill="#375A47" />
        <circle cx="522" cy="295" r="32" fill="#1F4D37" stroke="#4ADE80" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="519" y="324" width="6" height="41" fill="#375A47" />

        {/* Inspection Crosshair Accent */}
        <circle cx="436" cy="166" r="24" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="436" y1="136" x2="436" y2="196" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="406" y1="166" x2="466" y2="166" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1" />
      </svg>
    </div>
  );
};

export const AboutInspectionIllustration: React.FC = () => (
  <div className="relative w-full h-full min-h-[340px] rounded-xl overflow-hidden bg-[#EBF2EC] border border-[#D4E0D6] flex items-center justify-center p-8">
    <svg
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-[460px]"
      role="img"
      aria-label="Certified structural moisture and pest barrier inspection illustration"
    >
      {/* Background Blueprint Grid */}
      <rect x="24" y="24" width="472" height="372" rx="12" fill="#FFFFFF" stroke="#CFE0D2" strokeWidth="1.5" />
      <path d="M24 96H496M24 168H496M24 240H496M24 312H496" stroke="#EEF4EF" strokeWidth="1" />
      <path d="M118 24V396M212 24V396M306 24V396M400 24V396" stroke="#EEF4EF" strokeWidth="1" />

      {/* Foundation & Timber Cross Section */}
      <rect x="68" y="255" width="384" height="58" rx="4" fill="#1B4332" />
      <rect x="68" y="218" width="384" height="37" fill="#D8E5DA" stroke="#2E7D32" strokeWidth="1.5" />
      <rect x="92" y="106" width="24" height="112" fill="#E6EFE7" stroke="#2E7D32" strokeWidth="1.5" />
      <rect x="248" y="106" width="24" height="112" fill="#E6EFE7" stroke="#2E7D32" strokeWidth="1.5" />
      <rect x="404" y="106" width="24" height="112" fill="#E6EFE7" stroke="#2E7D32" strokeWidth="1.5" />
      <rect x="76" y="88" width="368" height="20" rx="3" fill="#2E7D32" />

      {/* Thermal Scan Arc */}
      <circle cx="260" cy="218" r="76" fill="#2E7D32" fillOpacity="0.08" stroke="#2E7D32" strokeWidth="1.5" strokeDasharray="5 5" />
      <circle cx="260" cy="218" r="42" fill="#F59E0B" fillOpacity="0.14" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="260" cy="218" r="10" fill="#2E7D32" />

      {/* Checkpoints */}
      <rect x="134" y="138" width="96" height="38" rx="6" fill="#FFFFFF" stroke="#D4E0D6" strokeWidth="1.5" />
      <circle cx="152" cy="157" r="7" fill="#2E7D32" />
      <path d="M148.5 157L151 159.5L155.5 154.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="166" y="150" width="48" height="5" rx="2.5" fill="#14201A" />
      <rect x="166" y="160" width="32" height="4" rx="2" fill="#64746B" />

      <rect x="304" y="138" width="96" height="38" rx="6" fill="#FFFFFF" stroke="#D4E0D6" strokeWidth="1.5" />
      <circle cx="322" cy="157" r="7" fill="#F59E0B" />
      <rect x="336" y="150" width="48" height="5" rx="2.5" fill="#14201A" />
      <rect x="336" y="160" width="36" height="4" rx="2" fill="#64746B" />

      {/* Foundation Barrier Dots */}
      <circle cx="110" cy="284" r="5" fill="#A7F3D0" />
      <circle cx="160" cy="284" r="5" fill="#A7F3D0" />
      <circle cx="210" cy="284" r="5" fill="#A7F3D0" />
      <circle cx="260" cy="284" r="5" fill="#F59E0B" />
      <circle cx="310" cy="284" r="5" fill="#A7F3D0" />
      <circle cx="360" cy="284" r="5" fill="#A7F3D0" />
      <circle cx="410" cy="284" r="5" fill="#A7F3D0" />
    </svg>
  </div>
);

export const ServiceGlyph: React.FC<{
  visualKey: 'termite' | 'bedbug' | 'mosquito' | 'cockroach' | 'rodent' | 'fumigation';
  className?: string;
}> = ({ visualKey, className = 'w-11 h-11' }) => {
  switch (visualKey) {
    case 'termite':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect width="44" height="44" rx="10" fill="#EAF3EC" />
          <path d="M12 16H32V30H12V16Z" stroke="#1B4332" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 20H28M16 25H24" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 10L26 16H18L22 10Z" fill="#F59E0B" />
        </svg>
      );
    case 'bedbug':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect width="44" height="44" rx="10" fill="#EAF3EC" />
          <rect x="11" y="18" width="22" height="11" rx="2" stroke="#1B4332" strokeWidth="2" />
          <path d="M14 18V14C14 12.9 14.9 12 16 12H28C29.1 12 30 12.9 30 14V18" stroke="#2E7D32" strokeWidth="2" />
          <path d="M13 29V32M31 29V32" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
          <circle cx="29" cy="15" r="2.5" fill="#F59E0B" />
        </svg>
      );
    case 'mosquito':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect width="44" height="44" rx="10" fill="#EAF3EC" />
          <circle cx="22" cy="22" r="9" stroke="#2E7D32" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M22 13V31M13 22H31" stroke="#1B4332" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="22" cy="22" r="3" fill="#F59E0B" />
        </svg>
      );
    case 'cockroach':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect width="44" height="44" rx="10" fill="#EAF3EC" />
          <path d="M14 14L30 14L28 31H16L14 14Z" stroke="#1B4332" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 21L21 23L26 18" stroke="#2E7D32" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="12" r="2.5" fill="#F59E0B" />
        </svg>
      );
    case 'rodent':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect width="44" height="44" rx="10" fill="#EAF3EC" />
          <path d="M12 29H32" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 29V21C16 17.7 18.7 15 22 15C25.3 15 28 17.7 28 21V29" stroke="#2E7D32" strokeWidth="2" />
          <circle cx="22" cy="22" r="2.5" fill="#F59E0B" />
        </svg>
      );
    case 'fumigation':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect width="44" height="44" rx="10" fill="#EAF3EC" />
          <rect x="12" y="13" width="20" height="19" rx="2" stroke="#1B4332" strokeWidth="2" />
          <path d="M12 19H32M18 13V32" stroke="#2E7D32" strokeWidth="1.8" />
          <circle cx="26" cy="25" r="2.5" fill="#F59E0B" />
        </svg>
      );
  }
};

export const CaseStudyVisual: React.FC<{
  visualKey: 'hospitality' | 'warehouse' | 'heritage';
}> = ({ visualKey }) => {
  const configs = {
    hospitality: {
      bg: '#162920',
      accent: '#F59E0B',
      line: '#6EE7B7',
      label: 'Hospitality Thermal Shield',
    },
    warehouse: {
      bg: '#142229',
      accent: '#34D399',
      line: '#93C5FD',
      label: 'HACCP Commercial Seal',
    },
    heritage: {
      bg: '#1E281B',
      accent: '#F59E0B',
      line: '#A7F3D0',
      label: 'Timber Structural Barrier',
    },
  };
  const cfg = configs[visualKey];

  return (
    <div
      className="w-full aspect-[4/3] rounded-t-xl overflow-hidden flex items-center justify-center p-6"
      style={{ backgroundColor: cfg.bg }}
    >
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-label={cfg.label}>
        <rect x="24" y="24" width="272" height="172" rx="8" stroke={cfg.line} strokeOpacity="0.28" strokeWidth="1.5" />
        {visualKey === 'hospitality' && (
          <>
            <rect x="64" y="54" width="192" height="118" rx="4" fill="#1F3B2E" stroke={cfg.line} strokeOpacity="0.5" strokeWidth="1.5" />
            <rect x="86" y="76" width="32" height="24" rx="2" fill="#FEF3C7" fillOpacity="0.85" />
            <rect x="144" y="76" width="32" height="24" rx="2" fill="#FEF3C7" fillOpacity="0.85" />
            <rect x="202" y="76" width="32" height="24" rx="2" fill="#FEF3C7" fillOpacity="0.85" />
            <rect x="86" y="116" width="32" height="24" rx="2" fill="#FEF3C7" fillOpacity="0.55" />
            <rect x="144" y="116" width="32" height="24" rx="2" fill={cfg.accent} />
            <rect x="202" y="116" width="32" height="24" rx="2" fill="#FEF3C7" fillOpacity="0.55" />
          </>
        )}
        {visualKey === 'warehouse' && (
          <>
            <path d="M48 164H272" stroke={cfg.line} strokeOpacity="0.45" strokeWidth="2" />
            <rect x="64" y="76" width="192" height="88" rx="3" fill="#1C313B" stroke={cfg.line} strokeOpacity="0.5" strokeWidth="1.5" />
            <rect x="84" y="106" width="46" height="58" fill="#102028" stroke={cfg.accent} strokeWidth="1.5" />
            <rect x="144" y="106" width="46" height="58" fill="#102028" stroke={cfg.accent} strokeWidth="1.5" />
            <rect x="208" y="96" width="28" height="22" rx="2" fill={cfg.accent} fillOpacity="0.85" />
          </>
        )}
        {visualKey === 'heritage' && (
          <>
            <path d="M68 112L160 52L252 112" stroke={cfg.line} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="84" y="112" width="152" height="62" fill="#283823" stroke={cfg.line} strokeOpacity="0.5" strokeWidth="1.5" />
            <rect x="142" y="128" width="36" height="46" fill="#162113" stroke={cfg.accent} strokeWidth="1.5" />
            <line x1="68" y1="174" x2="252" y2="174" stroke={cfg.accent} strokeWidth="2.5" strokeDasharray="6 4" />
          </>
        )}
      </svg>
    </div>
  );
};

export const ProductVisual: React.FC<{
  visualKey: 'spray' | 'mesh' | 'bait' | 'stakes';
}> = ({ visualKey }) => (
  <div className="w-full aspect-[4/3] rounded-lg bg-[#EFF4F0] border border-[#DCE4DD] flex items-center justify-center p-5">
    <svg viewBox="0 0 180 130" fill="none" className="w-36 h-28" aria-hidden="true">
      {visualKey === 'spray' && (
        <>
          <rect x="66" y="42" width="48" height="70" rx="8" fill="#1B4332" />
          <rect x="74" y="58" width="32" height="36" rx="3" fill="#FFFFFF" />
          <rect x="82" y="26" width="16" height="16" rx="2" fill="#2E7D32" />
          <path d="M74 26H112L106 18H80L74 26Z" fill="#F59E0B" />
          <circle cx="90" cy="76" r="8" fill="#2E7D32" />
        </>
      )}
      {visualKey === 'mesh' && (
        <>
          <ellipse cx="90" cy="84" rx="44" ry="18" fill="#B45309" fillOpacity="0.22" />
          <rect x="50" y="38" width="80" height="48" rx="24" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="90" cy="62" rx="18" ry="12" fill="#EFF4F0" stroke="#92400E" strokeWidth="2" />
          <path d="M58 54L122 54M58 70L122 70" stroke="#FDE68A" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
        </>
      )}
      {visualKey === 'bait' && (
        <>
          <rect x="44" y="44" width="92" height="48" rx="24" fill="#1B4332" stroke="#2E7D32" strokeWidth="2" />
          <circle cx="70" cy="68" r="10" fill="#F59E0B" />
          <circle cx="110" cy="68" r="10" fill="#A7F3D0" />
          <circle cx="70" cy="68" r="4" fill="#14201A" />
        </>
      )}
      {visualKey === 'stakes' && (
        <>
          <path d="M56 30H76V84L66 106L56 84V30Z" fill="#2E7D32" />
          <path d="M84 24H104V78L94 100L84 78V24Z" fill="#1B4332" />
          <path d="M112 34H132V88L122 110L112 88V34Z" fill="#2E7D32" />
          <rect x="53" y="26" width="26" height="8" rx="2" fill="#F59E0B" />
          <rect x="81" y="20" width="26" height="8" rx="2" fill="#F59E0B" />
          <rect x="109" y="30" width="26" height="8" rx="2" fill="#F59E0B" />
        </>
      )}
    </svg>
  </div>
);

export const TechnicianAvatar: React.FC<{
  name: string;
  accentColor: string;
}> = ({ name, accentColor }) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="w-full aspect-[4/3] rounded-t-xl bg-[#EAF3EC] border-b border-[#DCE4DD] flex items-center justify-center p-6 relative overflow-hidden">
      <svg viewBox="0 0 240 180" fill="none" className="w-full h-full max-w-[220px]" aria-hidden="true">
        <circle cx="120" cy="90" r="66" fill="#FFFFFF" stroke="#CFE0D2" strokeWidth="1.5" />
        <path
          d="M66 154C66 124 90 108 120 108C150 108 174 124 174 154"
          fill="#1B4332"
        />
        <circle cx="120" cy="76" r="26" fill="#D8E5DA" stroke="#1B4332" strokeWidth="2" />
        <path d="M104 124L120 136L136 124" stroke="#A7F3D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="150" y="34" width="38" height="22" rx="4" fill={accentColor} />
        <text
          x="169"
          y="49"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
        >
          {initials}
        </text>
      </svg>
    </div>
  );
};

