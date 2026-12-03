import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arbol40frutas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Tree of 40 Fruit» de Sam Van Aken: frutas de hueso injertadas en un solo árbol.
export const T = {
  estados: 2.18, // Estados
  duraznos: 3.85, // duraznos
  almendras: 6.91, // almendras
  final: 9.16, // final
  artista: 11.05, // artista
  salvar: 13.09, // salvar
  junto: 18.22, // juntó
  hueso: 20.14, // hueso
  primavera: 23.20, // primavera
  yc: 25.31, // ¿Y
  injertos: 27.42, // injertos
  yema: 28.95, // yema
  corte: 30.69, // corte
  amarra: 31.93, // amarra
  capa: 32.66, // capa
  une: 34.69, // une
  crece: 35.56, // crece
  eso: 37.34, // eso
  fin: 39.71, // FIN
};

const CIELO = "#6AA8D8";
const FRUTAS = ["#F0A060", "#8A3A8A", "#D82A3A", "#F4C040", "#C8B080", "#E86A4A"];
const FLORES = ["#FFFFFF", "#F8B8D0", "#C890E0"];

// Árbol con ramas de colores; `frutas` 0-1 cuántas se ven, `flores` 0-1
const Arbol: React.FC<{ readonly t: number; readonly frutas: number; readonly flores?: number; readonly s?: number }> = ({ t, frutas, flores = 0, s = 1 }) => (
  <g transform={`translate(540 1460) scale(${s})`}>
    <path d="M -30 0 L -20 -360 L 20 -360 L 30 0 Z" fill="#6A4A2A" />
    {Array.from({ length: 6 }, (_, i) => {
      const a = -150 + i * 24;
      const r = (a * Math.PI) / 180;
      return <line key={i} x1={0} y1={-340} x2={300 * Math.cos(r)} y2={-340 + 300 * Math.sin(r)} stroke="#6A4A2A" strokeWidth={18} />;
    })}
    <ellipse cx={0} cy={-560} rx={380} ry={260} fill="#4A8A3A" />
    {Array.from({ length: 40 }, (_, i) => {
      const a = i * 2.4;
      const rr = 60 + (i % 10) * 30;
      const x = rr * Math.cos(a) * 1.3;
      const y = -560 + rr * Math.sin(a) * 0.75;
      const fr = i / 40 < frutas ? 1 : 0;
      return (
        <g key={i}>
          <circle cx={x} cy={y + 3 * Math.sin(t * 2 + i)} r={16} fill={FRUTAS[i % 6]} opacity={fr} />
          <circle cx={x + 12} cy={y - 18} r={12} fill={FLORES[i % 3]} opacity={flores} />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <Arbol t={t} frutas={1} />
    <Texto x={540} y={1300} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un árbol con cuarenta frutas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.estados], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#F0A060" />
    </>
  );
};

// B. EE. UU.: árboles con duraznos, ciruelas, cerezas, albaricoques y almendras en las mismas ramas + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.estados, T.artista], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <Arbol t={t} frutas={interpolate(t, [T.duraznos, T.almendras + 0.6], [0.1, 1], clamp)} />
      <BucleAbierto t={t} d={T.final} hasta={T.artista} texto="cómo se hace: al final" />
    </Lienzo>
  );
};

// C. El artista Sam Van Aken quería salvar variedades antiguas y las juntó en un árbol; todas son frutas de hueso
export const Artista: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.junto - 0.3, T.junto + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.artista, T.primavera], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.artista)}>
          <Texto x={540} y={666} size={44} color={C.yellow}>
            Sam Van Aken, artista
          </Texto>
        </Tarjeta>
        {Array.from({ length: 8 }, (_, i) => {
          const x0 = 120 + (i % 4) * 280;
          const y0 = 860 + Math.floor(i / 4) * 300;
          return (
            <g key={i} opacity={aparece(t, T.salvar) * (1 - junta * 0.9)} transform={`translate(${x0 + (540 - x0) * junta} ${y0 + (1050 - y0) * junta}) scale(${1 - junta * 0.6})`}>
              <rect x={-8} y={0} width={16} height={90} fill="#6A4A2A" />
              <circle cx={0} cy={-20} r={60} fill="#4A8A3A" />
              <circle cx={0} cy={-20} r={18} fill={FRUTAS[i % 6]} />
            </g>
          );
        })}
        <g opacity={junta}>
          <Arbol t={t} frutas={1} s={0.75} />
        </g>
        <Texto x={540} y={1470} size={38} color={C.white} op={aparece(t, T.hueso)}>
          todas son frutas de hueso
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.junto} x={540} y={1050} tam={100} color={C.yellow} />
    </>
  );
};

// D. En primavera florece en blanco, rosa y morado
export const Flores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primavera, T.yc], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Arbol t={t} frutas={0} flores={aparece(t, T.primavera)} />
        <Tarjeta x={290} y={600} w={500} h={100} op={aparece(t, T.primavera)}>
          <Texto x={540} y={666} size={44} color="#F8B8D0">
            primavera
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.primavera} x={540} y={900} n={30} colores={FLORES} semilla="flores" />
    </>
  );
};

// E. ¿Y cómo se hace? Injertos: una yema de otro árbol en un corte de la rama, se amarra; la capa viva se une y crece
export const Injerto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mete = interpolate(t, [T.corte, T.corte + 0.8], [0, 1], clamp);
  const crece = interpolate(t, [T.crece, T.eso], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A3A2A" />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yc)}>
          ¿cómo se hace?
        </Texto>
        <Tarjeta x={290} y={720} w={500} h={100} op={aparece(t, T.injertos)}>
          <Texto x={540} y={786} size={46} color={C.white}>
            injertos
          </Texto>
        </Tarjeta>
        <rect x={-60} y={1060} width={1200} height={90} rx={40} fill="#7A5A3A" />
        <rect x={-60} y={1090} width={1200} height={30} fill="#5ABA4A" opacity={aparece(t, T.capa)} />
        <path d="M 520 1060 L 540 1100 L 560 1060 Z" fill="#3A2A1A" opacity={aparece(t, T.corte)} />
        <g opacity={aparece(t, T.yema)} transform={`translate(${540 + (1 - mete) * 260} ${1050 - (1 - mete) * 120})`}>
          <ellipse cx={0} cy={0} rx={28} ry={16} fill="#9A7A4A" />
          <path d="M 0 -6 Q -12 -30 0 -44 Q 12 -30 0 -6 Z" fill="#5ABA4A" />
        </g>
        <g opacity={aparece(t, T.amarra)}>
          {[-30, -10, 10, 30].map((x) => (
            <line key={x} x1={540 + x - 12} y1={1050} x2={540 + x + 12} y2={1160} stroke="#E8E0C0" strokeWidth={8} />
          ))}
        </g>
        <g opacity={crece}>
          <path d={`M 540 1040 Q 560 ${1040 - 150 * crece} ${600 + 40 * crece} ${1040 - 250 * crece}`} stroke="#6A4A2A" strokeWidth={14} fill="none" />
          <circle cx={600 + 40 * crece} cy={1040 - 250 * crece} r={22 * crece} fill="#D82A3A" />
        </g>
        <Texto x={540} y={1300} size={38} color="#5ABA4A" op={aparece(t, T.une)}>
          la capa viva se une
        </Texto>
        <g opacity={aparece(t, T.crece)}>
          <Cifra x={540} y={1430} texto="+1 rama" color={C.yellow} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.une} x={540} y={1105} r={240} color="#5ABA4A" />
    </>
  );
};

// F. Cierre: por eso existe un árbol con cuarenta frutas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
