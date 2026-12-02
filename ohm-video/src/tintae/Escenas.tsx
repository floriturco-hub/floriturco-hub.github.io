import { interpolate, random } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tintae/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tinta electrónica electroforética (microcápsulas): biestable, solo consume al refrescar.
export const T = {
  pantalla: 0.58, // pantalla
  lectores: 2.36, // lectores
  papel: 4.44, // papel
  sol: 5.89, // sol
  final: 6.84, // final
  propia: 11.27, // propia
  capsulas: 12.62, // cápsulas
  cabello: 14.44, // cabello
  liquido: 15.20, // líquido
  blancas: 18.04, // blancas
  positiva: 18.91, // positiva
  negras: 20.22, // negras
  negativa: 21.02, // negativa
  electrodo: 23.20, // electrodo
  atrae: 24.80, // atrae
  letras: 28.51, // letras
  refleja: 30.00, // refleja
  deslumbra: 32.69, // deslumbra
  sol2: 33.74, // sol
  bateria2: 35.27, // batería
  pagina: 37.74, // página
  eso: 38.55, // eso
  fin: 40.51, // FIN
};

const PAPEL = "#E8E4D8";

const Lector: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-170} y={-240} width={340} height={480} rx={26} fill="#2A2A34" />
    <rect x={-140} y={-200} width={280} height={380} fill={PAPEL} />
    {new Array(9).fill(0).map((_, i) => (
      <rect key={i} x={-120} y={-180 + i * 38} width={i % 3 === 2 ? 160 : 240} height={14} fill="#3A3A44" />
    ))}
  </g>
);

// Cápsula: up = 1 blancas arriba (punto blanco), 0 negras arriba
const Capsula: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly up: number; readonly signos?: number; readonly op?: number }> = ({ x, y, r = 70, up, signos = 0, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill="#6AC8FF" opacity={0.18} stroke="#BFE8FF" strokeWidth={3} />
    {new Array(6).fill(0).map((_, i) => {
      const dx = (random(`b${i}`) - 0.5) * r;
      const yb = y + interpolate(up, [0, 1], [r * 0.45, -r * 0.45]) + (random(`bb${i}`) - 0.5) * 20;
      const yn = y + interpolate(up, [0, 1], [-r * 0.45, r * 0.45]) + (random(`nn${i}`) - 0.5) * 20;
      return (
        <g key={i}>
          <circle cx={x + dx} cy={yb} r={r * 0.14} fill="#FFFFFF" />
          <circle cx={x - dx} cy={yn} r={r * 0.14} fill="#1A1A1A" stroke="#5A5A6A" strokeWidth={2} />
          {signos > 0 && i < 2 ? (
            <>
              <Texto x={x + dx} y={yb + 7} size={18} color="#C8303C" op={signos}>
                +
              </Texto>
              <Texto x={x - dx} y={yn + 7} size={18} color="#6AC8FF" op={signos}>
                −
              </Texto>
            </>
          ) : null}
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Lector x={540} y={1030} s={1.3} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta pantalla no cansa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.lectores], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PAPEL} />
    </>
  );
};

// B. Los lectores se leen como papel, incluso bajo el sol + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.lectores, T.propia], [1, 1.05])}>
      <g opacity={aparece(t, T.sol)}>
        <circle cx={860} cy={700} r={70} fill={C.yellow} />
        <Rayos x={860} y={700} t={t} n={10} largo={90} color={C.yellow} id="te" op={0.6} />
      </g>
      <Lector x={540} y={1080} s={1.1} />
      <Texto x={540} y={1420} size={36} color={PAPEL} op={aparece(t, T.papel)}>
        se lee como papel
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.propia} texto="por qué su batería dura semanas: al final" />
    </Lienzo>
  );
};

// C. No tiene luz propia: está llena de cápsulas del grosor de un cabello con líquido transparente
export const Capsulas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.propia, T.blancas], [1, 1.05])}>
      <g opacity={aparece(t, T.propia)} transform="translate(540 760)">
        <circle cx={0} cy={0} r={60} fill={C.yellow} opacity={0.5} />
        <rect x={-25} y={55} width={50} height={40} rx={8} fill="#9A96B0" />
        <Cruz x={0} y={20} s={70} />
      </g>
      <Texto x={540} y={930} size={34} color={C.white} op={aparece(t, T.propia)}>
        sin luz propia
      </Texto>
      {[0, 1, 2, 3, 4].map((i) => (
        <Capsula key={i} x={220 + i * 160} y={1130} up={i % 2} op={aparece(t, T.capsulas + i * 0.1)} />
      ))}
      <Texto x={540} y={1300} size={32} color="#BFE8FF" op={aparece(t, T.cabello)}>
        cápsulas del grosor de un cabello
      </Texto>
      <Texto x={540} y={1370} size={30} color={C.grey} op={aparece(t, T.liquido)}>
        con un líquido transparente
      </Texto>
    </Lienzo>
  );
};

