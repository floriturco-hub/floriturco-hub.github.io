import { interpolate, random } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aguaoxigenada/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Catalasa: 2 H2O2 -> 2 H2O + O2; el peróxido es citotóxico para fibroblastos.
export const T = {
  espuma: 0.62, // espuma
  raspon: 3.24, // raspón
  burbujear: 4.36, // burbujear
  final: 5.60, // final
  atomo: 10.47, // átomo
  extra: 11.56, // extra
  celulas: 12.33, // células
  catalasa: 13.96, // catalasa
  rompe: 14.98, // rompe
  oxigeno2: 15.96, // oxígeno
  espuma2: 18.62, // espuma
  sangre: 19.42, // sangre
  burbujea: 22.40, // burbujea
  germenes: 26.18, // gérmenes
  limpia: 28.44, // limpia
  medicos2: 29.53, // médicos
  sanas: 32.55, // sanas
  cicatrizacion: 34.95, // cicatrización
  eso: 36.22, // eso
  fin: 37.74, // FIN
};

const PIEL = "#E8B48E";

const Espuma: React.FC<{ readonly x: number; readonly y: number; readonly n?: number; readonly t: number; readonly op?: number; readonly ancho?: number }> = ({ x, y, n = 18, t, op = 1, ancho = 200 }) => (
  <g opacity={op}>
    {new Array(n).fill(0).map((_, i) => {
      const r = 10 + random(`e${i}`) * 22;
      return <circle key={i} cx={x + (random(`ex${i}`) - 0.5) * ancho} cy={y - random(`ey${i}`) * 60 - 6 * Math.sin(t * 4 + i)} r={r} fill="#FFFFFF" opacity={0.8} stroke="#D8E8F8" strokeWidth={2} />;
    })}
  </g>
);

const Rodilla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 -120 Q 0 -200 300 -120 L 300 160 Q 0 220 -300 160 Z" fill={PIEL} />
    <ellipse cx={0} cy={0} rx={110} ry={60} fill="#C84A4A" />
    {[0, 1, 2].map((i) => (
      <line key={i} x1={-80 + i * 60} y1={-30} x2={-40 + i * 60} y2={30} stroke="#8A2A2A" strokeWidth={6} />
    ))}
  </g>
);

const Molecula: React.FC<{ readonly x: number; readonly y: number; readonly extra?: boolean; readonly op?: number }> = ({ x, y, extra = false, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={46} fill={C.red} />
    {extra ? <circle cx={70} cy={-20} r={46} fill={C.red} /> : null}
    <circle cx={-50} cy={40} r={28} fill="#F4F4F8" />
    <circle cx={extra ? 120 : 50} cy={40} r={28} fill="#F4F4F8" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rodilla x={540} y={1080} s={1.2} />
    <Espuma x={540} y={1070} n={22} t={t} ancho={240} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué hace espuma la herida?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.raspon], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. Echas agua oxigenada en un raspón y burbujea + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.raspon, T.atomo], [1, 1.05])}>
      <Rodilla x={540} y={1150} />
      <g opacity={aparece(t, T.raspon)} transform="translate(640 780) rotate(40)">
        <rect x={-60} y={-130} width={120} height={230} rx={20} fill="#5A3A20" />
        <rect x={-24} y={-170} width={48} height={50} rx={8} fill="#E8E8F0" />
      </g>
      <line x1={560} y1={880} x2={545} y2={1120} stroke="#BFE8FF" strokeWidth={8} opacity={aparece(t, T.raspon + 0.3) * (1 - aparece(t, T.burbujear + 1))} />
      <Espuma x={540} y={1140} t={t} op={aparece(t, T.burbujear)} />
      <BucleAbierto t={t} d={T.final} hasta={T.atomo} texto="por qué los médicos ya casi no la usan: al final" />
    </Lienzo>
  );
};

// C. Es agua con un átomo de oxígeno extra
export const Formula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.atomo, T.celulas], [1, 1.05])}>
      <Molecula x={300} y={950} op={aparece(t, T.atomo - 0.2)} />
      <Texto x={300} y={1100} size={34} color={C.white} op={aparece(t, T.atomo - 0.2)}>
        agua: H₂O
      </Texto>
      <Molecula x={720} y={950} extra op={aparece(t, T.extra - 0.2)} />
      <Texto x={760} y={1100} size={34} color={C.red} op={aparece(t, T.extra)}>
        oxigenada: H₂O₂
      </Texto>
      <Texto x={540} y={1300} size={34} color={C.yellow} op={aparece(t, T.extra)}>
        un oxígeno extra
      </Texto>
    </Lienzo>
  );
};

