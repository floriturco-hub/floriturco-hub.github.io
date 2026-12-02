import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cruz, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estaciones/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  estaciones: 1.10, // estaciones
  ni: 2.00, // Ni
  nieve: 2.76, // nieve
  verano: 3.46, // verano
  europa: 4.52, // Europa
  final: 5.36, // final
  clima: 6.82, // clima
  las: 8.32, // Las
  inclinada: 10.72, // inclinada
  durante: 11.60, // Durante
  hemisferio: 12.58, // hemisferio
  directo: 14.08, // directo
  horas: 14.96, // horas
  menos: 16.12, // menos
  pero: 16.94, // Pero
  ecuador: 17.58, // ecuador
  alto: 20.54, // alto
  dias: 21.90, // días
  no: 23.46, // No
  verano2: 23.78, // verano
  cambia: 25.74, // cambia
  lluvia: 26.50, // lluvia
  secas: 27.54, // secas
  lluvias: 28.82, // lluvias
  y: 29.46, // Y
  altura: 31.06, // altura
  pisos: 31.94, // pisos
  costa: 33.46, // costa
  bogota: 34.82, // Bogotá
  paramos: 36.40, // páramos
  fin: 37.70, // FIN
};

const INCL = 23.4;

// Tierra con eje inclinado; sol = ángulo (rad) hacia donde está el Sol, para la noche
const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly sol?: number; readonly ecuador?: number; readonly pin?: number }> = ({ x, y, r, sol, ecuador = 0, pin = 0 }) => {
  const id = `t${Math.round(x)}${Math.round(r)}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r} fill="#2F7FE0" />
      <g clipPath={`url(#${id})`}>
        <g transform={`rotate(${INCL} ${x} ${y})`}>
          <path d={`M ${x - r * 0.7} ${y - r * 0.6} q ${r * 0.5} ${-r * 0.3} ${r * 0.8} ${r * 0.1} q ${-r * 0.2} ${r * 0.4} ${-r * 0.6} ${r * 0.5} Z`} fill="#3DBE6A" />
          <path d={`M ${x - r * 0.15} ${y - r * 0.05} q ${r * 0.3} ${r * 0.1} ${r * 0.25} ${r * 0.5} q ${-r * 0.1} ${r * 0.3} ${-r * 0.3} ${r * 0.1} Z`} fill="#3DBE6A" />
          <path d={`M ${x + r * 0.3} ${y - r * 0.7} q ${r * 0.4} ${r * 0.1} ${r * 0.5} ${r * 0.4} q ${-r * 0.3} ${r * 0.1} ${-r * 0.5} ${-r * 0.4} Z`} fill="#3DBE6A" />
          <rect x={x - r} y={y - r * 0.08} width={r * 2} height={r * 0.16} fill={C.yellow} opacity={ecuador * 0.75} />
          <line x1={x - r} y1={y} x2={x + r} y2={y} stroke="#FFFFFF" strokeWidth={Math.max(2, r * 0.02)} strokeDasharray="8 8" opacity={0.6} />
        </g>
        {sol !== undefined ? (
          <rect x={x} y={y - r} width={r * 1.1} height={r * 2} fill="#05030F" opacity={0.6} transform={`rotate(${(sol * 180) / Math.PI + 180} ${x} ${y})`} />
        ) : null}
      </g>
      <line x1={x - Math.sin((INCL * Math.PI) / 180) * r * -1.3} y1={y - Math.cos((INCL * Math.PI) / 180) * r * 1.3} x2={x + Math.sin((INCL * Math.PI) / 180) * r * -1.3} y2={y + Math.cos((INCL * Math.PI) / 180) * r * 1.3} stroke="#E9EEF5" strokeWidth={Math.max(3, r * 0.025)} strokeLinecap="round" opacity={0.8} />
      {pin > 0 ? (
        <g opacity={pin} transform={`rotate(${INCL} ${x} ${y})`}>
          <circle cx={x - r * 0.12} cy={y - r * 0.06} r={Math.max(8, r * 0.05)} fill={C.red} stroke="#FFFFFF" strokeWidth={3} />
        </g>
      ) : null}
    </g>
  );
};

const Copo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#DFF4FF" strokeWidth={10} strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <line x1={0} y1={-70} x2={0} y2={70} />
        <line x1={0} y1={-46} x2={-18} y2={-62} />
        <line x1={0} y1={-46} x2={18} y2={-62} />
        <line x1={0} y1={46} x2={-18} y2={62} />
        <line x1={0} y1={46} x2={18} y2={62} />
      </g>
    ))}
  </g>
);

