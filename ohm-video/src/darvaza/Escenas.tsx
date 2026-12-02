import { interpolate, random } from "remotion";
import { Destello, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/darvaza/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cráter de Darvaza (Karakum): ~70 m; versión más difundida: colapso y encendido en 1971.
export const T = {
  crater: 0.94, // cráter
  turkmenistan: 2.91, // Turkmenistán
  setenta: 4.58, // setenta
  cincuenta: 6.25, // cincuenta
  infierno: 9.38, // Infierno
  final: 10.54, // final
  darvaza: 13.56, // Darvaza
  gas: 16.80, // gas
  y1971: 19.42, // 1971
  geologos: 20.95, // geólogos
  derrumbo: 24.36, // derrumbó
  metano: 27.38, // metano
  pueblos: 29.82, // pueblos
  encendio2: 31.49, // encendió
  mismos: 32.51, // mismos
  fuego: 34.18, // fuego
  dias: 36.29, // días
  nunca: 37.09, // Nunca
  eso: 38.62, // eso
  fin: 40.07, // FIN
};

const ARENA = "#B8885A";

const Llamas: React.FC<{ readonly t: number; readonly op?: number; readonly y?: number }> = ({ t, op = 1, y = 1100 }) => (
  <g opacity={op}>
    {new Array(12).fill(0).map((_, i) => {
      const x = 300 + i * 44;
      const h = 60 + 50 * Math.abs(Math.sin(t * 6 + i * 1.3));
      return <path key={i} d={`M ${x - 22} ${y} Q ${x} ${y - h} ${x + 22} ${y} Z`} fill={i % 2 ? C.orange : C.yellow} />;
    })}
  </g>
);

const Crater: React.FC<{ readonly t: number; readonly fuego?: number; readonly noche?: number }> = ({ t, fuego = 1, noche = 1 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={500} fill="#0A0818" opacity={noche} />
    <rect x={-60} y={1000} width={1200} height={520} fill={ARENA} />
    <ellipse cx={540} cy={1120} rx={300} ry={110} fill="#3A2010" />
    <ellipse cx={540} cy={1120} rx={300} ry={110} fill={C.orange} opacity={0.5 * fuego} filter="url(#brillo)" />
    <Llamas t={t} op={fuego} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Crater t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué arde este cráter?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.turkmenistan], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. En Turkmenistán, un agujero de 70 m que lleva más de 50 años en llamas: la Puerta del Infierno + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.turkmenistan, T.darvaza], [1, 1.05])}>
      <Crater t={t} />
      <g opacity={aparece(t, T.setenta)}>
        <line x1={240} y1={1280} x2={840} y2={1280} stroke={C.white} strokeWidth={4} />
        <Texto x={540} y={1330} size={32} color={C.white}>
          70 m
        </Texto>
      </g>
      <Texto x={540} y={780} size={36} color={C.yellow} op={aparece(t, T.cincuenta)}>
        +50 años ardiendo
      </Texto>
      <Texto x={540} y={1440} size={36} color={C.orange} op={aparece(t, T.infierno)}>
        la Puerta del Infierno
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.darvaza} texto="quién lo encendió: al final" />
    </Lienzo>
  );
};

// C. Cráter de Darvaza: bajo el desierto hay enormes reservas de gas natural
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.darvaza, T.y1971], [1, 1.05])}>
        <rect x={-60} y={800} width={1200} height={720} fill={ARENA} />
        <path d="M 140 1200 Q 540 1100 940 1200 Q 900 1380 540 1400 Q 180 1380 140 1200 Z" fill="#5A7A9A" opacity={aparece(t, T.gas - 0.2)} />
        {new Array(10).fill(0).map((_, i) => (
          <circle key={i} cx={220 + random(`g${i}`) * 640} cy={1220 + random(`gy${i}`) * 140 + 8 * Math.sin(t * 2 + i)} r={16} fill="#BFD8F0" opacity={aparece(t, T.gas)} />
        ))}
        <Texto x={540} y={1460} size={32} color="#BFD8F0" op={aparece(t, T.gas)}>
          reservas de gas natural
        </Texto>
        <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.darvaza - 0.1)}>
          <Texto x={540} y={690} size={46} color={C.orange}>
            cráter de Darvaza
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.darvaza} x={540} y={680} tam={80} color={C.orange} />
    </>
  );
};

