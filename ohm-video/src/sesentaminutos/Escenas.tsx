import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sesentaminutos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Base 60 babilónica (muchos divisores; conteo con 12 falanges × 5); minutos y segundos (astrónomos griegos);
// 12 + 12 horas egipcias.
export const T = {
  contamos: 2.33, // Contamos
  sesenta: 4.95, // sesenta
  final: 6.69, // final
  babilonios: 9.89, // babilonios
  genial: 12.87, // genial
  divide: 14.47, // divide
  treinta: 20.73, // treinta
  manos: 22.33, // manos
  pulgar: 23.20, // pulgar
  docena: 27.67, // docena
  doce: 28.44, // Doce
  griegos: 31.86, // griegos
  yp: 35.13, // ¿Y
  egipcios: 36.87, // egipcios
  noche: 39.20, // noche
  eso: 40.87, // eso
  fin: 43.27, // FIN
};

const FONDO = "#2A2438";
const ARCILLA = "#C8A070";
const DIV = [2, 3, 4, 5, 6, 10, 12, 15, 20, 30];

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Reloj x={540} y={1040} r={300} frac={(t * 0.1) % 1} color={C.yellow} />
    <Texto x={540} y={1060} size={80} color={C.white}>
      60
    </Texto>
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué una hora tiene sesenta minutos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.contamos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Contamos de diez en diez, pero el tiempo de sesenta en sesenta + bucle abierto (por qué 24 horas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.contamos, T.babilonios], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <g opacity={aparece(t, T.contamos)}>
        <Cifra x={300} y={1000} texto="10" sub="casi todo" color={C.cyan} />
      </g>
      <g opacity={aparece(t, T.sesenta)}>
        <Cifra x={780} y={1000} texto="60" sub="el tiempo" color={C.yellow} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.babilonios} texto="por qué el día tiene 24 horas: al final" />
    </Lienzo>
  );
};

// C. Los babilonios contaban en base 60: se divide entre 2, 3, 4, 5, 6, 10, 12, 15, 20 y 30
export const Divisores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.divide + 0.5, T.treinta + 0.3], [0, DIV.length], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.babilonios, T.manos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A2E24" />
        <g opacity={aparece(t, T.babilonios)}>
          <rect x={290} y={640} width={500} height={220} rx={30} fill={ARCILLA} />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M ${340 + i * 70} 700 l 20 0 l -10 50 Z`} fill="#7A5A3A" />
          ))}
          <Texto x={540} y={830} size={34} color="#5A3A1A">
            babilonios: base 60
          </Texto>
        </g>
        {DIV.map((d, i) => (
          <g key={d} opacity={i < n ? 1 : 0}>
            <rect x={150 + (i % 5) * 160} y={960 + Math.floor(i / 5) * 170} width={140} height={140} rx={20} fill="#5A4A3A" />
            <Texto x={220 + (i % 5) * 160} y={1050 + Math.floor(i / 5) * 170} size={56} color={C.yellow}>
              {String(d)}
            </Texto>
          </g>
        ))}
        <Tarjeta x={190} y={1340} w={700} h={100} op={aparece(t, T.genial)}>
          <Texto x={540} y={1406} size={40} color={C.white}>
            genial para repartir
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.treinta} x={860} y={1200} tam={70} color={C.yellow} />
    </>
  );
};

// D. Con las manos: el pulgar recorre 12 falanges; la otra mano cuenta docenas: 12 × 5 = 60
export const Manos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fal = Math.floor(interpolate(t, [T.pulgar, T.docena], [0, 12], clamp));
  const dedos = Math.floor(interpolate(t, [T.docena, T.doce + 0.6], [0, 5], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.manos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(320 1120)">
          <rect x={-150} y={0} width={300} height={220} rx={60} fill="#E8B898" />
          {[0, 1, 2, 3].map((d) =>
            [0, 1, 2].map((f) => (
              <rect key={`${d}${f}`} x={-140 + d * 75} y={-80 - f * 90} width={60} height={84} rx={22} fill={d * 3 + f < fal ? C.yellow : "#E8B898"} stroke="#B8886A" strokeWidth={3} />
            )),
          )}
          <rect x={150} y={20} width={60} height={140} rx={28} fill="#D8A888" transform="rotate(-30 150 20)" />
        </g>
        <g transform="translate(780 1120)">
          <rect x={-150} y={0} width={300} height={220} rx={60} fill="#E8B898" />
          {[0, 1, 2, 3, 4].map((d) => (
            <rect key={d} x={-150 + d * 62} y={-230} width={52} height={240} rx={24} fill={d < dedos ? C.cyan : "#E8B898"} stroke="#B8886A" strokeWidth={3} />
          ))}
        </g>
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.manos)}>
          se cuenta con las manos
        </Texto>
        <Tarjeta x={240} y={1380} w={600} h={100} op={aparece(t, T.doce)}>
          <Texto x={540} y={1446} size={44} color={C.yellow}>
            12 × 5 = 60
          </Texto>
        </Tarjeta>
        <Texto x={540} y={760} size={34} color={C.cyan} op={aparece(t, T.griegos)}>
          los griegos: horas → minutos → segundos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.doce} x={540} y={1420} tam={80} color={C.yellow} />
    </>
  );
};

// E. ¿Y las 24 horas? Los egipcios: 12 horas de día y 12 de noche
export const Egipto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={600} height={960} fill="#E8B060" />
        <rect x={540} y={560} width={600} height={960} fill="#1A2044" opacity={aparece(t, T.noche)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y las 24 horas?
        </Texto>
        <g opacity={aparece(t, T.egipcios)}>
          <circle cx={270} cy={900} r={90} fill="#FFD84A" />
          <Cifra x={270} y={1200} texto="12" sub="de día" color="#5A2A0A" />
        </g>
        <g opacity={aparece(t, T.noche)}>
          <circle cx={810} cy={900} r={80} fill="#E8E8F0" />
          <circle cx={845} cy={880} r={70} fill="#1A2044" />
          <Cifra x={810} y={1200} texto="12" sub="de noche" color={C.white} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.noche} x={540} y={1050} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso una hora tiene sesenta minutos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
