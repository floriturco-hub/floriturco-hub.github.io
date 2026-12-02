import { interpolate, random } from "remotion";
import { Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/globoaero/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Montgolfier, Versalles, 19 de septiembre de 1783: oveja, pato y gallo.
export const T = {
  globo: 0.73, // globo
  aerostatico: 2.51, // aerostático
  helices: 4.76, // hélices
  final: 6.25, // final
  canasta: 9.74, // canasta
  quemador: 10.54, // quemador
  calienta: 11.13, // calienta
  moleculas: 13.89, // moléculas
  separan: 16.00, // separan
  menos: 18.55, // menos
  frio: 21.53, // frío
  corcho: 23.31, // corcho
  timon: 26.76, // timón
  suben: 28.76, // suben
  vientos: 30.04, // vientos
  pasajeros2: 32.36, // pasajeros
  francia: 33.53, // Francia
  oveja: 36.22, // oveja
  pato: 37.02, // pato
  gallo: 37.74, // gallo
  asi: 38.51, // Así
  fin: 40.22, // FIN
};

const Globo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly llama?: number; readonly op?: number }> = ({ x, y, s = 1, llama = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 0 -300 Q 200 -300 200 -100 Q 200 30 60 120 L -60 120 Q -200 30 -200 -100 Q -200 -300 0 -300 Z" fill={C.red} />
    <path d="M 0 -300 Q 80 -300 80 -100 Q 80 30 25 120 L -25 120 Q -80 30 -80 -100 Q -80 -300 0 -300 Z" fill={C.yellow} />
    <line x1={-55} y1={120} x2={-45} y2={200} stroke="#8A6A4A" strokeWidth={4} />
    <line x1={55} y1={120} x2={45} y2={200} stroke="#8A6A4A" strokeWidth={4} />
    <rect x={-55} y={200} width={110} height={80} rx={10} fill="#A8784A" />
    <path d={`M -14 160 Q 0 ${130 - 40 * llama} 14 160 Z`} fill={C.orange} opacity={llama} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Globo x={540} y={1000 - 20 * Math.sin(t * 1.5)} s={1.3} llama={0.5 + 0.5 * Math.sin(t * 9)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo vuela un globo sin motor?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aerostatico], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. Sube cientos de metros sin hélices ni alas + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.aerostatico, T.canasta], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.aerostatico, T.canasta], [1, 1.05])}>
      <rect x={-60} y={1380} width={1200} height={200} fill="#2A4A2A" />
      <Globo x={540} y={1150 - 350 * sube} s={0.9} llama={1} />
      <Texto x={540} y={1460} size={34} color={C.white} op={aparece(t, T.helices)}>
        sin hélices ni alas
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.canasta} texto="sus primeros pasajeros: al final" />
    </Lienzo>
  );
};

// C. Un quemador sobre la canasta calienta el aire del globo
export const Quemador: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const llama = aparece(t, T.quemador) * (0.6 + 0.4 * Math.sin(t * 12));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.canasta, T.moleculas], [1, 1.05])}>
        <Globo x={540} y={950} s={1.4} llama={llama} />
        <Texto x={820} y={1300} size={32} color={C.orange} op={aparece(t, T.quemador)} anchor="start">
          quemador
        </Texto>
        <g opacity={aparece(t, T.calienta)}>
          {[0, 1, 2, 3].map((i) => {
            const u = (t * 0.7 + i / 4) % 1;
            return <path key={i} d={`M ${480 + i * 40} ${1100 - u * 400} q 15 -20 0 -40 q -15 -20 0 -40`} stroke={C.orange} strokeWidth={6} fill="none" opacity={1 - u} />;
          })}
        </g>
      </Lienzo>
    </>
  );
};

