/**
 * Spinning vinyl record with a tonearm. The label (mascot + printed text) turns
 * with the disc; the light reflections stay put, like a real record under a lamp.
 * `active` = fast spin and the needle drops on the record (hover / drag).
 */
export function VinylDisc({ active = false }: { active?: boolean }) {
  return (
    <div aria-hidden className="relative mx-auto h-44 w-[15rem] md:h-52 md:w-[17rem]">
      {/* record */}
      <div
        className="absolute left-0 top-0 aspect-square h-full rounded-full"
        style={{ boxShadow: "0 0 0 1px #343a30, 0 18px 38px rgba(0,0,0,.7)" }}
      >
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 h-full w-full"
          style={{ animation: `spin-disc ${active ? 1.8 : 4.2}s linear infinite` }}
        >
          <defs>
            <radialGradient id="vg" cx="50%" cy="50%" r="50%">
              <stop offset="34%" stopColor="#10130f" />
              <stop offset="100%" stopColor="#1a1e17" />
            </radialGradient>
            <path id="vtext" d="M100,100 m-26,0 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0" />
          </defs>
          <circle cx="100" cy="100" r="99" fill="url(#vg)" />
          {/* grooves */}
          {Array.from({ length: 30 }).map((_, i) => (
            <circle
              key={i}
              cx="100"
              cy="100"
              r={40 + i * 1.9}
              fill="none"
              stroke={i % 3 === 0 ? "#272c23" : "#0b0d0a"}
              strokeWidth=".7"
            />
          ))}
          {/* gaps between tracks */}
          {[56, 71, 86].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#050605" strokeWidth="1.6" />
          ))}
          <circle cx="100" cy="100" r="96" fill="none" stroke="#2c3228" strokeWidth="1.2" />
          {/* label */}
          <circle cx="100" cy="100" r="36" fill="#0b0e0a" stroke="#99FF33" strokeWidth="1.6" />
          <circle cx="100" cy="100" r="32.5" fill="none" stroke="#99FF33" strokeWidth=".5" opacity=".6" />
          <text fontFamily="Roboto Mono, monospace" fontSize="5.2" letterSpacing="1.1" fill="#99FF33">
            <textPath href="#vtext" startOffset="0">TÖLM RECORDS ★ SIDE A ★ 33⅓ RPM ★</textPath>
          </text>
          <image href="/logos/mascota-verde.png" x="84" y="74" width="32" height="28.4" />
          <circle cx="100" cy="100" r="3.2" fill="#050605" stroke="#8c9186" strokeWidth=".8" />
        </svg>
        {/* fixed light reflections */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            mixBlendMode: "screen",
            background:
              "conic-gradient(from 35deg, transparent 0 5%, rgba(255,255,255,.20) 9%, transparent 15% 55%, rgba(255,255,255,.15) 59%, transparent 65%)",
            WebkitMaskImage: "radial-gradient(circle, transparent 0 36%, #000 37%)",
            maskImage: "radial-gradient(circle, transparent 0 36%, #000 37%)",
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
          <rect x="88" y="6" width="9" height="30" rx="3" fill="#3b4137" stroke="#5c6357" strokeWidth=".8" />
          <path d="M92.5 26 C 92 70, 60 100, 26 128" fill="none" stroke="#c9cdc0" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M92.5 26 C 92 70, 60 100, 26 128" fill="none" stroke="#7d8377" strokeWidth="1" strokeLinecap="round" transform="translate(1.2 0)" />
          <rect x="17" y="124" width="17" height="11" rx="2" fill="#0b0e0a" stroke="#99FF33" strokeWidth="1.2" transform="rotate(-28 25 129)" />
        </g>
        <circle cx="92" cy="26" r="13" fill="#1b2018" stroke="#5c6357" strokeWidth="1.4" />
        <circle cx="92" cy="26" r="5" fill="#99FF33" />
      </svg>
    </div>
  );
}
