import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pareidolia/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Área fusiforme de caras; respuesta ~170 ms (N170); preferencia neonatal por esquemas de cara.
export const T = {
  caras: 0.58, // caras
  enchufe: 1.89, // enchufe
  nube: 3.71, // nube
  auto: 5.64, // auto
  final: 7.05, // final
  pareidolia: 10.11, // pareidolia
  zona: 12.14, // zona
  puntos: 16.00, // puntos
  linea: 17.09, // línea
  decimas: 19.42, // décimas
  mirando: 21.82, // mirando
  antepasados: 23.05, // antepasados
  roca: 24.44, // roca
  persona: 28.14, // persona
  peligroso: 29.96, // peligroso
  exceso: 32.91, // exceso
  nacen2: 34.26, // nacen
  recien: 35.13, // recién
  figuras: 36.87, // figuras
  eso: 38.62, // eso
  fin: 40.15, // FIN
};

const Enchufe: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-150} y={-150} width={300} height={300} rx={40} fill="#E8E4F0" />
    <rect x={-70} y={-70} width={30} height={70} rx={8} fill="#2A2440" />
    <rect x={40} y={-70} width={30} height={70} rx={8} fill="#2A2440" />
    <ellipse cx={0} cy={70} rx={30} ry={36} fill="#2A2440" />
  </g>
);

const Nube: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={20} rx={180} ry={80} fill="#D8D8E8" />
    <circle cx={-80} cy={-20} r={70} fill="#D8D8E8" />
    <circle cx={60} cy={-40} r={90} fill="#D8D8E8" />
    <circle cx={-50} cy={-10} r={14} fill="#8A8AA0" />
    <circle cx={40} cy={-20} r={14} fill="#8A8AA0" />
    <path d="M -10 0 Q 10 40 30 20" stroke="#8A8AA0" strokeWidth={8} fill="none" />
  </g>
);

const Auto: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -170 40 L -150 -40 Q -100 -110 0 -110 Q 100 -110 150 -40 L 170 40 Z" fill="#E8414F" />
    <rect x={-180} y={30} width={360} height={80} rx={20} fill="#C8303C" />
    <circle cx={-110} cy={60} r={28} fill="#FFF0A0" />
    <circle cx={110} cy={60} r={28} fill="#FFF0A0" />
    <path d="M -60 90 Q 0 120 60 90" stroke="#2A2440" strokeWidth={10} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Enchufe x={540} y={1030} s={1.3} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué ves caras en todo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.enchufe], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#E8E4F0" />
    </>
  );
};

// B. Un enchufe asustado, una nube con nariz, un auto que sonríe + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.enchufe, T.pareidolia], [1, 1.05])}>
      <Enchufe x={270} y={800} s={0.6} op={aparece(t, T.enchufe)} />
      <Nube x={760} y={820} s={0.8} op={aparece(t, T.nube)} />
      <Auto x={540} y={1200} s={1.1} op={aparece(t, T.auto)} />
      <BucleAbierto t={t} d={T.final} hasta={T.pareidolia} texto="quiénes lo hacen desde que nacen: al final" />
    </Lienzo>
  );
};

// C. Pareidolia: una zona del cerebro especializada en caras; le bastan dos puntos y una línea
export const Zona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pareidolia, T.decimas], [1, 1.05])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.pareidolia - 0.1)}>
          <Texto x={540} y={670} size={50} color={C.yellow}>
            pareidolia
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.zona)} transform="translate(540 870)">
          <path d="M -160 10 Q -170 -80 -90 -110 Q -20 -140 40 -120 Q 130 -130 160 -50 Q 180 30 130 70 Q 70 110 0 100 Q -100 110 -150 70 Z" fill="#E8A0B8" />
          <circle cx={60} cy={40} r={40} fill={C.yellow} opacity={0.7} filter="url(#brillo)" />
        </g>
        <circle cx={430} cy={1180} r={36} fill={C.white} opacity={aparece(t, T.puntos)} />
        <circle cx={650} cy={1180} r={36} fill={C.white} opacity={aparece(t, T.puntos)} />
        <rect x={440} y={1300} width={200} height={26} rx={13} fill={C.white} opacity={aparece(t, T.linea)} />
        <circle cx={540} cy={1240} r={220} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.linea + 0.3)} />
      </Lienzo>
      <Destello t={t} d={T.linea + 0.3} x={540} y={1240} tam={80} color={C.yellow} />
    </>
  );
};