// D. Las moléculas calientes se separan: dentro cabe menos aire; el globo pesa menos que el aire frío
export const Moleculas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = aparece(t, T.separan);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.moleculas, T.corcho], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#4A7AC8" opacity={0.15} />
        <path d="M 540 680 Q 820 680 820 960 Q 820 1150 620 1260 L 460 1260 Q 260 1150 260 960 Q 260 680 540 680 Z" fill={C.orange} opacity={0.18} stroke={C.orange} strokeWidth={6} />
        {new Array(40).fill(0).map((_, i) => {
          const dentro = i < 14;
          const a = t * (dentro ? 4 : 1.5) + i;
          const bx = dentro ? 380 + random(`dx${i}`) * 320 : random(`fx${i}`) < 0.5 ? 80 + random(`fx2${i}`) * 140 : 870 + random(`fx3${i}`) * 140;
          const by = dentro ? 780 + random(`dy${i}`) * 400 : 640 + random(`fy${i}`) * 820;
          const r = dentro ? 20 * (1 + 0.4 * sep) : 20;
          return <circle key={i} cx={bx + 14 * Math.sin(a)} cy={by + 14 * Math.cos(a * 1.3)} r={r} fill={dentro ? C.orange : "#6AC8FF"} opacity={dentro ? aparece(t, T.moleculas) : 0.8} />;
        })}
        <Texto x={540} y={640} size={34} color={C.orange} op={aparece(t, T.separan)}>
          calientes: se separan
        </Texto>
        <Texto x={540} y={1360} size={34} color={C.white} op={aparece(t, T.menos)}>
          dentro cabe menos aire
        </Texto>
        <Texto x={540} y={1430} size={34} color="#6AC8FF" op={aparece(t, T.frio)}>
          pesa menos que el aire frío
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Igual que un corcho sube en el agua, el globo sube en el aire
export const Corcho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.corcho, T.timon], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.corcho, T.timon], [1, 1.05])}>
      <rect x={120} y={900} width={360} height={500} rx={20} fill="#3A8AE8" opacity={0.5} />
      <rect x={250} y={1300 - 380 * sube} width={100} height={70} rx={14} fill="#C8925A" />
      <Texto x={300} y={1470} size={30} color="#6AC8FF">
        corcho en el agua
      </Texto>
      <Globo x={780} y={1250 - 350 * sube} s={0.6} llama={1} />
      <Flecha x1={950} y1={1300} x2={950} y2={900} color={C.yellow} op={aparece(t, T.corcho + 0.5)} />
      <Texto x={780} y={1470} size={30} color={C.yellow}>
        globo en el aire
      </Texto>
    </Lienzo>
  );
};

// F. Sin timón: suben o bajan buscando vientos que soplan hacia otro lado
export const Vientos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = interpolate(t, [T.suben, T.vientos + 1], [1200, 860], clamp);
  const x = 540 + (y < 1000 ? (t - T.vientos) * 80 : -(t - T.suben) * 40);
  return (
    <Lienzo zoom={interpolate(t, [T.timon, T.pasajeros2], [1, 1.05])}>
      <Texto x={540} y={660} size={36} color={C.white} op={aparece(t, T.timon)}>
        no tiene timón
      </Texto>
      {[0, 1].map((k) => (
        <g key={k} opacity={aparece(t, T.vientos - 0.3)}>
          {[0, 1, 2].map((i) => (
            <Flecha key={i} x1={k ? 140 + i * 300 : 380 + i * 300} y1={k ? 860 : 1240} x2={k ? 300 + i * 300 : 220 + i * 300} y2={k ? 860 : 1240} color={k ? "#3DFFA6" : C.cyan} grosor={6} />
          ))}
        </g>
      ))}
      <Globo x={x} y={y} s={0.45} llama={1} />
      <Texto x={540} y={1420} size={32} color={C.yellow} op={aparece(t, T.suben)}>
        sube o baja para elegir el viento
      </Texto>
    </Lienzo>
  );
};

const Animal: React.FC<{ readonly x: number; readonly y: number; readonly tipo: "oveja" | "pato" | "gallo"; readonly op: number }> = ({ x, y, tipo, op }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    {tipo === "oveja" ? (
      <>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={-40 + i * 26} cy={-10 + (i % 2) * 10} r={36} fill="#F4F0E8" />
        ))}
        <ellipse cx={-80} cy={-20} rx={26} ry={20} fill="#3A3A44" />
      </>
    ) : tipo === "pato" ? (
      <>
        <ellipse cx={0} cy={0} rx={70} ry={40} fill="#F4F4F8" />
        <circle cx={-60} cy={-40} r={28} fill="#3D9A5A" />
        <path d="M -88 -40 L -118 -34 L -88 -28 Z" fill={C.orange} />
      </>
    ) : (
      <>
        <ellipse cx={0} cy={0} rx={60} ry={44} fill="#C8642A" />
        <circle cx={-50} cy={-46} r={26} fill="#C8642A" />
        <path d="M -60 -72 L -50 -92 L -40 -72 Z" fill={C.red} />
        <path d="M 50 -20 Q 100 -60 80 10" stroke="#2A5A3A" strokeWidth={14} fill="none" />
      </>
    )}
  </g>
);

// G. Francia, 1783: una oveja, un pato y un gallo
export const Pasajeros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pasajeros2, T.asi], [1, 1.06])}>
        <Cifra x={540} y={720} texto="1783" sub="Francia" op={aparece(t, T.francia - 0.2)} w={380} />
        <rect x={180} y={1160} width={720} height={200} rx={20} fill="#A8784A" />
        <Animal x={300} y={1110} tipo="oveja" op={aparece(t, T.oveja)} />
        <Animal x={560} y={1120} tipo="pato" op={aparece(t, T.pato)} />
        <Animal x={800} y={1110} tipo="gallo" op={aparece(t, T.gallo)} />
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.gallo)}>
          oveja, pato y gallo
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.gallo} x={540} y={1100} n={20} semilla="gl" velocidad={280} gravedad={300} vida={0.9} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: así vuela un globo sin motor (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