const SolIcono: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 60 }) => (
  <g>
    {new Array(10).fill(0).map((_, i) => (
      <line key={i} x1={x + Math.cos(i * 0.628) * r * 1.25} y1={y + Math.sin(i * 0.628) * r * 1.25} x2={x + Math.cos(i * 0.628) * r * 1.6} y2={y + Math.sin(i * 0.628) * r * 1.6} stroke="#FFC23A" strokeWidth={r * 0.16} strokeLinecap="round" />
    ))}
    <circle cx={x} cy={y} r={r} fill="#FFC23A" filter="url(#brillo)" />
  </g>
);

const Nube: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly gotas?: boolean; readonly t?: number }> = ({ x, y, s = 1, gotas = false, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {gotas
      ? [-30, 0, 30].map((dx, i) => <line key={dx} x1={dx} y1={30 + ((t * 120 + i * 20) % 40)} x2={dx - 6} y2={52 + ((t * 120 + i * 20) % 40)} stroke="#5FC8FF" strokeWidth={8} strokeLinecap="round" />)
      : null}
    <ellipse cx={0} cy={0} rx={70} ry={36} fill="#C8D2E4" />
    <circle cx={-26} cy={-20} r={30} fill="#C8D2E4" />
    <circle cx={20} cy={-30} r={36} fill="#C8D2E4" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rayos id="rini" x={540} y={1000} t={t} largo={800} op={0.2} />
    <Tierra x={540} y={1000} r={300} ecuador={0.7} pin={1} />
    <Texto x={860} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué Colombia no tiene estaciones?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ni], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Ni invierno con nieve ni verano abrasador + bucle abierto (qué decide el clima)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ni, T.las], [1, 1.05])}>
        <g opacity={aparece(t, T.ni)}>
          <Copo x={300} y={950} s={1.3} />
          <Cruz x={300} y={950} s={110} op={aparece(t, T.nieve + 0.3)} />
        </g>
        <g opacity={aparece(t, T.verano)}>
          <SolIcono x={780} y={950} r={80} />
          <Cruz x={780} y={950} s={110} op={aparece(t, T.verano + 0.6)} />
        </g>
        <Texto x={540} y={1250} size={40} color={C.white} op={aparece(t, T.europa)}>
          como en Europa
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.las} texto="qué decide el clima: al final" />
      </Lienzo>
    </>
  );
};

// C. Las estaciones existen porque la Tierra está inclinada
export const Inclinada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = interpolate(t, [T.las, T.pero], [0.2, Math.PI * 2 + 0.2], clamp);
  const ex = 540 + 360 * Math.cos(a);
  const ey = 1040 + 150 * Math.sin(a);
  const haciaSol = Math.atan2(1040 - ey, 540 - ex);
  const norte = Math.cos(a) < 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.las, T.pero], [1, 1.05])}>
        <ellipse cx={540} cy={1040} rx={360} ry={150} fill="none" stroke="#5FC8FF" strokeWidth={3} strokeDasharray="10 14" opacity={0.5} />
        {Math.sin(a) < 0 ? <Tierra x={ex} y={ey} r={90} sol={haciaSol} /> : null}
        <Rayos id="rinc" x={540} y={1040} t={t} largo={500} op={0.3} />
        <SolIcono x={540} y={1040} r={70} />
        {Math.sin(a) >= 0 ? <Tierra x={ex} y={ey} r={90} sol={haciaSol} /> : null}
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.inclinada)}>
          eje inclinado 23,4°
        </Texto>
        <Texto x={540} y={1340} size={38} color={C.yellow} op={aparece(t, T.hemisferio)}>
          {norte ? "verano en el norte" : "verano en el sur"}
        </Texto>
        <Texto x={540} y={1410} size={32} color={C.cyan} op={aparece(t, T.horas)}>
          sol más directo y más horas de luz... luego menos
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Cerca del ecuador el sol llega casi igual de alto todo el año y los días duran casi lo mismo
export const Ecuador: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const eu = 0.5 + 0.35 * Math.sin((t - T.dias) * 2.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.no], [1, 1.05])}>
        <Tierra x={540} y={930} r={280} ecuador={aparece(t, T.ecuador)} pin={aparece(t, T.ecuador + 0.4)} />
        <Texto x={540} y={600} size={44} color={C.yellow} op={aparece(t, T.ecuador)}>
          ecuador
        </Texto>
        <g opacity={aparece(t, T.alto)}>
          <SolIcono x={540} y={700} r={36} />
          <Texto x={760} y={712} size={30} color="#FFC23A" anchor="start">
            sol alto todo el año
          </Texto>
        </g>
        <g opacity={aparece(t, T.dias)}>
          <Medidor x={200} y={1310} w={680} valor={0.5} color={C.yellow} etiqueta="Colombia: ~12 h de luz" />
          <Medidor x={200} y={1440} w={680} valor={eu} color={C.cyan} etiqueta="Europa: de 8 a 16 h" />
        </g>
      </Lienzo>
    </>
  );
};