// D. Responde en menos de dos décimas de segundo, antes de que sepas qué miras
export const Rapido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.decimas, T.antepasados], [1, 1.05])}>
      <Cifra x={540} y={850} texto="< 0,2 s" sub="para detectar una cara" op={aparece(t, T.decimas - 0.3)} w={560} />
      <Enchufe x={540} y={1240} s={0.7} op={aparece(t, T.mirando - 0.3)} />
      <Texto x={540} y={1440} size={32} color={C.white} op={aparece(t, T.mirando)}>
        antes de saber qué es
      </Texto>
    </Lienzo>
  );
};

// E. Confundir una roca con una cara no costaba nada; no ver a una persona o animal podía ser peligroso
export const Ancestro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.antepasados, T.nacen2], [1, 1.05])}>
        <g opacity={aparece(t, T.roca)} transform="translate(300 900)">
          <path d="M -160 80 Q -170 -60 -60 -100 Q 60 -120 150 -40 Q 190 60 140 100 Z" fill="#8A8698" />
          <circle cx={-40} cy={-20} r={14} fill="#4A4658" />
          <circle cx={40} cy={-26} r={14} fill="#4A4658" />
          <path d="M -30 40 Q 0 54 30 40" stroke="#4A4658" strokeWidth={8} fill="none" />
          <Visto x={0} y={200} s={36} />
          <Texto x={0} y={290} size={30} color="#3DFFA6">
            roca: no pasa nada
          </Texto>
        </g>
        <g opacity={aparece(t, T.persona)} transform="translate(780 900)">
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={-90 + i * 60} cy={(i % 2) * 30} r={80} fill="#1E4A2E" />
          ))}
          <circle cx={-30} cy={0} r={14} fill={C.yellow} opacity={0.6 + 0.4 * Math.sin(t * 6)} />
          <circle cx={30} cy={0} r={14} fill={C.yellow} opacity={0.6 + 0.4 * Math.sin(t * 6)} />
          <Texto x={0} y={290} size={30} color={C.red} op={aparece(t, T.peligroso)}>
            no verlo: peligro
          </Texto>
        </g>
        <Texto x={540} y={1360} size={36} color={C.yellow} op={aparece(t, T.exceso)}>
          mejor equivocarse por exceso
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.peligroso} x={780} y={900} r={200} color={C.red} />
    </>
  );
};

// F. Los recién nacidos ya prefieren mirar figuras con forma de cara
export const Bebe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mira = aparece(t, T.figuras);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nacen2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.recien - 0.1)} transform="translate(540 1250)">
          <circle cx={0} cy={0} r={110} fill="#F0C8A0" />
          <circle cx={-36 - 14 * mira} cy={-14 - 10 * mira} r={12} fill="#2A1A10" />
          <circle cx={36 - 14 * mira} cy={-14 - 10 * mira} r={12} fill="#2A1A10" />
          <path d="M -20 40 Q 0 54 20 40" stroke="#8A3A3A" strokeWidth={6} fill="none" />
        </g>
        <g opacity={aparece(t, T.figuras - 0.2)}>
          <rect x={150} y={700} width={300} height={300} rx={150} fill="#E8E4F0" />
          <circle cx={250} cy={810} r={26} fill="#2A2440" />
          <circle cx={350} cy={810} r={26} fill="#2A2440" />
          <rect x={260} y={900} width={80} height={20} rx={10} fill="#2A2440" />
          <rect x={630} y={700} width={300} height={300} rx={150} fill="#E8E4F0" />
          <circle cx={700} cy={920} r={26} fill="#2A2440" />
          <circle cx={860} cy={780} r={26} fill="#2A2440" />
          <rect x={760} y={840} width={20} height={80} rx={10} fill="#2A2440" />
        </g>
        <Visto x={300} y={1060} s={34} op={mira} />
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.recien)}>
          recién nacidos: prefieren caras
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.figuras} x={300} y={850} tam={70} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso ves caras en todo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
      <Persona x={-200} y={0} op={0} />
    </Lienzo>
  );
};