// D. Adentro flotan partículas blancas (+) y negras (−)
export const Particulas2: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.blancas, T.electrodo], [1, 1.05])}>
      <Capsula x={540} y={1020} r={260} up={0.5 + 0.1 * Math.sin(t * 2)} signos={aparece(t, T.positiva)} />
      <Texto x={300} y={690} size={34} color="#FFFFFF" op={aparece(t, T.blancas)}>
        blancas: +
      </Texto>
      <Texto x={780} y={690} size={34} color="#9A96B0" op={aparece(t, T.negras)}>
        negras: −
      </Texto>
    </Lienzo>
  );
};

// E. Debajo, un electrodo cambia de carga y atrae arriba las blancas o las negras: así se forman las letras
export const Electrodo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const patron = [1, 0, 0, 1, 0, 1, 1, 0];
  const k = interpolate(t, [T.atrae, T.atrae + 0.8], [0.5, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.electrodo, T.refleja], [1, 1.05])}>
        {patron.map((p, i) => (
          <g key={i}>
            <Capsula x={170 + i * 105} y={900} r={48} up={p ? k : 1 - k} />
            <rect x={130 + i * 105} y={970} width={80} height={24} rx={6} fill={p ? "#C8303C" : "#3A6AC8"} opacity={aparece(t, T.electrodo)} />
          </g>
        ))}
        <Texto x={540} y={690} size={34} color={C.white} op={aparece(t, T.electrodo)}>
          un electrodo bajo cada punto
        </Texto>
        <g opacity={aparece(t, T.letras)} transform="translate(540 1220)">
          <rect x={-200} y={-90} width={400} height={180} fill={PAPEL} />
          <Texto x={0} y={30} size={96} color="#1A1A1A">
            Aa
          </Texto>
        </g>
        <Texto x={540} y={1400} size={34} color={C.yellow} op={aparece(t, T.letras)}>
          así se forman las letras
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.letras} x={540} y={1220} tam={70} color={C.yellow} />
    </>
  );
};

// F. Refleja la luz del ambiente como el papel: no deslumbra, y bajo el sol se ve mejor
export const Refleja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.refleja, T.bateria2], [1, 1.05])}>
      <circle cx={200} cy={700} r={70} fill={C.yellow} opacity={aparece(t, T.refleja - 0.1)} />
      <Flecha x1={260} y1={760} x2={500} y2={1000} color={C.yellow} op={aparece(t, T.refleja)} />
      <Flecha x1={560} y1={1000} x2={820} y2={760} color={PAPEL} op={aparece(t, T.refleja + 0.4)} />
      <rect x={300} y={1000} width={480} height={60} fill={PAPEL} opacity={aparece(t, T.refleja - 0.1)} />
      <Texto x={540} y={1200} size={36} color={PAPEL} op={aparece(t, T.refleja)}>
        refleja la luz, como el papel
      </Texto>
      <Texto x={540} y={1280} size={34} color="#3DFFA6" op={aparece(t, T.deslumbra)}>
        no te deslumbra
      </Texto>
      <Texto x={540} y={1360} size={34} color={C.yellow} op={aparece(t, T.sol2)}>
        bajo el sol: ¡mejor!
      </Texto>
    </Lienzo>
  );
};

// G. Solo gasta energía al cambiar de página
export const Bateria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(60).fill(0).map((_, i) => {
    const x = 180 + i * 12;
    const pico = i === 15 || i === 40 ? 160 : 0;
    return `${x},${1300 - pico * aparece(t, T.pagina)}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bateria2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.bateria2 - 0.1)} transform="translate(540 820)">
          <rect x={-180} y={-80} width={360} height={160} rx={20} fill="none" stroke={C.white} strokeWidth={10} />
          <rect x={180} y={-30} width={26} height={60} rx={6} fill={C.white} />
          <rect x={-162} y={-62} width={324} height={124} rx={10} fill="#3DFFA6" />
        </g>
        <line x1={180} y1={1300} x2={900} y2={1300} stroke={C.grey} strokeWidth={4} opacity={aparece(t, T.pagina)} />
        <polyline points={pts.join(" ")} fill="none" stroke={C.yellow} strokeWidth={8} opacity={aparece(t, T.pagina)} />
        <Texto x={540} y={1400} size={34} color={C.yellow} op={aparece(t, T.pagina)}>
          gasta solo al cambiar de página
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pagina} x={360} y={1200} r={120} color={C.yellow} />
    </>
  );
};

// H. Cierre: por eso esta pantalla no cansa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
