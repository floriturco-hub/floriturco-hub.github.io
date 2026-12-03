import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lamerrocas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mojar una roca reduce la dispersión de la luz en la superficie y resalta colores, granos y cristales
// (Jan Zalasiewicz, Ig Nobel de Química y Geología 2023).
export const T = {
  campo: 3.56, // campo
  lamer: 5.38, // lamer
  final: 6.95, // final
  seca: 9.74, // seca
  rayitas: 11.64, // rayitas
  rebota: 13.38, // rebota
  mojarla: 16.29, // mojarla
  rellena: 17.38, // rellena
  colores: 21.16, // colores
  cristales: 24.29, // cristales
  britanico: 25.86, // británico
  ig: 28.95, // Ig
  yp: 31.05, // ¿Y
  minerales: 32.36, // minerales
  fosiles: 35.13, // fósiles
  eso: 37.67, // eso
  fin: 39.71, // FIN
};

const CAMPO = "#8AA86A";

// Roca con capas y granos; `moj` 0..1 aviva colores; `fosil` muestra un amonites
const Roca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly moj?: number; readonly fosil?: number }> = ({ x, y, s = 1, moj = 0, fosil = 0 }) => {
  const sat = (a: string, b: string) => (moj > 0.5 ? b : a);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id="roca-clip">
          <path d="M -230 60 Q -250 -120 -60 -170 Q 140 -200 230 -60 Q 260 120 60 170 Q -160 190 -230 60 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#roca-clip)">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={-260} y={-200 + i * 80} width={520} height={80} fill={sat(["#9A948A", "#A8A296", "#8E887E", "#A49E92", "#96908A"][i], ["#B8542A", "#D8A040", "#7A3A2A", "#C87A3A", "#5A3A2A"][i])} />
        ))}
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={-200 + ((i * 71) % 400)} cy={-160 + ((i * 53) % 320)} r={6 + (i % 3) * 3} fill={sat("#B8B2A8", ["#F0E8D8", "#2A2A2A", "#E8C8A0"][i % 3])} opacity={0.4 + 0.6 * moj} />
        ))}
        <g opacity={fosil * moj}>
          <path d="M 80 20 m -50 0 a 50 50 0 1 1 100 0 a 38 38 0 1 1 -76 0 a 26 26 0 1 1 52 0 a 14 14 0 1 1 -28 0" fill="none" stroke="#F0E0C0" strokeWidth={6} />
        </g>
        <rect x={-260} y={-200} width={520} height={400} fill="#FFFFFF" opacity={0.18 * (1 - moj)} />
      </g>
      <path d="M -230 60 Q -250 -120 -60 -170 Q 140 -200 230 -60 Q 260 120 60 170 Q -160 190 -230 60 Z" fill="none" stroke="#5A5248" strokeWidth={6} />
      <ellipse cx={-80} cy={-110} rx={70} ry={20} fill="#FFFFFF" opacity={0.35 * moj} />
    </g>
  );
};

const Lengua: React.FC<{ readonly x: number; readonly y: number; readonly op?: number }> = ({ x, y, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <path d="M 0 0 Q 60 -10 90 30 Q 60 70 0 50 Z" fill="#E87A8A" />
    <path d="M 10 25 Q 50 25 80 30" stroke="#C85A6A" strokeWidth={4} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CAMPO} />
    <Roca x={540} y={1100} s={1.4} moj={0.5 + 0.5 * Math.sin(t * 1.5) > 0.5 ? 1 : 0} />
    <Lengua x={230} y={1030 + 6 * Math.sin(t * 4)} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los geólogos lamen las rocas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.campo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En el campo, un geólogo lamiendo una piedra + bucle abierto (lo que aparece al mojarla)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.campo, T.seca], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CAMPO} />
      <Roca x={620} y={1120} s={1.1} />
      <Lengua x={300} y={1060} op={aparece(t, T.lamer)} />
      <Texto x={540} y={1450} size={38} color="#2A3A1A" op={aparece(t, T.campo)}>
        trabajo de campo
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.seca} texto="lo que aparece cuando la mojan: al final" />
    </Lienzo>
  );
};

// C. Roca seca: superficie con rayitas y polvo; la luz rebota en todas direcciones y se ve grisácea
export const Seca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.seca, T.mojarla], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A2A30" />
      <path d={`M -60 1100 ${Array.from({ length: 40 }, (_, i) => `L ${-60 + i * 31} ${1100 + (i % 2 ? -18 : 12) + (i % 5 === 0 ? -10 : 0)}`).join(" ")} L 1140 1520 L -60 1520 Z`} fill="#9A948A" opacity={aparece(t, T.rayitas)} />
      <g opacity={aparece(t, T.rebota)}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1={200 + i * 200} y1={700} x2={260 + i * 200} y2={1090} stroke="#FFD84A" strokeWidth={5} />
            {[-50, 0, 50].map((a) => (
              <line key={a} x1={260 + i * 200} y1={1090} x2={260 + i * 200 + 120 * Math.sin((a * Math.PI) / 180 + i)} y2={1090 - 120 * Math.cos((a * Math.PI) / 180 + i)} stroke="#FFD84A" strokeWidth={3} opacity={0.6} />
            ))}
          </g>
        ))}
      </g>
      <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.seca)}>
        roca seca
      </Texto>
      <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.rebota)}>
        <Texto x={540} y={1366} size={40} color={C.white}>
          la luz rebota: se ve gris
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Al mojarla, el agua rellena las irregularidades y la luz entra: colores intensos, granos y cristales
export const Mojada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mojarla, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CAMPO} />
        <Roca x={540} y={1060} s={1.5} moj={interpolate(t, [T.rellena, T.colores + 0.4], [0, 1], clamp)} />
        <Texto x={540} y={660} size={42} color="#1A2A0A" op={aparece(t, T.mojarla)}>
          al mojarla…
        </Texto>
        <Tarjeta x={190} y={1340} w={700} h={100} op={aparece(t, T.colores)}>
          <Texto x={540} y={1406} size={40} color={C.yellow}>
            colores, granos y cristales
          </Texto>
        </Tarjeta>
        <Tarjeta x={240} y={760} w={600} h={100} op={aparece(t, T.ig)}>
          <Texto x={540} y={826} size={42} color={C.white}>
            Ig Nobel 2023
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.colores} x={540} y={1060} tam={120} color={C.white} />
    </>
  );
};

// E. ¿Y lo que aparece? Minerales, capas y a veces pequeños fósiles invisibles en seco
export const Aparece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CAMPO} />
        <Roca x={540} y={1080} s={1.6} moj={aparece(t, T.minerales)} fosil={aparece(t, T.fosiles)} />
        <Texto x={540} y={650} size={44} color="#1A2A0A" op={aparece(t, T.yp)}>
          ¿y lo que aparece?
        </Texto>
        <Texto x={540} y={1450} size={40} color={C.yellow} op={aparece(t, T.fosiles)}>
          ¡hasta fósiles!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.fosiles} x={668} y={1112} r={140} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso los geólogos lamen las rocas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