// D. 1971: geólogos soviéticos perforaban buscando gas y el suelo se derrumbó bajo sus equipos
export const Derrumbe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.derrumbo - 0.1, T.derrumbo + 0.6], [0, 1], clamp);
  const s = sacudida(t, T.derrumbo, 20);
  return (
    <Lienzo zoom={interpolate(t, [T.y1971, T.metano], [1, 1.05])} dx={s.dx} dy={s.dy}>
      <Cifra x={540} y={720} texto="1971" op={aparece(t, T.y1971 - 0.2)} w={340} />
      <rect x={-60} y={1100} width={1200} height={420} fill={ARENA} />
      <ellipse cx={540} cy={1160} rx={300 * cae} ry={100 * cae} fill="#2A1408" />
      <g transform={`translate(540 ${1100 + 260 * cae * cae}) rotate(${25 * cae})`} opacity={1 - 0.5 * cae}>
        <path d="M -60 0 L 0 -260 L 60 0 Z" fill="none" stroke="#8C88A8" strokeWidth={12} />
        <line x1={-40} y1={-90} x2={40} y2={-90} stroke="#8C88A8" strokeWidth={8} />
      </g>
      <Persona x={180} y={1200} s={0.6} op={aparece(t, T.geologos)} />
      <Persona x={900} y={1200} s={0.6} op={aparece(t, T.geologos)} />
      <Texto x={540} y={1430} size={34} color={C.white} op={aparece(t, T.derrumbo)}>
        el suelo se derrumbó
      </Texto>
    </Lienzo>
  );
};

// E. Salía metano, peligroso para los pueblos cercanos
export const Metano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.metano, T.encendio2], [1, 1.05])}>
      <Crater t={t} fuego={0} noche={0.6} />
      {new Array(8).fill(0).map((_, i) => {
        const u = (t * 0.4 + i / 8) % 1;
        return <circle key={i} cx={420 + (i % 4) * 80 + 60 * u} cy={1080 - u * 400} r={40 + 50 * u} fill="#9AB8A8" opacity={0.5 * (1 - u) * aparece(t, T.metano)} />;
      })}
      <Texto x={540} y={720} size={40} color="#9AB8A8" op={aparece(t, T.metano)}>
        metano
      </Texto>
      <g opacity={aparece(t, T.pueblos)}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${780 + i * 90} 1320)`}>
            <rect x={-30} y={-40} width={60} height={50} fill="#C8A878" />
            <path d="M -38 -40 L 0 -70 L 38 -40 Z" fill="#8A4A2A" />
          </g>
        ))}
        <Texto x={540} y={1440} size={32} color={C.red}>
          peligroso para los pueblos
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. Los mismos geólogos le prendieron fuego pensando que se acabaría en días. Nunca se apagó
export const Fuego: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const arde = aparece(t, T.fuego + 0.4);
  const anios = Math.floor(interpolate(t, [T.nunca, T.eso], [0, 50], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.encendio2, T.eso], [1, 1.06])}>
        <Crater t={t} fuego={arde} />
        <Persona x={180} y={1200} s={0.6} op={aparece(t, T.mismos)} />
        <path d={`M 220 1040 Q ${320 + 100 * arde} ${900} ${420 + 60 * arde} ${1040 + 40 * arde}`} stroke={C.yellow} strokeWidth={4} fill="none" strokeDasharray="10 10" opacity={aparece(t, T.fuego) * (1 - arde)} />
        <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.dias)}>
          «se apagará en unos días»
        </Texto>
        <Cifra x={540} y={1380} texto={`${anios}+ años`} op={aparece(t, T.nunca)} color={C.orange} w={440} />
      </Lienzo>
      <Particulas t={t} d={T.fuego + 0.4} x={540} y={1100} n={26} semilla="dz" velocidad={300} gravedad={-200} vida={1} duracion={0.4} colores={[C.orange, C.yellow]} />
    </>
  );
};

// G. Cierre: por eso arde este cráter (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
