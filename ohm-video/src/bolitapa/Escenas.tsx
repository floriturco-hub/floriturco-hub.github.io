import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bolitapa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tapas ventiladas (norma ISO 11540): dejan pasar un flujo mínimo de aire si se aspiran.
// El orificio del cuerpo iguala la presión mientras baja la tinta; sin él, el vacío frenaría el flujo.
export const T = {
  tapas: 2.91, // tapas
  final: 5.89, // final
  respire: 10.36, // respire
  seguridad: 11.93, // seguridad
  traga: 13.42, // traga
  atorada: 15.46, // atorada
  aire: 17.96, // aire
  normas: 18.69, // normas
  ahoguen: 21.75, // ahoguen
  yp: 22.62, // ¿Y
  diminuto: 25.38, // diminuto
  entrar: 27.05, // entrar
  baja: 28.40, // baja
  vacio: 30.36, // vacío
  salir: 32.58, // salir
  eso: 33.38, // eso
  fin: 35.05, // FIN
};

const FONDO = "#1A2238";
const AZUL = "#2A5AD8";

// Tapa de bolígrafo vertical con el agujero en la punta
const Tapa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 -200 Q -50 -240 0 -240 Q 50 -240 50 -200 L 50 200 L -50 200 Z" fill={AZUL} />
    <rect x={44} y={-180} width={20} height={240} rx={8} fill="#1A3A9A" />
    <ellipse cx={0} cy={-226} rx={14} ry={8} fill="#0A0A1A" />
  </g>
);

// Bolígrafo transparente: `tinta` 0..1 nivel, `hueco` muestra el orificio del cuerpo
const Boli: React.FC<{ readonly x: number; readonly y: number; readonly tinta: number; readonly hueco?: boolean }> = ({ x, y, tinta, hueco = true }) => (
  <g transform={`translate(${x} ${y}) rotate(90)`}>
    <rect x={-40} y={-360} width={80} height={620} rx={30} fill="#FFFFFF" fillOpacity={0.15} stroke="#CFE8F8" strokeWidth={4} />
    <rect x={-10} y={-340} width={20} height={560} fill="#FFFFFF" fillOpacity={0.2} />
    <rect x={-10} y={-340 + 560 * (1 - tinta)} width={20} height={560 * tinta} fill={AZUL} />
    <path d="M -40 260 L 0 340 L 40 260 Z" fill="#C8C8D0" />
    {hueco && <circle cx={0} cy={-200} r={8} fill="#0A0A1A" stroke={C.yellow} strokeWidth={3} />}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${4 * Math.sin(t)} 540 1100)`}>
      <Tapa x={540} y={1150} s={1.5} />
    </g>
    <circle cx={540} cy={811} r={40} fill="none" stroke={C.yellow} strokeWidth={6} opacity={q} />
    <Texto x={800} y={800} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la tapa tiene un agujero?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tapas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Casi todas las tapas tienen un hueco en la punta + bucle abierto (el otro agujero que nadie ve)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tapas, T.respire], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={aparece(t, T.tapas + i * 0.3)}>
          <Tapa x={240 + i * 200} y={1120} s={0.8} />
        </g>
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.respire} texto="el otro agujero: al final" />
    </Lienzo>
  );
};

// C. No es para que respire la tinta: es seguridad; si alguien se la traga y se atora, deja pasar aire; lo exigen normas
export const Seguridad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.respire, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.traga ? (
          <g>
            <Tapa x={540} y={1120} s={1.2} />
            <Cruz x={800} y={900} s={60} op={aparece(t, T.respire) * (1 - aparece(t, T.seguridad))} />
          </g>
        ) : (
          <g>
            <path d="M 380 760 Q 380 640 540 640 Q 700 640 700 760 L 700 1460 L 380 1460 Z" fill="#E8A8A0" opacity={0.35} />
            <path d="M 470 760 L 470 1460 M 610 760 L 610 1460" stroke="#E8A8A0" strokeWidth={8} />
            <g transform="translate(540 1080) scale(0.5) rotate(180)">
              <Tapa x={0} y={0} />
            </g>
            {t > T.aire &&
              Array.from({ length: 6 }, (_, i) => {
                const p = ((t - T.aire) * 0.8 + i / 6) % 1;
                return <circle key={i} cx={540 + Math.sin(i * 2) * 6} cy={1300 - p * 560} r={8} fill={C.cyan} opacity={1 - p} />;
              })}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.respire)}>
          {t < T.seguridad ? "¿para que respire la tinta?" : t < T.normas ? "medida de seguridad" : "lo exigen las normas"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.aire)}>
          <Texto x={540} y={1466} size={42} color={C.cyan}>
            deja pasar algo de aire
          </Texto>
        </Tarjeta>
        <Visto x={860} y={1200} s={60} op={aparece(t, T.ahoguen - 0.4)} />
      </Lienzo>
      <Destello t={t} d={T.seguridad} x={540} y={900} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y el otro agujero? Uno diminuto en el cuerpo: deja entrar aire mientras baja la tinta; sin él, vacío y la tinta no sale
export const Otro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sin = t > T.vacio - 0.4;
  const tinta = sin ? 0.55 : interpolate(t, [T.baja - 0.6, T.vacio], [0.75, 0.55], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Boli x={540} y={1060} tinta={tinta} hueco={!sin} />
        {!sin && t > T.entrar &&
          Array.from({ length: 4 }, (_, i) => {
            const p = ((t - T.entrar) * 0.9 + i / 4) % 1;
            return <circle key={i} cx={740} cy={980 - (1 - p) * 120} r={7} fill={C.cyan} opacity={1 - p} />;
          })}
        {sin && <Cruz x={540} y={1240} s={50} op={aparece(t, T.vacio)} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.vacio - 0.4 ? "¿y el otro agujero?" : "sin él: vacío"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.diminuto)}>
          <Texto x={540} y={1466} size={40} color={sin ? C.red : C.yellow}>
            {sin ? "la tinta deja de salir" : "uno diminuto en el cuerpo"}
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.salir} x={540} y={1060} r={300} color={C.red} />
    </>
  );
};

// F. Cierre: por eso la tapa tiene un agujero (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
