import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sindormir/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Randy Gardner, San Diego, dic. 1963 - ene. 1964: 264 horas (~11 días).
export const T = {
  dormir: 0.82, // dormir
  estudiante: 3.44, // estudiante
  california: 5.08, // California
  feria: 6.88, // feria
  final: 8.38, // final
  randy: 11.52, // Randy
  segundo: 12.92, // segundo
  enfocar: 14.22, // enfocar
  humor: 16.52, // humor
  olvidos: 17.20, // olvidos
  hablar: 18.78, // hablar
  alucinaciones: 20.30, // alucinaciones
  senal: 22.28, // señal
  persona: 23.62, // persona
  apaga: 25.94, // apaga
  microsuenos: 28.26, // microsueños
  records: 30.30, // récords
  peligroso: 32.52, // peligroso
  aguanto: 33.84, // aguantó
  doscientas: 35.44, // Doscientas
  once: 37.08, // once
  catorce: 39.02, // catorce
  eso: 40.18, // Eso
  fin: 41.50, // FIN
};

// Ojos muy abiertos, con ojeras
const Ojos: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cierre?: number; readonly op?: number }> = ({ x, y, s = 1, cierre = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[-150, 150].map((dx) => (
      <g key={dx} transform={`translate(${dx} 0)`}>
        <ellipse cx={0} cy={40} rx={120} ry={40} fill="#5A3A6A" opacity={0.6} />
        <ellipse cx={0} cy={0} rx={110} ry={80 * (1 - cierre) + 2} fill="#F4F0F0" />
        <circle cx={0} cy={0} r={38 * (1 - cierre)} fill="#3A5A8A" />
        <circle cx={0} cy={0} r={16 * (1 - cierre)} fill="#0A0A14" />
        <path d="M -100 -20 L -50 -5 M 100 -20 L 50 -5" stroke={C.red} strokeWidth={4} opacity={1 - cierre} />
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Ojos x={540} y={880} />
    <Reloj x={540} y={1240} r={130} frac={(t * 0.3) % 1} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cuánto aguantas sin dormir?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.estudiante], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. 1963: un estudiante de 17 años en California, para una feria de ciencias + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.estudiante, T.randy], [1, 1.05])}>
      <Persona x={330} y={1250} s={1.2} op={aparece(t, T.estudiante - 0.1)} />
      <Cifra x={720} y={850} texto="1963" sub="California, 17 años" op={aparece(t, T.california - 0.2)} w={420} />
      <g opacity={aparece(t, T.feria)}>
        <rect x={560} y={1060} width={320} height={260} rx={10} fill="#2A2448" stroke={C.cyan} strokeWidth={5} />
        <Texto x={720} y={1150} size={30} color={C.cyan}>
          FERIA DE
        </Texto>
        <Texto x={720} y={1200} size={30} color={C.cyan}>
          CIENCIAS
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.randy} texto="cuánto duró y cómo terminó: al final" />
    </Lienzo>
  );
};

// C. Randy Gardner: al segundo día le costaba enfocar; luego mal humor, olvidos, dificultad para hablar
export const Dias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sintomas: [string, number, string][] = [
    ["vista borrosa", T.enfocar, C.cyan],
    ["mal humor", T.humor, C.orange],
    ["olvidos", T.olvidos, C.yellow],
    ["le cuesta hablar", T.hablar, C.red],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.randy, T.alucinaciones], [1, 1.05])}>
      <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.randy - 0.1)}>
        <Texto x={540} y={670} size={46} color={C.yellow}>
          Randy Gardner
        </Texto>
      </Tarjeta>
      <Texto x={540} y={800} size={40} color={C.white} op={aparece(t, T.segundo)}>
        día 2
      </Texto>
      {sintomas.map(([txt, d, col], i) => (
        <g key={i} opacity={aparece(t, d)}>
          <rect x={250} y={860 + i * 140} width={580} height={110} rx={24} fill={C.card} stroke={col} strokeWidth={4} />
          <Texto x={540} y={930 + i * 140} size={40} color={col}>
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// D. Alucinaciones: confundió una señal de tránsito con una persona
export const Alucina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const m = interpolate(t, [T.persona - 0.3, T.persona + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.alucinaciones, T.apaga], [1, 1.06])}>
        <Texto x={540} y={660} size={44} color="#FF8AD8" op={aparece(t, T.alucinaciones)}>
          alucinaciones
        </Texto>
        <rect x={525} y={980} width={30} height={420} fill="#9A96B0" />
        <g opacity={1 - m}>
          <polygon points="540,760 700,860 700,1020 540,1120 380,1020 380,860" fill={C.red} opacity={aparece(t, T.senal - 0.2)} />
          <Texto x={540} y={960} size={46} color="#FFFFFF" op={aparece(t, T.senal - 0.2)}>
            ALTO
          </Texto>
        </g>
        <Persona x={540} y={1120} s={1.4} color="#5A4888" op={m} />
      </Lienzo>
      <Destello t={t} d={T.persona} x={540} y={940} tam={90} color="#FF8AD8" />
    </>
  );
};

// E. El cerebro se apaga a ratos por segundos: microsueños
export const Micro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ciclo = (t - T.apaga) % 1.6;
  const cierre = t > T.apaga && ciclo < 0.5 ? 1 : 0;
  return (
    <Lienzo zoom={interpolate(t, [T.apaga, T.records], [1, 1.05])}>
      <Ojos x={540} y={950} cierre={cierre} />
      <Tarjeta x={240} y={1200} w={600} h={110} op={aparece(t, T.microsuenos - 0.1)}>
        <Texto x={540} y={1270} size={48} color={C.cyan}>
          microsueños
        </Texto>
      </Tarjeta>
      <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.microsuenos)}>
        el cerebro se apaga segundos
      </Texto>
    </Lienzo>
  );
};

// F. El libro de los récords ya no acepta este desafío: es peligroso
export const Records: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.records, T.aguanto], [1, 1.05])}>
      <g opacity={aparece(t, T.records - 0.1)}>
        <rect x={330} y={760} width={420} height={540} rx={20} fill="#C8A048" />
        <rect x={360} y={790} width={360} height={480} rx={10} fill="#2A2448" />
        <Texto x={540} y={1000} size={44} color={C.yellow}>
          RÉCORDS
        </Texto>
      </g>
      <Cruz x={540} y={1030} s={150} op={aparece(t, T.peligroso - 0.2)} />
      <Texto x={540} y={1420} size={40} color={C.red} op={aparece(t, T.peligroso)}>
        es peligroso
      </Texto>
    </Lienzo>
  );
};

// G. Aguantó 264 horas, más de once días; luego durmió unas catorce horas
export const Cuanto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aguanto, T.eso], [1, 1.06])}>
        <Cifra x={540} y={800} texto="264 horas" sub="más de 11 días" op={aparece(t, T.doscientas - 0.2)} w={620} />
        <g opacity={aparece(t, T.catorce - 0.3)}>
          <Persona x={540} y={1260} s={0.9} />
          <rect x={300} y={1240} width={480} height={80} rx={20} fill="#8A6A4A" />
          {[0, 1, 2].map((i) => (
            <Texto key={i} x={700 + i * 50} y={1120 - i * 50 - 10 * Math.sin(t * 2 + i)} size={40 + i * 10} color={C.white}>
              z
            </Texto>
          ))}
          <Texto x={540} y={1420} size={38} color={C.cyan}>
            luego durmió 14 horas
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.doscientas} x={540} y={780} n={22} semilla="sd" velocidad={300} gravedad={200} vida={0.9} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: eso aguantas sin dormir (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