// E. No hay verano ni invierno: cambia la lluvia (temporadas secas y de lluvias)
const MESES = "EFMAMJJASOND".split("");
const SECO = [1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1];
export const Lluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.no, T.y], [1, 1.05])}>
        <g opacity={1 - aparece(t, T.cambia - 0.2)}>
          <Texto x={540} y={900} size={64} color={C.white}>
            verano / invierno
          </Texto>
          <Cruz x={540} y={880} s={160} op={aparece(t, T.verano2)} />
        </g>
        <g opacity={aparece(t, T.cambia)}>
          <Texto x={540} y={620} size={48} color={C.cyan}>
            lo que cambia es la lluvia
          </Texto>
          {MESES.map((m, i) => {
            const x = 100 + (i % 6) * 150;
            const y = 840 + Math.floor(i / 6) * 300;
            const vis = aparece(t, T.secas - 0.5 + i * 0.12);
            return (
              <g key={i} opacity={vis}>
                <rect x={x - 60} y={y - 100} width={120} height={200} rx={20} fill={SECO[i] ? "#5A4020" : "#1A3A6A"} />
                {SECO[i] ? <SolIcono x={x} y={y - 20} r={26} /> : <Nube x={x} y={y - 30} s={0.6} gotas t={t} />}
                <Texto x={x} y={y + 76} size={34} color={C.white}>
                  {m}
                </Texto>
              </g>
            );
          })}
          <Texto x={300} y={1450} size={34} color="#FFC23A" op={aparece(t, T.secas)}>
            secas
          </Texto>
          <Texto x={780} y={1450} size={34} color="#5FC8FF" op={aparece(t, T.lluvias)}>
            de lluvias
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. El clima lo decide la altura: los pisos térmicos (costa, Bogotá, páramo)
export const Pisos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const capa = (y0: number, y1: number, color: string, d: number) => {
    const w0 = ((y0 - 600) / 860) * 470;
    const w1 = ((y1 - 600) / 860) * 470;
    return <path d={`M ${540 - w0} ${y0} L ${540 + w0} ${y0} L ${540 + w1} ${y1} L ${540 - w1} ${y1} Z`} fill={color} opacity={0.4 + 0.6 * aparece(t, d)} />;
  };
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.fin + 0.5], [1, 1.06])}>
        {capa(1200, 1460, "#E88A3A", T.costa)}
        {capa(900, 1200, "#5AAE4A", T.bogota - 0.6)}
        {capa(720, 900, "#3A7A6A", T.bogota)}
        {capa(600, 720, "#8AA0C0", T.paramos)}
        <path d="M 540 600 L 600 680 L 480 680 Z" fill="#FFFFFF" />
        <Texto x={540} y={540} size={44} color={C.white} op={aparece(t, T.pisos)}>
          pisos térmicos
        </Texto>
        <g opacity={aparece(t, T.costa)}>
          <path d="M 180 1440 Q 190 1360 200 1300" stroke="#7A5A30" strokeWidth={12} fill="none" />
          {[-60, -20, 20, 60].map((a) => (
            <path key={a} d="M 200 1300 q 30 -10 60 20" stroke="#3DBE6A" strokeWidth={10} fill="none" transform={`rotate(${a} 200 1300)`} />
          ))}
          <Texto x={560} y={1400} size={40} color={C.white}>
            costa ~30 °C
          </Texto>
        </g>
        <g opacity={aparece(t, T.bogota)}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={480 + i * 34} y={830 - (i % 2) * 30} width={28} height={70 + (i % 2) * 30} fill="#E9EEF5" />
          ))}
          <Texto x={680} y={850} size={36} color="#9FE09A" anchor="start">
            Bogotá ~14 °C
          </Texto>
        </g>
        <g opacity={aparece(t, T.paramos)}>
          <Texto x={630} y={690} size={36} color="#BFE8FF" anchor="start">
            páramo &lt;10 °C
          </Texto>
        </g>
        <line x1={120} y1={1460} x2={120} y2={620} stroke={C.grey} strokeWidth={4} opacity={aparece(t, T.altura)} />
        <Texto x={150} y={640} size={28} color={C.grey} anchor="start" op={aparece(t, T.altura)}>
          altura ↑
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.paramos} x={540} y={600} tam={90} color="#DFF4FF" />
      <Onda t={t} d={T.altura} x={540} y={1000} r={260} color={C.cyan} />
    </>
  );
};
