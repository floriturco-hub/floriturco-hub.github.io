import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/delfindormir/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Sueño unihemisférico de ondas lentas en delfines; el ojo contralateral al hemisferio despierto, abierto.
export const T = {
  ahogarse: 1.31, // ahogarse
  aire: 3.64, // aire
  superficie: 5.09, // superficie
  final: 6.62, // final
  solos: 10.00, // solos
  decide: 12.44, // decide
  completo: 14.87, // completo
  ahogaria: 16.55, // ahogaría
  medio: 18.76, // medio
  descansa: 20.33, // descansa
  despierta: 21.89, // despierta
  tiburones: 24.58, // tiburones
  cambian: 26.40, // cambian
  horas: 29.09, // horas
  crias: 30.18, // crías
  mes: 32.29, // mes
  ojo2: 33.16, // ojo
  contrario: 34.51, // contrario
  abierto: 36.33, // abierto
  asi: 37.05, // Así
  fin: 39.05, // FIN
};

const DELFIN = "#7A9AB8";
const MAR = "#0A3A6A";

const Delfin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly ojo?: number; readonly op?: number }> = ({ x, y, s = 1, r = 0, ojo = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <path d="M -220 0 Q -120 -90 80 -60 Q 200 -40 260 -10 Q 200 10 80 40 Q -120 60 -220 0 Z" fill={DELFIN} />
    <path d="M -40 -70 L 10 -140 L 40 -62 Z" fill={DELFIN} />
    <path d="M -220 0 L -290 -50 L -270 0 L -290 50 Z" fill={DELFIN} />
    <path d="M -120 30 Q 0 60 120 30" stroke="#C8D8E8" strokeWidth={14} fill="none" opacity={0.6} />
    <ellipse cx={170} cy={-24} rx={12} ry={12 * ojo + 1} fill="#1A1A1A" />
    <circle cx={110} cy={-60} r={8} fill="#2A4A6A" />
  </g>
);

const Mitades: React.FC<{ readonly x: number; readonly y: number; readonly izq: number; readonly op?: number }> = ({ x, y, izq, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <path d="M -10 -120 Q -180 -130 -180 0 Q -180 120 -10 120 Z" fill={izq > 0.5 ? C.yellow : "#5A5678"} opacity={izq > 0.5 ? 0.9 : 0.6} />
    <path d="M 10 -120 Q 180 -130 180 0 Q 180 120 10 120 Z" fill={izq > 0.5 ? "#5A5678" : C.yellow} opacity={izq > 0.5 ? 0.6 : 0.9} />
    <Texto x={izq > 0.5 ? 95 : -95} y={10} size={40} color={C.white}>
      z
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={760} width={1200} height={760} fill={MAR} />
    <Delfin x={540} y={1050 + 10 * Math.sin(t)} s={1.3} ojo={0.2} />
    {[0, 1, 2].map((i) => (
      <Texto key={i} x={700 + i * 40} y={880 - i * 40 - 10 * Math.sin(t * 2 + i)} size={36 + i * 10} color={C.white}>
        z
      </Texto>
    ))}
    <Texto x={880} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo duerme un delfín sin ahogarse?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aire], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={DELFIN} />
    </>
  );
};

// B. Respiran aire y tienen que subir a la superficie + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.superficie - 0.3, T.superficie + 0.6], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.aire, T.solos], [1, 1.05])}>
      <rect x={-60} y={760} width={1200} height={760} fill={MAR} />
      <Delfin x={540} y={1150 - 380 * sube} s={1} r={-20 * sube} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={600 + i * 10} cy={720 - ((t * 200 + i * 40) % 140)} r={10} fill="#BFE8FF" opacity={sube} />
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.solos} texto="el ojo que dejan abierto: al final" />
    </Lienzo>
  );
};

// C. Nosotros respiramos solos dormidos; el delfín decide cada respiración: dormido del todo se ahogaría
export const Decide: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hunde = interpolate(t, [T.completo, T.ahogaria + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.solos, T.medio], [1, 1.05])}>
      <g opacity={aparece(t, T.solos)}>
        <Persona x={260} y={900} s={0.7} />
        <Texto x={260} y={1000} size={28} color={C.white}>
          tú: automático
        </Texto>
      </g>
      <rect x={480} y={760} width={600} height={700} fill={MAR} opacity={aparece(t, T.decide)} />
      <Delfin x={780} y={900 + 380 * hunde} s={0.6} ojo={1 - hunde} op={aparece(t, T.decide)} />
      <Texto x={780} y={720} size={30} color={C.yellow} op={aparece(t, T.decide)}>
        delfín: decide cada vez
      </Texto>
      <Cruz x={780} y={1300} s={60} op={aparece(t, T.ahogaria)} />
    </Lienzo>
  );
};

// D. Duerme con medio cerebro: una mitad descansa y la otra respira y vigila a los tiburones
export const Mitad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medio, T.cambian], [1, 1.05])}>
        <Mitades x={540} y={900} izq={1} op={aparece(t, T.medio - 0.1)} />
        <Texto x={360} y={1090} size={30} color={C.grey} op={aparece(t, T.descansa)}>
          descansa
        </Texto>
        <Texto x={720} y={1090} size={30} color={C.yellow} op={aparece(t, T.despierta)}>
          despierta
        </Texto>
        <g opacity={aparece(t, T.tiburones)} transform={`translate(${720 + 40 * Math.sin(t)} 1300)`}>
          <path d="M -120 0 Q 0 -40 120 0 Q 0 40 -120 0 Z" fill="#6A6A7A" />
          <path d="M -10 -24 L 20 -80 L 40 -18 Z" fill="#6A6A7A" />
        </g>
        <Texto x={360} y={1310} size={30} color={C.white} op={aparece(t, T.tiburones)}>
          vigila…
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.despierta} x={640} y={900} tam={70} color={C.yellow} />
    </>
  );
};

// E. Después cambian; sumando ambas mitades duermen varias horas al día
export const Cambian: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cambian, T.crias], [1, 1.05])}>
      <Mitades x={540} y={900} izq={t > T.cambian + 0.5 ? 0 : 1} />
      <Texto x={540} y={1120} size={36} color={C.white} op={aparece(t, T.cambian)}>
        ↔ cambian
      </Texto>
      <Reloj x={540} y={1320} r={100} frac={(t * 0.4) % 1} op={aparece(t, T.horas)} />
    </Lienzo>
  );
};

// F. Las crías y sus madres casi no duermen el primer mes
export const Crias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.crias, T.ojo2], [1, 1.05])}>
      <rect x={-60} y={760} width={1200} height={760} fill={MAR} />
      <Delfin x={520 + 40 * Math.sin(t)} y={1000} s={0.9} />
      <Delfin x={600 + 40 * Math.sin(t)} y={1170} s={0.5} />
      <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.mes)}>
        el primer mes, casi sin dormir
      </Texto>
    </Lienzo>
  );
};

// G. El ojo del lado contrario a la mitad despierta se queda abierto
export const Ojo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ojo2, T.asi], [1, 1.06])}>
        <rect x={-60} y={760} width={1200} height={760} fill={MAR} />
        <Delfin x={500} y={1080} s={1.4} ojo={aparece(t, T.abierto)} />
        <Mitades x={540} y={730} izq={0} op={aparece(t, T.contrario) * 0.9} />
        <circle cx={738} cy={1046} r={40} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.abierto)} />
        <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.abierto)}>
          un ojo siempre abierto
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.abierto} x={738} y={1046} r={120} color={C.yellow} />
    </>
  );
};

// H. Cierre: así duerme un delfín sin ahogarse (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
