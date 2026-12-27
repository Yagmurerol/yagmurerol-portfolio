import type { ReactNode } from "react";

const c = {
  forest: "#24352a",
  sage: "#7d8b78",
  pale: "#e6ece2",
  sand: "#d9c69c",
  cord: "#8f7a56",
  rain: "#2f6173",
  sky: "#a9c8d1",
  rust: "#b4533a",
  white: "#fbfcfa",
};

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const art: Record<string, { bg: string; draw: ReactNode }> = {
  lite: {
    bg: c.rain,
    draw: (
      <>
        <circle cx="385" cy="70" r="34" fill={c.sand} />
        <path d="M0 262h480v38H0z" fill={c.forest} />
        <path d="M92 246h296v16H92zM106 232h268v14H106z" fill={c.pale} />
        <path d="M240 46 390 112H90z" fill={c.pale} />
        <path d="M104 112h272v16H104z" fill={c.sand} />
        <circle cx="240" cy="87" r="12" fill={c.rain} />
        {[116, 160, 294, 338].map((x) => <path key={x} d={`M${x} 128h26v104h-26z`} fill={c.white} />)}
        <path d="M204 232v-54a36 36 0 0 1 72 0v54z" fill={c.forest} />
        <path d="M216 194h48v32h-48z" fill={c.sand} />
        <path d="M225 194v-12a15 15 0 0 1 30 0v12" fill="none" stroke={c.sand} strokeWidth="7" />
        <path d="M240 203v13" stroke={c.forest} strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  aiguard: {
    bg: c.forest,
    draw: (
      <>
        <path d="M70 58h210v204H70z" fill={c.white} transform="rotate(-5 175 160)" />
        <g transform="rotate(-5 175 160)">
          {range(5).map((r) => (
            <g key={r}>
              <path d={`M94 ${91 + r * 35}h${[62, 48, 70, 54, 60][r]}`} stroke={c.sage} strokeWidth="7" strokeLinecap="round" />
              {range(3).map((k) => (
                <circle key={k} cx={190 + k * 28} cy={91 + r * 35} r="9" fill={k === [1, 0, 2, 1, 0][r] ? c.rain : "none"} stroke={c.rain} strokeWidth="3" />
              ))}
            </g>
          ))}
        </g>
        <path d="M358 194 418 262" stroke={c.cord} strokeWidth="20" strokeLinecap="round" />
        <circle cx="312" cy="138" r="78" fill={c.sky} stroke={c.sand} strokeWidth="12" />
        <path d="M250 138q62-62 124 0-62 62-124 0z" fill={c.white} />
        <circle cx="312" cy="138" r="26" fill={c.rust} />
        <circle cx="312" cy="138" r="11" fill={c.forest} />
        <circle cx="321" cy="129" r="5" fill={c.white} />
      </>
    ),
  },
  memory: {
    bg: c.sand,
    draw: (
      <>
        <path d="M0 62q240 60 480 0" fill="none" stroke={c.cord} strokeWidth="5" />
        <g transform="rotate(-6 96 160)">
          <path d="M40 88h112v140H40z" fill={c.white} />
          <path d="M50 98h92v88H50z" fill={c.sky} />
          <path d="m50 186 34-48 22 26 14-16 22 38z" fill={c.rain} />
          <circle cx="122" cy="118" r="9" fill={c.sand} />
          <path d="M91 74h10v26H91z" fill={c.rust} />
        </g>
        <g transform="rotate(3 240 176)">
          <path d="M180 102h120v150H180z" fill={c.white} />
          <path d="M190 112h100v94H190z" fill={c.pale} />
          <path d="M190 176q26-22 50 0t50-8v38H190z" fill={c.sage} />
          <path d="M240 196c-22-26-28-36-28-46a28 28 0 0 1 56 0c0 10-6 20-28 46z" fill={c.rust} />
          <circle cx="240" cy="149" r="10" fill={c.white} />
          <path d="M235 88h10v26h-10z" fill={c.forest} />
        </g>
        <g transform="rotate(7 386 160)">
          <path d="M330 86h112v140H330z" fill={c.white} />
          <path d="M340 96h92v88h-92z" fill={c.rust} />
          <path d="M386 168c-34-22-34-50-15-50 9 0 13 6 15 12 2-6 6-12 15-12 19 0 19 28-15 50z" fill={c.white} />
          <path d="M381 72h10v26h-10z" fill={c.rain} />
        </g>
      </>
    ),
  },
  radde: {
    bg: c.rust,
    draw: (
      <>
        <path d="M0 250h480v50H0z" fill={c.forest} />
        {[52, 340].map((x) => (
          <g key={x}>
            <path d={`M${x} 72h88v178H${x}z`} fill={c.pale} />
            <path d={`M${x + 10} 82h68v168h-68z`} fill={c.rain} />
            <path d={`M${x + 20} 96h48v56h-48zM${x + 20} 166h48v70h-48z`} fill="none" stroke={c.sky} strokeWidth="4" />
            <circle cx={x + 68} cy="160" r="5" fill={c.sand} />
          </g>
        ))}
        <path d="M184 54h112v196H184z" fill={c.pale} />
        <path d="M196 66h88v184h-88z" fill={c.forest} />
        <path d="M196 66 250 88v186l-54-24z" fill={c.sand} />
        <circle cx="238" cy="176" r="6" fill={c.forest} />
        <path d="M284 250 330 300H250v-26l34-24z" fill={c.sand} opacity=".45" />
        <g fill="none" stroke={c.white} strokeWidth="9" strokeLinecap="round">
          <circle cx="126" cy="272" r="12" />
          <path d="M138 272h50m-12 0v13m-17-13v10" />
        </g>
      </>
    ),
  },
  vettrack: {
    bg: c.sage,
    draw: (
      <>
        <circle cx="240" cy="160" r="122" fill={c.pale} />
        <path d="M112 262c0-62 24-92 62-92s62 30 62 92z" fill={c.rust} />
        <path d="M126 92c-26 4-34 44-22 74 12 6 22-6 26-20zM222 92c26 4 34 44 22 74-12 6-22-6-26-20z" fill="#7a3525" />
        <path d="M174 74c36 0 52 26 52 58 0 36-24 58-52 58s-52-22-52-58c0-32 16-58 52-58z" fill={c.rust} />
        <ellipse cx="174" cy="158" rx="28" ry="24" fill={c.white} />
        <path d="M162 146h24l-12 13z" fill={c.forest} />
        <circle cx="154" cy="124" r="6" fill={c.forest} /><circle cx="194" cy="124" r="6" fill={c.forest} />
        <path d="M256 262c0-50 18-78 50-78s50 28 50 78z" fill={c.forest} />
        <path d="m266 110 8 44 28-24zM346 110l-8 44-28-24z" fill={c.forest} />
        <ellipse cx="306" cy="162" rx="44" ry="38" fill={c.forest} />
        <path d="M284 158q6-9 12 0M316 158q6-9 12 0" fill="none" stroke={c.sand} strokeWidth="4" strokeLinecap="round" />
        <path d="m300 170 12 0-6 7z" fill={c.rust} />
        <path d="M272 172h-26m27 9-24 7M340 172h26m-27 9 24 7" stroke={c.sage} strokeWidth="3" strokeLinecap="round" />
        <path d="M0 262h480v38H0z" fill={c.forest} />
        <circle cx="404" cy="76" r="32" fill={c.white} /><path d="M404 58v36M386 76h36" stroke={c.rust} strokeWidth="11" />
      </>
    ),
  },
  ecograb: {
    bg: c.sky,
    draw: (
      <>
        <path d="M0 254h480v46H0z" fill={c.rain} />
        <path d="M196 142 164 40c-4-14 20-22 26-8l40 104z" fill="#c98b4a" />
        <path d="m176 62 22-8m-14 30 22-8m-14 30 22-8" stroke={c.sand} strokeWidth="5" strokeLinecap="round" />
        <path d="M288 140 312 62q14 4 18 14l-16 74z" fill={c.rust} />
        <path d="M316 66q-14-26-4-40 8 12 8 24 6-14 20-20 0 20-14 38z" fill={c.forest} />
        <circle cx="254" cy="118" r="36" fill="#c8402f" />
        <path d="M254 84q-2-16 10-22" fill="none" stroke={c.forest} strokeWidth="6" strokeLinecap="round" />
        <path d="M150 128h180l14 134H136z" fill={c.sand} />
        <path d="M150 128h180l3 26H147z" fill={c.cord} opacity=".45" />
        <path d="M240 236c-38-4-44-34-34-56 24-2 44 10 40 40 4-18 14-26 30-28 2 22-10 42-36 44z" fill={c.forest} />
        <circle cx="398" cy="222" r="34" fill="#c8402f" /><path d="M398 190q0-14 12-18" fill="none" stroke={c.forest} strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  heydou: {
    bg: c.sand,
    draw: (
      <>
        <path d="M0 246h480v54H0z" fill={c.sage} />
        <path d="M64 132h352v114H64z" fill={c.white} />
        <path d="M54 118h372v16H54z" fill={c.rust} />
        <path d="M194 70h92v176h-92z" fill={c.pale} /><path d="M184 72 240 26l56 46z" fill={c.rust} />
        <circle cx="240" cy="106" r="24" fill={c.white} stroke={c.forest} strokeWidth="6" />
        <path d="M240 92v14l10 7" fill="none" stroke={c.forest} strokeWidth="5" strokeLinecap="round" />
        <path d="M218 246v-58a22 22 0 0 1 44 0v58z" fill={c.forest} />
        {[84, 128, 308, 352].map((x) => range(2).map((r) => <path key={`${x}${r}`} d={`M${x} ${150 + r * 46}h30v30h-30z`} fill={c.rain} />))}
        <path d="M218 300 228 246h24l10 54z" fill={c.pale} />
        {[36, 444].map((x) => <g key={x}><path d={`M${x} 200v52`} stroke={c.cord} strokeWidth="9" /><circle cx={x} cy="178" r="34" fill={c.forest} /></g>)}
      </>
    ),
  },
  interbank: {
    bg: c.rust,
    draw: (
      <>
        <rect x="112" y="24" width="142" height="262" rx="20" fill={c.forest} />
        <rect x="122" y="40" width="122" height="230" rx="9" fill={c.white} />
        <g fill={c.forest}>
          {[[136, 62], [196, 62], [136, 122]].map(([x, y]) => (
            <g key={`${x}${y}`}><path d={`M${x} ${y}h34v34h-34z`} /><path d={`M${x + 6} ${y + 6}h22v22h-22z`} fill={c.white} /><path d={`M${x + 12} ${y + 12}h10v10h-10z`} /></g>
          ))}
          <path d="M176 64h10v10h-10zM176 84h10v22h-10zM136 104h14v10h-14zM158 104h12v10h-12zM196 104h10v12h-10zM214 104h16v10h-16zM176 118h10v12h-10zM194 124h12v12h-12zM214 122h16v12h-16zM178 140h22v14h-22zM210 142h20v14h-20z" />
        </g>
        <rect x="136" y="182" width="94" height="28" rx="7" fill={c.rain} /><path d="M136 230h64m-64 16h42" stroke={c.sage} strokeWidth="7" strokeLinecap="round" />
        <path d="M286 62h108a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-78l-24 22v-22a16 16 0 0 1-16-16V78a16 16 0 0 1 10-16z" fill={c.pale} />
        <circle cx="314" cy="100" r="7" fill={c.rust} /><circle cx="342" cy="100" r="7" fill={c.rust} /><circle cx="370" cy="100" r="7" fill={c.rust} />
        <path d="M304 180h100a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16v20l-22-20h-78a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16z" fill={c.sand} />
        <path d="M310 202h84m-84 17h54" stroke={c.forest} strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
  asistan: {
    bg: c.rain,
    draw: (
      <>
        <g fill="none" stroke={c.sand} strokeWidth="5"><path d="M240 150 92 70M240 150 388 70M240 150 92 236M240 150 388 236" /></g>
        <rect x="164" y="92" width="152" height="112" rx="26" fill={c.white} />
        <path d="M240 92V64" stroke={c.white} strokeWidth="8" /><circle cx="240" cy="56" r="12" fill={c.rust} />
        <circle cx="208" cy="140" r="13" fill={c.forest} /><circle cx="272" cy="140" r="13" fill={c.forest} />
        <path d="M212 170q28 20 56 0" fill="none" stroke={c.forest} strokeWidth="7" strokeLinecap="round" />
        <circle cx="92" cy="70" r="40" fill={c.sand} /><path d="M72 62h40v28H72zM72 52h40" fill="none" stroke={c.forest} strokeWidth="6" />
        <circle cx="388" cy="70" r="40" fill={c.pale} /><path d="M370 70h36m-14-14 14 14-14 14" fill="none" stroke={c.forest} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="92" cy="236" r="40" fill={c.rust} /><path d="M72 252v-14m14 14v-30m14 30v-22m14 22v-36" stroke={c.white} strokeWidth="8" />
        <circle cx="388" cy="236" r="40" fill={c.forest} /><circle cx="382" cy="230" r="14" fill="none" stroke={c.white} strokeWidth="7" /><path d="m393 241 14 14" stroke={c.white} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
  },
  lojistik: {
    bg: c.sky,
    draw: (
      <>
        <path d="M0 214 90 120l70 72 74-104 96 110 60-54 90 70v36H0z" fill={c.sage} />
        <path d="M0 236h480v64H0z" fill={c.forest} /><path d="M0 272h480" stroke={c.sand} strokeWidth="6" strokeDasharray="34 24" />
        <path d="M66 110h222v124H66z" fill={c.white} /><path d="M66 110h222v22H66z" fill={c.rust} />
        {range(3).map((k) => <path key={k} d={`M${84 + k * 66} 176h54v44H${84 + k * 66}z`} fill={c.sand} stroke={c.cord} strokeWidth="4" />)}
        <path d="M84 224h186" stroke={c.cord} strokeWidth="6" />
        <path d="M298 146h62l42 44v44H298z" fill={c.rust} /><path d="M314 160h40l28 32h-68z" fill={c.pale} />
        {[112, 160, 350].map((x) => <g key={x}><circle cx={x} cy="240" r="23" fill="#121a14" /><circle cx={x} cy="240" r="9" fill={c.pale} /></g>)}
        <path d="M62 78Q210-18 408 66" fill="none" stroke={c.rain} strokeWidth="5" strokeDasharray="3 13" strokeLinecap="round" />
        <circle cx="62" cy="78" r="9" fill={c.rain} /><path d="M416 78c-16-20-20-27-20-35a20 20 0 0 1 40 0c0 8-4 15-20 35z" fill={c.rust} /><circle cx="416" cy="43" r="7" fill={c.white} />
      </>
    ),
  },
  sinema: {
    bg: c.forest,
    draw: (
      <>
        <path d="M108 34h264v92H108z" fill={c.white} /><path d="M108 126h264l74 96H34z" fill={c.pale} opacity=".13" />
        <path d="M222 58v44l38-22z" fill={c.rust} />
        <path d="M0 0h74q10 90-30 172H0zM480 0h-74q-10 90 30 172h44z" fill={c.rust} />
        <path d="M24 0q6 90-12 172M50 0q8 90-18 172M456 0q-6 90 12 172M430 0q-8 90 18 172" fill="none" stroke="#7f3422" strokeWidth="5" />
        {range(3).map((r) => range(7).map((k) => {
          const picked = r === 1 && (k === 3 || k === 4);
          const x = 74 - r * 12 + k * (48 + r * 4);
          return <path key={`${r}${k}`} d={`M${x} ${212 + r * 32}v-18a10 10 0 0 1 10-10h${22 + r * 3}a10 10 0 0 1 10 10v18z`} fill={picked ? c.sand : c.sage} />;
        }))}
      </>
    ),
  },
};

export default function ProjectArt({ id }: { id: string }) {
  const { bg, draw } = art[id];
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0h480v300H0z" fill={bg} />
      {draw}
    </svg>
  );
}
