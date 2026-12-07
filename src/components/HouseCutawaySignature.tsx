import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, ServiceId } from '../data/siteData';

interface HouseCutawaySignatureProps {
  onSelectServiceForQuote: (serviceId: ServiceId) => void;
  compact?: boolean;
}

export function HouseCutawaySignature({
  onSelectServiceForQuote,
  compact = false,
}: HouseCutawaySignatureProps) {
  const [activeId, setActiveId] = useState<ServiceId>('repairs');

  const activeService =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const isRepairs = activeId === 'repairs';
  const isInstall = activeId === 'installations';
  const isMaint = activeId === 'maintenance';

  return (
    <div className={compact ? 'py-14 md:py-20' : 'pt-20 pb-20 md:pt-28 md:pb-24'}>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left / Top: Architectural House Cutaway Diagram */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-[34px] font-semibold leading-[1.02] tracking-tight text-[#F3F4EF] sm:text-[42px]">
                See What Each Service Protects Inside Your Home
              </h2>
              <span className="text-xs font-medium text-[#C7D0C9] whitespace-nowrap">
                Select a system or click a roof zone
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[8px] border border-[#F3F4EF]/15 bg-[#121D16] p-4 sm:p-6">
              <svg
                viewBox="0 0 760 460"
                className="h-auto w-full select-none"
                role="img"
                aria-label={`Architectural house cross-section highlighting ${activeService.cutawaySystemName}`}
              >
                <defs>
                  {/* Warm architectural illumination gradients */}
                  <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E3A93E" stopOpacity="0.48" />
                    <stop offset="65%" stopColor="#B8862B" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#B8862B" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="ceilingGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#D89F38" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#B8862B" stopOpacity="0.03" />
                  </linearGradient>
                  <linearGradient id="roofAssemblyGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#B8862B" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#E8B858" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#B8862B" stopOpacity="0.85" />
                  </linearGradient>
                  <pattern
                    id="blueprintGrid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="#F3F4EF"
                      strokeOpacity="0.045"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Technical drafting grid background */}
                <rect x="0" y="0" width="760" height="460" fill="url(#blueprintGrid)" />

                {/* Ground baseline */}
                <line
                  x1="36"
                  y1="414"
                  x2="724"
                  y2="414"
                  stroke="#F3F4EF"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />

                {/* Foundation slab */}
                <rect
                  x="116"
                  y="398"
                  width="528"
                  height="16"
                  fill="#1C2C22"
                  stroke="#F3F4EF"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* Main House Exterior Walls */}
                <rect
                  x="128"
                  y="224"
                  width="504"
                  height="174"
                  fill="#17241C"
                  stroke="#F3F4EF"
                  strokeOpacity="0.4"
                  strokeWidth="1.75"
                />

                {/* Interior Room Partition Walls */}
                <line
                  x1="332"
                  y1="224"
                  x2="332"
                  y2="398"
                  stroke="#F3F4EF"
                  strokeOpacity="0.26"
                  strokeWidth="1.5"
                />
                <line
                  x1="502"
                  y1="224"
                  x2="502"
                  y2="398"
                  stroke="#F3F4EF"
                  strokeOpacity="0.26"
                  strokeWidth="1.5"
                />

                {/* Room Interior Illumination based on Active Service */}
                {/* Room 1: Living Room (Left) - lights up strongly on Repairs (leak zone under chimney/valley) & gently on Installations */}
                <rect
                  x="130"
                  y="226"
                  width="200"
                  height="170"
                  fill="url(#ceilingGlow)"
                  className="transition-opacity duration-300"
                  style={{ opacity: isRepairs ? 0.95 : isInstall ? 0.45 : 0.12 }}
                />

                {/* Room 2: Center Hall / Kitchen - lights up on Installations & Maintenance (attic heat relief) */}
                <rect
                  x="334"
                  y="226"
                  width="166"
                  height="170"
                  fill="url(#ceilingGlow)"
                  className="transition-opacity duration-300"
                  style={{ opacity: isInstall ? 0.55 : isMaint ? 0.45 : 0.1 }}
                />

                {/* Room 3: Bedroom (Right) - lights up on Installations & Maintenance (eave/drainage protection) */}
                <rect
                  x="504"
                  y="226"
                  width="126"
                  height="170"
                  fill="url(#ceilingGlow)"
                  className="transition-opacity duration-300"
                  style={{ opacity: isInstall ? 0.55 : isMaint ? 0.65 : 0.1 }}
                />

                {/* Quiet Architectural Interior Furniture Outlines for Human Scale */}
                {/* Living room sofa & framed window */}
                <rect
                  x="164"
                  y="272"
                  width="64"
                  height="52"
                  fill="none"
                  stroke="#F3F4EF"
                  strokeOpacity="0.22"
                  strokeWidth="1.25"
                />
                <line
                  x1="196"
                  y1="272"
                  x2="196"
                  y2="324"
                  stroke="#F3F4EF"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                />
                <path
                  d="M158 398 V364 H268 V398 M168 364 V352 H258 V364"
                  fill="none"
                  stroke="#F3F4EF"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
                {/* Center dining table */}
                <path
                  d="M372 398 V366 H462 V398 M364 366 H470"
                  fill="none"
                  stroke="#F3F4EF"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
                {/* Right room window & bed frame */}
                <rect
                  x="546"
                  y="272"
                  width="46"
                  height="48"
                  fill="none"
                  stroke="#F3F4EF"
                  strokeOpacity="0.22"
                  strokeWidth="1.25"
                />
                <path
                  d="M524 398 V372 H612 V398 M524 372 V356 H542 V372"
                  fill="none"
                  stroke="#F3F4EF"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />

                {/* Subtle room labels */}
                <text
                  x="230"
                  y="344"
                  textAnchor="middle"
                  fill="#F3F4EF"
                  fillOpacity={isRepairs ? '0.88' : '0.38'}
                  fontSize="11"
                  fontFamily="Instrument Sans, sans-serif"
                  letterSpacing="0.06em"
                >
                  LIVING ROOM
                </text>
                <text
                  x="417"
                  y="344"
                  textAnchor="middle"
                  fill="#F3F4EF"
                  fillOpacity={isInstall || isMaint ? '0.8' : '0.38'}
                  fontSize="11"
                  fontFamily="Instrument Sans, sans-serif"
                  letterSpacing="0.06em"
                >
                  MAIN LIVING
                </text>
                <text
                  x="567"
                  y="344"
                  textAnchor="middle"
                  fill="#F3F4EF"
                  fillOpacity={isMaint || isInstall ? '0.82' : '0.38'}
                  fontSize="11"
                  fontFamily="Instrument Sans, sans-serif"
                  letterSpacing="0.06em"
                >
                  BEDROOM
                </text>

                {/* Attic Space Triangle (Cutaway Interior) */}
                <polygon
                  points="128,224 380,82 632,224"
                  fill="#152119"
                  stroke="#F3F4EF"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* Attic Illumination Glow */}
                <polygon
                  points="132,222 380,86 628,222"
                  fill="url(#amberGlow)"
                  className="transition-opacity duration-300"
                  style={{ opacity: isInstall ? 0.8 : isMaint ? 0.72 : 0.45 }}
                />

                {/* Attic Structural Trusses & King Post */}
                <g stroke="#F3F4EF" strokeOpacity="0.26" strokeWidth="1.4">
                  <line x1="380" y1="84" x2="380" y2="224" />
                  <line x1="254" y1="154" x2="254" y2="224" />
                  <line x1="506" y1="154" x2="506" y2="224" />
                  <line x1="254" y1="224" x2="380" y2="152" />
                  <line x1="506" y1="224" x2="380" y2="152" />
                  <line x1="194" y1="188" x2="254" y2="224" />
                  <line x1="566" y1="188" x2="506" y2="224" />
                </g>

                {/* Attic Ceiling Insulation Layer */}
                <rect
                  x="130"
                  y="214"
                  width="500"
                  height="10"
                  fill="#24372B"
                  stroke="#F3F4EF"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />

                {/* Chimney Stack on Left Slope */}
                <g
                  onClick={() => setActiveId('repairs')}
                  className="cursor-pointer"
                >
                  <rect
                    x="208"
                    y="72"
                    width="44"
                    height="98"
                    fill="#1D2C23"
                    stroke={isRepairs ? '#E8B858' : '#F3F4EF'}
                    strokeOpacity={isRepairs ? 0.95 : 0.42}
                    strokeWidth={isRepairs ? 2 : 1.5}
                  />
                  {/* Chimney cap */}
                  <rect
                    x="202"
                    y="66"
                    width="56"
                    height="7"
                    fill="#26382D"
                    stroke={isRepairs ? '#E8B858' : '#F3F4EF'}
                    strokeOpacity={isRepairs ? 0.9 : 0.4}
                    strokeWidth="1.2"
                  />
                  {/* Brick joint lines */}
                  <line x1="208" y1="90" x2="252" y2="90" stroke="#F3F4EF" strokeOpacity="0.18" />
                  <line x1="208" y1="108" x2="252" y2="108" stroke="#F3F4EF" strokeOpacity="0.18" />
                  <line x1="208" y1="126" x2="252" y2="126" stroke="#F3F4EF" strokeOpacity="0.18" />
                </g>

                {/* Main Roof Deck & Outer Shingle Assembly (Clickable -> Installations) */}
                <g
                  onClick={() => setActiveId('installations')}
                  className="cursor-pointer"
                >
                  {/* Structural roof deck thickness */}
                  <polyline
                    points="88,246 380,82 672,246"
                    fill="none"
                    stroke={isInstall ? '#E8B858' : '#F3F4EF'}
                    strokeOpacity={isInstall ? 1 : 0.52}
                    strokeWidth={isInstall ? 10 : 8}
                    strokeLinejoin="miter"
                    className="transition-all duration-300"
                  />
                  {/* Outer shingle / metal cap course */}
                  <polyline
                    points="82,238 380,71 678,238"
                    fill="none"
                    stroke={isInstall ? 'url(#roofAssemblyGlow)' : '#94A69A'}
                    strokeOpacity={isInstall ? 1 : 0.72}
                    strokeWidth={isInstall ? 7 : 5}
                    strokeLinejoin="miter"
                    className="transition-all duration-300"
                  />
                  {/* Ridge cap peak */}
                  <path
                    d="M360 80 L380 68 L400 80"
                    fill="none"
                    stroke={isInstall || isMaint ? '#F2C56A' : '#F3F4EF'}
                    strokeWidth="4"
                    strokeLinecap="square"
                  />
                </g>

                {/* Soffit, Fascia & Perimeter Gutters (Clickable -> Maintenance) */}
                <g
                  onClick={() => setActiveId('maintenance')}
                  className="cursor-pointer"
                >
                  {/* Left eave soffit & gutter */}
                  <line
                    x1="88"
                    y1="246"
                    x2="128"
                    y2="246"
                    stroke={isMaint ? '#F2C56A' : '#F3F4EF'}
                    strokeOpacity={isMaint ? 1 : 0.45}
                    strokeWidth={isMaint ? 3 : 1.5}
                  />
                  <path
                    d="M78 242 H92 V253 H80 Z"
                    fill={isMaint ? '#B8862B' : '#24372B'}
                    stroke={isMaint ? '#F2C56A' : '#F3F4EF'}
                    strokeOpacity={isMaint ? 1 : 0.5}
                    strokeWidth="1.5"
                  />
                  {/* Left downspout */}
                  <path
                    d="M86 253 V266 L122 276 V408 L106 412"
                    fill="none"
                    stroke={isMaint ? '#E8B858' : '#F3F4EF'}
                    strokeOpacity={isMaint ? 0.95 : 0.35}
                    strokeWidth={isMaint ? 3 : 1.8}
                  />

                  {/* Right eave soffit & gutter */}
                  <line
                    x1="632"
                    y1="246"
                    x2="672"
                    y2="246"
                    stroke={isMaint ? '#F2C56A' : '#F3F4EF'}
                    strokeOpacity={isMaint ? 1 : 0.45}
                    strokeWidth={isMaint ? 3 : 1.5}
                  />
                  <path
                    d="M668 242 H682 L680 253 H668 Z"
                    fill={isMaint ? '#B8862B' : '#24372B'}
                    stroke={isMaint ? '#F2C56A' : '#F3F4EF'}
                    strokeOpacity={isMaint ? 1 : 0.5}
                    strokeWidth="1.5"
                  />
                  {/* Right downspout */}
                  <path
                    d="M674 253 V266 L638 276 V408 L654 412"
                    fill="none"
                    stroke={isMaint ? '#E8B858' : '#F3F4EF'}
                    strokeOpacity={isMaint ? 0.95 : 0.35}
                    strokeWidth={isMaint ? 3 : 1.8}
                  />
                </g>

                {/* SERVICE-SPECIFIC ACTIVE OVERLAYS & ARCHITECTURAL CALLOUTS */}

                {/* 1. REPAIRS ACTIVE OVERLAY */}
                <g
                  className="transition-opacity duration-300"
                  style={{ opacity: isRepairs ? 1 : 0, pointerEvents: 'none' }}
                >
                  {/* Flashing seal highlight around chimney & slope */}
                  <circle cx="230" cy="158" r="38" fill="url(#amberGlow)" />
                  <path
                    d="M196 176 L252 145 L252 164 L208 188 Z"
                    fill="#B8862B"
                    fillOpacity="0.6"
                    stroke="#F5CE7A"
                    strokeWidth="2"
                  />
                  {/* Moisture path traced down to ceiling joist */}
                  <path
                    d="M230 166 V218 L244 232"
                    fill="none"
                    stroke="#F5CE7A"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                  {/* Ceiling impact highlight bar over living room */}
                  <rect
                    x="184"
                    y="222"
                    width="110"
                    height="7"
                    rx="2"
                    fill="#E8B858"
                  />

                  {/* Callout 1: Chimney flashing */}
                  <line x1="242" y1="126" x2="108" y2="90" stroke="#E8B858" strokeWidth="1.2" />
                  <circle cx="242" cy="126" r="3.5" fill="#F5CE7A" />
                  <text
                    x="44"
                    y="82"
                    fill="#F3F4EF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Chimney &amp; valley flashing
                  </text>
                  <text
                    x="44"
                    y="98"
                    fill="#C7D0C9"
                    fontSize="11"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Resealed against driving rain
                  </text>

                  {/* Callout 2: Ceiling protection */}
                  <line x1="252" y1="226" x2="432" y2="206" stroke="#E8B858" strokeWidth="1.2" />
                  <circle cx="252" cy="226" r="3.5" fill="#F5CE7A" />
                  <text
                    x="440"
                    y="204"
                    fill="#F3F4EF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Interior ceiling protected
                  </text>
                  <text
                    x="440"
                    y="220"
                    fill="#C7D0C9"
                    fontSize="11"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Stops leaks before drywall stains
                  </text>
                </g>

                {/* 2. INSTALLATIONS ACTIVE OVERLAY */}
                <g
                  className="transition-opacity duration-300"
                  style={{ opacity: isInstall ? 1 : 0, pointerEvents: 'none' }}
                >
                  {/* Highlight beam across full ridge & slopes */}
                  <circle cx="380" cy="76" r="46" fill="url(#amberGlow)" />
                  {/* Underlayment dashed layer indicator */}
                  <polyline
                    points="96,242 380,82 664,242"
                    fill="none"
                    stroke="#FFF4D8"
                    strokeWidth="2"
                    strokeDasharray="7 5"
                  />

                  {/* Callout 1: Peak & Ridge Cap */}
                  <line x1="392" y1="74" x2="486" y2="46" stroke="#E8B858" strokeWidth="1.2" />
                  <circle cx="392" cy="74" r="3.5" fill="#F5CE7A" />
                  <text
                    x="494"
                    y="44"
                    fill="#F3F4EF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Ridge cap &amp; full shingle assembly
                  </text>
                  <text
                    x="494"
                    y="60"
                    fill="#C7D0C9"
                    fontSize="11"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Continuous weather-tight barrier
                  </text>

                  {/* Callout 2: Decking & Underlayment */}
                  <line x1="518" y1="158" x2="606" y2="122" stroke="#E8B858" strokeWidth="1.2" />
                  <circle cx="518" cy="158" r="3.5" fill="#F5CE7A" />
                  <text
                    x="612"
                    y="120"
                    fill="#F3F4EF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Verified deck
                  </text>
                  <text
                    x="612"
                    y="136"
                    fill="#C7D0C9"
                    fontSize="11"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    + synthetic underlayment
                  </text>
                </g>

                {/* 3. MAINTENANCE ACTIVE OVERLAY */}
                <g
                  className="transition-opacity duration-300"
                  style={{ opacity: isMaint ? 1 : 0, pointerEvents: 'none' }}
                >
                  {/* Airflow arrows from soffits up through attic and out ridge vent */}
                  <path
                    d="M112 246 C152 224, 240 164, 366 96"
                    fill="none"
                    stroke="#F2C56A"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M648 246 C608 224, 520 164, 394 96"
                    fill="none"
                    stroke="#F2C56A"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                  />
                  {/* Ridge exhaust vent arrows */}
                  <path
                    d="M370 64 L370 42 M380 62 L380 38 M390 64 L390 42"
                    stroke="#F5CE7A"
                    strokeWidth="2"
                    strokeLinecap="square"
                  />
                  <circle cx="380" cy="68" r="26" fill="url(#amberGlow)" />
                  <circle cx="674" cy="248" r="24" fill="url(#amberGlow)" />
                  <circle cx="86" cy="248" r="24" fill="url(#amberGlow)" />

                  {/* Callout 1: Ridge Vent Exhaust */}
                  <line x1="396" y1="54" x2="478" y2="42" stroke="#E8B858" strokeWidth="1.2" />
                  <circle cx="396" cy="54" r="3.5" fill="#F5CE7A" />
                  <text
                    x="486"
                    y="40"
                    fill="#F3F4EF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Ridge vent heat exhaust
                  </text>
                  <text
                    x="486"
                    y="56"
                    fill="#C7D0C9"
                    fontSize="11"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Reduces trapped Texas attic heat
                  </text>

                  {/* Callout 2: Perimeter Drainage */}
                  <line x1="664" y1="262" x2="556" y2="294" stroke="#E8B858" strokeWidth="1.2" />
                  <circle cx="664" cy="262" r="3.5" fill="#F5CE7A" />
                  <text
                    x="374"
                    y="296"
                    fill="#F3F4EF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Soffit intake &amp; gutter runoff
                  </text>
                  <text
                    x="374"
                    y="312"
                    fill="#C7D0C9"
                    fontSize="11"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Keeps eaves dry and clear
                  </text>
                </g>

                {/* Interactive Zone Hotspots Hint */}
                <text
                  x="380"
                  y="442"
                  textAnchor="middle"
                  fill="#C7D0C9"
                  fillOpacity="0.7"
                  fontSize="11"
                  fontFamily="Instrument Sans, sans-serif"
                >
                  Interactive architectural cutaway: click chimney, roof slope, or gutters to switch systems
                </text>
              </svg>
            </div>
          </div>

          {/* Right: Interactive Service System Selector & Concrete Details */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-3">
              {SERVICES.map((service) => {
                const selected = service.id === activeId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-pressed={selected}
                    className={`w-full rounded-[7px] border px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8862B] ${
                      selected
                        ? 'border-[#B8862B] bg-[#223529] text-[#F3F4EF]'
                        : 'border-[#F3F4EF]/14 bg-[#18261D] text-[#C7D0C9] hover:border-[#F3F4EF]/30 hover:text-[#F3F4EF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[24px] font-semibold leading-tight tracking-tight">
                        {service.title}
                      </span>
                      <span
                        className={`text-xs font-medium whitespace-nowrap ${
                          selected ? 'text-[#E8B858]' : 'text-[#8FA095]'
                        }`}
                      >
                        {selected ? 'Active zone' : 'Inspect'}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-[15px] leading-snug ${
                        selected ? 'text-[#DCE3DD]' : 'text-[#9EAE9F]'
                      }`}
                    >
                      {service.cutawaySystemName}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-[#F3F4EF]/15 pt-6">
              <p className="text-[17px] leading-relaxed text-[#E7ECE8] max-w-[55ch]">
                {activeService.cutawayZoneDescription}
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#B9C5BC] max-w-[55ch]">
                {activeService.cutawayRoomImpact}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(activeService.id)}
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors duration-200 hover:bg-[#C99636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F4EF] whitespace-nowrap"
                >
                  <span>Get a quote for {activeService.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
