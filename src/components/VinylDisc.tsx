/**
 * Turntable platter + vinyl with a green label ("galleta") and a tonearm.
 * Platter, disc and label turn together; the light reflections stay put, like a
 * record under a lamp. `active` = fast spin and the needle drops on the record.
 */
export function VinylDisc({ active = false }: { active?: boolean }) {
  const grooves = Array.from({ length: 34 }, (_, i) => 46 + i * 1.42);
  const strobe = Array.from({ length: 72 }, (_, i) => i);
  return (
    <div aria-hidden className="relative mx-auto h-48 w-[16.5rem] md:h-56 md:w-[19rem]">
      {/* platter + record */}
      <div className="absolute left-0 top-0 aspect-square h-full">
        <svg
          viewBox="0 0 220 220"
          className="absolute -inset-[5%] h-[110%] w-[110%]"
          style={{ animation: `spin-disc ${active ? 1.6 : 4.2}s linear infinite`, filter: "drop-shadow(0 16px 22px rgba(0,0,0,.75))" }}
        >
          <defs>
            <radialGradient id="vd-body" cx="50%" cy="50%" r="50%">
              <stop offset="38%" stopColor="#0c0f0b" />
              <stop offset="100%" stopColor="#181c15" />
            </radialGradient>
            <radialGradient id="vd-label" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#b6ff5e" />
              <stop offset="1" stopColor="#8ee82a" />
            </radialGradient>
            <filter id="vd-ink" colorInterpolationFilters="sRGB">
              <feColorMatrix values="0 0 0 0 .043  0 0 0 0 .055  0 0 0 0 .039  0 0 0 1 0" />
            </filter>
            {/* upper arc reads left→right; lower arc is set on a bigger radius so it reads upright */}
            <path id="vd-top" d="M80,110 A30,30 0 0 1 140,110" />
            <path id="vd-bot" d="M76,110 A34,34 0 0 0 144,110" />
            <path id="vd-wax" d="M110,110 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" />
          </defs>

          {/* platter with strobe dots */}
          <circle cx="110" cy="110" r="108" fill="#161a13" stroke="#3a4136" strokeWidth="1" />
          <circle cx="110" cy="110" r="104" fill="none" stroke="#0a0c09" strokeWidth="1.2" />
          {strobe.map((i) => (
            <rect
              key={i}
              x="109.4"
              y="3.4"
              width="1.2"
              height={i % 6 === 0 ? 3.6 : 2}
              fill={i % 6 === 0 ? "#99FF33" : "#59614f"}
              transform={`rotate(${i * 5} 110 110)`}
            />
          ))}

          {/* vinyl */}
          <circle cx="110" cy="110" r="98" fill="url(#vd-body)" />
          <circle cx="110" cy="110" r="97.2" fill="none" stroke="#323a2d" strokeWidth="1.1" />
          {/* run-in smooth band */}
          <circle cx="110" cy="110" r="94" fill="none" stroke="#070806" strokeWidth="2" />
          {grooves.map((r, i) => (
            <circle
              key={r}
              cx="110"
              cy="110"
              r={r}
              fill="none"
              stroke={i % 4 === 0 ? "#2b3126" : i % 2 === 0 ? "#0a0c09" : "#171b14"}
              strokeWidth={i % 4 === 0 ? 0.55 : 0.8}
            />
          ))}
          {/* gaps between tracks */}
          {[61, 74, 87].map((r) => (
            <circle key={r} cx="110" cy="110" r={r} fill="none" stroke="#040504" strokeWidth="1.8" />
          ))}
          {/* dead wax */}
          <circle cx="110" cy="110" r="46" fill="#0d100c" />
          <circle cx="110" cy="110" r="45" fill="none" stroke="#242a20" strokeWidth=".5" />
          <text fontFamily="Roboto Mono, monospace" fontSize="2.6" letterSpacing=".8" fill="#454d3f">
            <textPath href="#vd-wax">TLM-001 · A · GDL · ℗ TÖLM RECORDS · HAND CUT · 33⅓ · NOTHING CAN BE US ·</textPath>
          </text>

          {/* label — the "galleta" */}
          <circle cx="110" cy="110" r="40.5" fill="#070806" />
          <circle cx="110" cy="110" r="39.5" fill="url(#vd-label)" />
          <circle cx="110" cy="110" r="39.5" fill="none" stroke="#0b0e0a" strokeWidth=".6" opacity=".55" />
          <circle cx="110" cy="110" r="36.6" fill="none" stroke="#0b0e0a" strokeWidth=".45" strokeDasharray="1.2 1.4" opacity=".7" />
          <text fontFamily="MuseoModerno, sans-serif" fontWeight="800" fontSize="5.6" letterSpacing="1.2" fill="#0b0e0a" textAnchor="middle">
            <textPath href="#vd-top" startOffset="50%">TÖLM RECORDS</textPath>
          </text>
          <text fontFamily="Roboto Mono, monospace" fontWeight="700" fontSize="3.1" letterSpacing=".9" fill="#0b0e0a" textAnchor="middle">
            <textPath href="#vd-bot" startOffset="50%">HOUSE ★ TECH HOUSE ★ GDL</textPath>
          </text>
          {/* mascot, printed in black ink */}
          <image
            href="/logos/mascota-verde.png"
            x="99"
            y="86"
            width="22"
            height="19.6"
            filter="url(#vd-ink)"
          />
          {/* side + speed */}
          <text x="110" y="119" fontFamily="MuseoModerno, sans-serif" fontWeight="800" fontSize="6" textAnchor="middle" fill="#0b0e0a">
            A
          </text>
          <text x="110" y="124.4" fontFamily="Roboto Mono, monospace" fontWeight="700" fontSize="2.6" letterSpacing=".7" textAnchor="middle" fill="#0b0e0a">
            SIDE · 33⅓ RPM
          </text>
          <line x1="93" y1="112.5" x2="105" y2="112.5" stroke="#0b0e0a" strokeWidth=".4" />
          <line x1="115" y1="112.5" x2="127" y2="112.5" stroke="#0b0e0a" strokeWidth=".4" />
          {/* spindle hole */}
          <circle cx="110" cy="110" r="3" fill="#050605" />
          <circle cx="110" cy="110" r="3" fill="none" stroke="#9aa093" strokeWidth=".7" />
        </svg>

        {/* fixed light reflections, off the label */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            mixBlendMode: "screen",
            background:
              "conic-gradient(from 30deg, transparent 0 4%, rgba(255,255,255,.07) 6%, rgba(255,255,255,.26) 9%, rgba(255,255,255,.07) 12%, transparent 15% 54%, rgba(255,255,255,.05) 56%, rgba(255,255,255,.20) 59%, rgba(255,255,255,.05) 62%, transparent 65%)",
            WebkitMaskImage: "radial-gradient(circle, transparent 0 41%, #000 42%, #000 99%, transparent 100%)",
            maskImage: "radial-gradient(circle, transparent 0 41%, #000 42%, #000 99%, transparent 100%)",
          }}
        />
      </div>

      {/* tonearm */}
      <svg viewBox="0 0 120 200" className="absolute right-0 top-[-6%] h-[104%] w-auto overflow-visible">
        <g
          style={{
            transformOrigin: "92px 26px",
            transform: `rotate(${active ? 0 : -24}deg)`,
            transition: "transform .7s cubic-bezier(.3,.7,.2,1)",
          }}
        >
          {/* counterweight */}
          <rect x="87" y="-12" width="11" height="17" rx="2.5" fill="#262b22" stroke="#5c6357" strokeWidth=".8" />
          <line x1="87" y1="-6" x2="98" y2="-6" stroke="#5c6357" strokeWidth=".6" />
          <line x1="87" y1="-1" x2="98" y2="-1" stroke="#5c6357" strokeWidth=".6" />
          <rect x="88" y="4" width="9" height="30" rx="3" fill="#3b4137" stroke="#5c6357" strokeWidth=".8" />
          {/* tube */}
          <path d="M92.5 26 C 92 70, 60 100, 26 128" fill="none" stroke="#2a2f26" strokeWidth="5.4" strokeLinecap="round" />
          <path d="M92.5 26 C 92 70, 60 100, 26 128" fill="none" stroke="#d3d7cb" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M91.6 26 C 91.2 70, 59 99, 25.4 126.6" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".9" strokeLinecap="round" />
          {/* headshell + cartridge + finger lift */}
          <g transform="rotate(-28 25 129)">
            <rect x="15" y="123" width="19" height="12" rx="2" fill="#0b0e0a" stroke="#99FF33" strokeWidth="1.2" />
            <rect x="19" y="135" width="9" height="4" rx="1" fill="#99FF33" />
            <path d="M34 126 q6 -1 7 4" fill="none" stroke="#c9cdc0" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="23.5" cy="129" r="1" fill="#99FF33" />
          </g>
        </g>
        {/* pivot */}
        <circle cx="92" cy="26" r="14" fill="#1b2018" stroke="#5c6357" strokeWidth="1.4" />
        <circle cx="92" cy="26" r="9" fill="none" stroke="#2f352b" strokeWidth="1" />
        <circle cx="92" cy="26" r="5" fill="#99FF33" />
        <circle cx="90.6" cy="24.6" r="1.4" fill="#fff" fillOpacity=".5" />
      </svg>
    </div>
  );
}