// D. La catalasa de tus células la rompe en agua y oxígeno rapidísimo: esa es la espuma
export const Catalasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rompe = interpolate(t, [T.rompe, T.rompe + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.celulas, T.sangre], [1, 1.05])}>
        <Tarjeta x={260} y={620} w={560} h={110} op={aparece(t, T.catalasa - 0.1)}>
          <Texto x={540} y={690} size={48} color="#3DFFA6">
            catalasa
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.celulas)} transform="translate(300 1000)">
          <path d={`M 0 0 L ${110 * Math.cos(0.5 + 0.3 * Math.sin(t * 10))} ${-110 * Math.sin(0.5 + 0.3 * Math.sin(t * 10))} A 110 110 0 1 0 ${110 * Math.cos(0.5 + 0.3 * Math.sin(t * 10))} ${110 * Math.sin(0.5 + 0.3 * Math.sin(t * 10))} Z`} fill="#3DD68C" />
        </g>
        <g opacity={1 - rompe}>
          <Molecula x={620} y={1000} extra op={aparece(t, T.catalasa)} />
        </g>
        <g opacity={rompe}>
          <Molecula x={560} y={1060} />
          <circle cx={800} cy={900 - 80 * rompe} r={36} fill={C.red} />
          <circle cx={860} cy={900 - 80 * rompe} r={36} fill={C.red} />
          <Texto x={830} y={790 - 80 * rompe} size={28} color={C.red}>
            O₂
          </Texto>
        </g>
        <Espuma x={540} y={1350} t={t} op={aparece(t, T.espuma2)} ancho={500} n={24} />
        <Texto x={540} y={1450} size={34} color="#FFFFFF" op={aparece(t, T.espuma2)}>
          ese oxígeno es la espuma
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.rompe} x={620} y={1000} n={16} semilla="ag" velocidad={240} gravedad={-150} vida={0.8} duracion={0.3} colores={["#FFFFFF", C.red]} />
    </>
  );
};

// E. La sangre está llena de catalasa: por eso en una herida burbujea tanto
export const Sangre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sangre, T.germenes], [1, 1.05])}>
      {new Array(9).fill(0).map((_, i) => (
        <g key={i} opacity={aparece(t, T.sangre + i * 0.05)} transform={`translate(${220 + (i % 3) * 320} ${800 + Math.floor(i / 3) * 170})`}>
          <ellipse cx={0} cy={0} rx={80} ry={50} fill={C.red} />
          <ellipse cx={0} cy={0} rx={40} ry={20} fill="#A82A30" />
          <circle cx={50} cy={-40} r={14} fill="#3DD68C" />
        </g>
      ))}
      <Espuma x={540} y={1400} t={t} op={aparece(t, T.burbujea)} ancho={700} n={30} />
      <Texto x={540} y={1260} size={34} color={C.white} op={aparece(t, T.burbujea)}>
        sangre llena de catalasa: ¡mucha espuma!
      </Texto>
    </Lienzo>
  );
};

// F. No significa que mate gérmenes: aparecería igual en una herida limpia
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.germenes, T.medicos2], [1, 1.05])}>
      <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.germenes)}>
        «la espuma mata gérmenes»
      </Texto>
      <Cruz x={540} y={665} s={60} op={aparece(t, T.limpia - 0.3)} />
      <Rodilla x={540} y={1080} s={0.9} />
      <Espuma x={540} y={1070} t={t} />
      <Texto x={540} y={1360} size={34} color={C.yellow} op={aparece(t, T.limpia)}>
        saldría igual en una herida limpia
      </Texto>
    </Lienzo>
  );
};

// G. También daña las células sanas que cierran la herida y puede retrasar la cicatrización
export const Medicos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medicos2, T.eso], [1, 1.06])}>
        {new Array(6).fill(0).map((_, i) => (
          <g key={i} opacity={aparece(t, T.sanas - 0.2)}>
            <circle cx={220 + i * 128} cy={880} r={52} fill={aparece(t, T.sanas + 0.4) > 0.5 && i % 2 === 0 ? "#8A6A5A" : "#F0B8A8"} />
            <circle cx={220 + i * 128} cy={880} r={16} fill="#A85A5A" />
          </g>
        ))}
        <Texto x={540} y={1010} size={34} color={C.white} op={aparece(t, T.sanas)}>
          también daña las células sanas
        </Texto>
        <Medidor x={230} y={1200} w={620} valor={interpolate(t, [T.cicatrizacion, T.cicatrizacion + 1], [0.8, 0.4], clamp)} color="#3DFFA6" etiqueta="cicatrización" op={aparece(t, T.cicatrizacion - 0.2)} />
        <Texto x={540} y={1330} size={34} color={C.orange} op={aparece(t, T.cicatrizacion)}>
          puede retrasarla
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.sanas + 0.4} x={220} y={880} tam={60} color={C.red} />
    </>
  );
};

// H. Cierre: por eso hace espuma la herida (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
