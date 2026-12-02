import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cajanegra/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Registradores de vuelo (CVR y FDR): 3.400 G y 1.100 °C.
export const T = {
  naranja: 1.10, // naranja
  accidente: 2.52, // accidente
  buscan: 3.76, // buscan
  final: 5.42, // final
  realidad: 7.62, // realidad
  franjas: 9.48, // franjas
  restos: 11.70, // restos
  mar: 12.96, // mar
  dos: 14.38, // dos
  voces: 15.86, // voces
  datos: 18.06, // datos
  altura: 19.20, // altura
  mandos: 21.44, // mandos
  cola: 22.68, // cola
  choque: 24.84, // choque
  agua: 25.94, // agua
  baliza: 26.50, // baliza
  semanas: 27.76, // semanas
  aguanta2: 30.06, // aguanta
  golpes: 30.70, // Golpes
  gravedad: 32.90, // gravedad
  fuego: 33.56, // fuego
  grados: 34.70, // grados
  asi: 35.46, // Así
  fin: 37.76, // FIN
};

const NARANJA = "#F87A1E";

const Caja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly texto?: string }> = ({ x, y, s = 1, r = 0, texto = "" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-110} width={340} height={220} rx={16} fill={NARANJA} />
    <rect x={-170} y={-60} width={340} height={22} fill="#F2F2F2" opacity={0.85} />
    <rect x={-170} y={38} width={340} height={22} fill="#F2F2F2" opacity={0.85} />
    <circle cx={-130} cy={-80} r={8} fill="#5A3010" />
    <circle cx={130} cy={-80} r={8} fill="#5A3010" />
    <text x={0} y={18} textAnchor="middle" fontSize={34} fontWeight={800} fill="#2A1A0A" fontFamily="sans-serif">
      {texto}
    </text>
  </g>
);

const Avion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cola?: number }> = ({ x, y, s = 1, cola = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -380 -10 Q -380 -40 -320 -40 L 320 -40 Q 400 -40 420 0 Q 400 40 320 40 L -320 40 Q -380 40 -380 10 Z" fill="#E9EEF5" />
    <path d="M -340 -40 L -400 -150 L -300 -150 L -240 -40 Z" fill={cola > 0.5 ? NARANJA : "#E9EEF5"} />
    <path d="M -60 20 L -200 160 L -120 160 L 60 20 Z" fill="#C8CED8" />
    <circle cx={-330} cy={-10} r={cola > 0 ? 40 * cola : 0} fill="none" stroke={C.yellow} strokeWidth={6} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Caja x={500} y={1060 + 8 * Math.sin(t * 2)} s={1.3} texto="caja negra" />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la caja negra es naranja?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.accidente], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NARANJA} />
    </>
  );
};

// B. Tras un accidente aéreo, todos buscan la caja negra + bucle abierto (lo que aguanta)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.accidente, T.realidad], [1, 1.05])}>
        <Avion x={540} y={980} s={1} />
        <g opacity={aparece(t, T.buscan)}>
          <circle cx={540 + 200 * Math.sin(t * 1.5)} cy={1300} r={90} fill="none" stroke={C.yellow} strokeWidth={10} />
          <line x1={600 + 200 * Math.sin(t * 1.5)} y1={1360} x2={680 + 200 * Math.sin(t * 1.5)} y2={1440} stroke={C.yellow} strokeWidth={16} strokeLinecap="round" />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.realidad} texto="todo lo que aguanta: al final" />
      </Lienzo>
    </>
  );
};

// C. En realidad es naranja brillante con franjas reflectantes: para hallarla entre restos o en el mar
export const Naranja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.realidad, T.dos], [1, 1.05])}>
        <rect x={-60} y={1160} width={1200} height={360} fill="#1E4A80" opacity={aparece(t, T.mar - 0.3)} />
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={140 + random(`rx${i}`) * 800} y={1220 + random(`ry${i}`) * 200} width={60 + random(`rw${i}`) * 80} height={20} fill="#5A6070" opacity={aparece(t, T.restos)} transform={`rotate(${random(`rr${i}`) * 60 - 30} ${180 + random(`rx${i}`) * 800} 1300)`} />
        ))}
        <Caja x={540} y={1000} s={1.3} />
        <Texto x={540} y={680} size={48} color={NARANJA} op={aparece(t, T.realidad)}>
          ¡naranja brillante!
        </Texto>
        <Texto x={540} y={760} size={34} color={C.white} op={aparece(t, T.franjas)}>
          con franjas reflectantes
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.franjas} x={720} y={940} tam={80} color="#FFFFFF" />
    </>
  );
};

// D. Son dos: una graba las voces de la cabina; la otra, miles de datos del vuelo
export const Dos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dos, T.cola], [1, 1.05])}>
        <Caja x={300} y={920} s={0.8} />
        <Caja x={780} y={920} s={0.8} />
        <g opacity={aparece(t, T.voces)}>
          <rect x={280} y={1060} width={40} height={80} rx={20} fill="#C8CED8" />
          <path d="M 260 1120 Q 300 1180 340 1120" stroke="#C8CED8" strokeWidth={6} fill="none" />
          <Texto x={300} y={1230} size={30} color={C.white}>
            voces de la cabina
          </Texto>
        </g>
        <g opacity={aparece(t, T.datos)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M 660 ${1080 + i * 40} ${new Array(8).fill(0).map((_, k) => `L ${660 + k * 34} ${1080 + i * 40 + 14 * Math.sin(k + i + t * 2)}`).join(" ")}`} stroke={[C.cyan, C.yellow, "#3DDC84"][i]} strokeWidth={5} fill="none" opacity={aparece(t, [T.altura, T.altura + 0.5, T.mandos][i])} />
          ))}
          <Texto x={780} y={1230} size={30} color={C.white}>
            datos del vuelo
          </Texto>
        </g>
        <Texto x={540} y={680} size={48} color={C.yellow} op={aparece(t, T.dos)}>
          no es una: son dos
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Van en la cola, la parte que mejor resiste un choque
export const Cola: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cola, T.agua], [1, 1.05])}>
        <Avion x={560} y={1040} s={1.05} cola={aparece(t, T.cola)} />
        <Texto x={540} y={720} size={44} color={NARANJA} op={aparece(t, T.cola)}>
          van en la cola
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.white} op={aparece(t, T.choque)}>
          la parte que mejor resiste un choque
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Si caen al agua, una baliza emite pitidos durante semanas
export const Baliza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.aguanta2], [1, 1.05])}>
        <rect x={-60} y={600} width={1200} height={920} fill="#0E2A5A" opacity={aparece(t, T.agua)} />
        <rect x={-60} y={1380} width={1200} height={140} fill="#C8A86A" opacity={0.6 * aparece(t, T.agua)} />
        <Caja x={540} y={1300} s={0.6} r={-10} />
        {[0, 1, 2].map((i) => {
          const u = (t * 0.7 + i / 3) % 1;
          return <circle key={i} cx={540} cy={1300} r={60 + u * 500} fill="none" stroke={C.cyan} strokeWidth={6} opacity={(1 - u) * aparece(t, T.baliza)} />;
        })}
        <Texto x={540} y={720} size={44} color={C.cyan} op={aparece(t, T.baliza)}>
          ¡bip... bip... bip!
        </Texto>
        <Texto x={540} y={800} size={34} color={C.white} op={aparece(t, T.semanas)}>
          durante semanas
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Aguanta golpes de 3400 veces la gravedad y fuego a 1100 grados
export const Aguanta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.golpes + 0.3, 18, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aguanta2, T.asi], [1, 1.06])} dx={s.dx} dy={s.dy}>
        <Caja x={540} y={1120} s={1} />
        <Cifra x={300} y={760} texto="3400 G" sub="golpes" op={aparece(t, T.gravedad - 0.3)} color={C.yellow} w={360} />
        <Cifra x={780} y={760} texto="1100 °C" sub="fuego" op={aparece(t, T.grados - 0.3)} color={C.orange} w={380} />
        <g opacity={aparece(t, T.fuego)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${380 + i * 80} 1270 q -30 -80 0 -150 q 30 70 0 150 z`} fill={i % 2 ? C.orange : C.yellow} opacity={0.6 + 0.4 * Math.sin(t * 9 + i)} />
          ))}
        </g>
      </Lienzo>
      <Onda t={t} d={T.golpes + 0.3} x={540} y={1120} r={300} color={C.yellow} />
      <Particulas t={t} d={T.fuego} x={540} y={1200} n={30} semilla="cn" velocidad={300} gravedad={-200} vida={0.9} duracion={0.4} colores={[C.orange, C.yellow]} />
    </>
  );
};

// H. Cierre: así que sí, la caja negra es naranja (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
