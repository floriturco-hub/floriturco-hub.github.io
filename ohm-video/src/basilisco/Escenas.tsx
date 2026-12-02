import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/basilisco/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Glasheen y McMahon (Nature, 1996): golpe, empuje y retirada antes de que se cierre la cavidad de aire.
export const T = {
  agua: 1.09, // agua
  centroamerica: 2.40, // Centroamérica
  patas: 5.67, // patas
  jesucristo: 7.64, // Jesucristo
  final: 9.02, // final
  basilisco: 12.00, // basilisco
  dedos: 14.40, // dedos
  flecos: 15.35, // flecos
  pisada: 18.18, // pisada
  tres: 19.86, // tres
  golpea: 21.09, // golpea
  empuja: 23.20, // empuja
  saca: 25.24, // saca
  hueco: 27.42, // hueco
  cierre: 30.69, // cierre
  rapidisimo: 33.74, // rapidísimo
  adultos2: 35.20, // adultos
  pesan: 36.00, // Pesan
  sostenerlos: 38.69, // sostenerlos
  asi: 40.33, // Así
  fin: 41.82, // FIN
};

const LAGARTO = "#5AAA4A";
const AGUA = "#2A7AB8";

const Lagarto: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly corre?: number; readonly hunde?: number; readonly op?: number }> = ({ x, y, s = 1, t, corre = 1, hunde = 0, op = 1 }) => {
  const a = Math.sin(t * 18) * corre;
  return (
    <g transform={`translate(${x} ${y + hunde * 80}) scale(${s})`} opacity={op}>
      <path d="M -40 -40 Q -200 -20 -260 30" stroke={LAGARTO} strokeWidth={18} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-70} rx={70} ry={36} fill={LAGARTO} transform="rotate(-35)" />
      <path d="M 30 -120 Q 50 -170 80 -150 L 90 -110 Z" fill={LAGARTO} />
      <circle cx={70} cy={-130} r={6} fill="#1A1A1A" />
      <path d="M -10 -100 Q 0 -150 30 -140" stroke="#3A8A3A" strokeWidth={8} fill="none" />
      <path d={`M -10 -40 L ${-10 + 40 * a} 0 L ${10 + 50 * a} 0`} stroke={LAGARTO} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M 10 -40 L ${10 - 40 * a} 0 L ${30 - 30 * a} 0`} stroke={LAGARTO} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1100} width={1200} height={420} fill={AGUA} />
    <Lagarto x={540 + 40 * Math.sin(t)} y={1100} s={1.6} t={t} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={420 + i * 80 + 40 * Math.sin(t)} cy={1100} r={20 + 10 * Math.sin(t * 18 + i)} fill="#BFE8FF" opacity={0.6} />
    ))}
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo corre sobre el agua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.centroamerica], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LAGARTO} />
    </>
  );
};

// B. En Centroamérica, un lagarto cruza el agua corriendo en dos patas: el lagarto Jesucristo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.centroamerica, T.basilisco], [150, 900], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.centroamerica, T.basilisco], [1, 1.05])}>
        <rect x={-60} y={1100} width={1200} height={420} fill={AGUA} />
        <Lagarto x={x} y={1100} s={1.1} t={t} />
        <Tarjeta x={190} y={640} w={700} h={110} op={aparece(t, T.jesucristo - 0.1)}>
          <Texto x={540} y={710} size={44} color={LAGARTO}>
            «lagarto Jesucristo»
          </Texto>
        </Tarjeta>
        <BucleAbierto t={t} d={T.final} hasta={T.basilisco} texto="por qué los adultos se hunden antes: al final" />
      </Lienzo>
      <Particulas t={t} d={T.patas} x={x} y={1100} n={14} semilla="bs" velocidad={200} gravedad={400} vida={0.6} duracion={1.5} colores={["#BFE8FF"]} />
    </>
  );
};

// C. El basilisco: dedos largos con flecos de piel que se abren y agrandan la pisada
export const Pata: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.flecos, T.pisada + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.basilisco, T.tres], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.basilisco - 0.1)}>
          <Texto x={540} y={670} size={50} color={LAGARTO}>
            basilisco
          </Texto>
        </Tarjeta>
        <g transform="translate(540 1050)" opacity={aparece(t, T.dedos)}>
          <ellipse cx={0} cy={60} rx={60} ry={50} fill={LAGARTO} />
          {[-40, -15, 10, 35].map((a, i) => {
            const r = (a * Math.PI) / 180;
            return (
              <g key={i} transform={`rotate(${a})`}>
                <rect x={-10} y={-220} width={20} height={240} rx={10} fill={LAGARTO} />
                {[0, 1, 2, 3, 4].map((k) => (
                  <path key={k} d={`M -10 ${-200 + k * 40} l ${-24 * abre} 10 M 10 ${-200 + k * 40} l ${24 * abre} 10`} stroke="#8ACA6A" strokeWidth={6} />
                ))}
                <circle cx={0} cy={0} r={0} fill="none" opacity={r} />
              </g>
            );
          })}
        </g>
        <Texto x={540} y={1300} size={34} color="#8ACA6A" op={aparece(t, T.flecos)}>
          flecos de piel que se abren
        </Texto>
        <Texto x={540} y={1380} size={32} color={C.white} op={aparece(t, T.pisada)}>
          y agrandan la pisada
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.pisada} x={540} y={900} tam={70} color="#8ACA6A" />
    </>
  );
};

// D. Cada paso: golpea el agua hacia abajo, empuja hacia atrás y saca la pata
export const Pasos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fases: [string, number, number, number, number, number][] = [
    ["golpea", T.golpea, 0, -70, 0, 70],
    ["empuja", T.empuja, 60, 0, -60, 0],
    ["saca", T.saca, 0, 70, 0, -70],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.tres, T.hueco], [1, 1.05])}>
      <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.tres)}>
        3 movimientos por paso
      </Texto>
      {fases.map(([txt, d, x1, y1, x2, y2], i) => (
        <g key={txt} opacity={aparece(t, d)} transform={`translate(${240 + i * 300} 1050)`}>
          <rect x={-130} y={-180} width={260} height={360} rx={30} fill={C.card} stroke={LAGARTO} strokeWidth={4} />
          <rect x={-130} y={60} width={260} height={120} rx={20} fill={AGUA} opacity={0.6} />
          <Flecha x1={x1} y1={y1} x2={x2} y2={y2} color={C.yellow} grosor={10} />
          <Texto x={0} y={150} size={34} color={C.white}>
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// E. Al golpear abre un hueco de aire; si saca la pata antes de que se cierre, no se hunde: corre rapidísimo
export const Hueco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ciclo = (t * 2.2) % 1;
  const prof = ciclo < 0.5 ? ciclo * 2 : 2 - ciclo * 2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hueco, T.adultos2], [1, 1.05])}>
        <rect x={-60} y={980} width={1200} height={540} fill={AGUA} />
        <path d={`M 380 980 Q 420 ${980 + 260 * prof * aparece(t, T.hueco)} 540 ${980 + 280 * prof * aparece(t, T.hueco)} Q 660 ${980 + 260 * prof * aparece(t, T.hueco)} 700 980 Z`} fill="#0A1A2A" />
        <g transform={`translate(540 ${880 + 200 * prof})`}>
          <rect x={-90} y={-20} width={180} height={40} rx={20} fill={LAGARTO} />
          <rect x={-14} y={-200} width={28} height={190} fill={LAGARTO} />
        </g>
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.hueco)}>
          abre un hueco de aire
        </Texto>
        <Texto x={540} y={1400} size={32} color={C.yellow} op={aparece(t, T.cierre)}>
          saca la pata antes de que se cierre
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.orange} op={aparece(t, T.rapidisimo)}>
          ¡rapidísimo!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cierre} x={540} y={1000} r={200} color={C.yellow} />
    </>
  );
};

// F. Los adultos pesan más: la fuerza de sus pasos no alcanza a sostenerlos tanto
export const Adultos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.adultos2, T.asi], [1, 1.06])}>
      <rect x={-60} y={1100} width={1200} height={420} fill={AGUA} />
      <Lagarto x={300} y={1100} s={0.8} t={t} />
      <Texto x={300} y={1300} size={30} color="#8ACA6A" op={aparece(t, T.adultos2)}>
        joven: liviano
      </Texto>
      <Lagarto x={760} y={1100} s={1.5} t={t} corre={0.5} hunde={interpolate(t, [T.sostenerlos - 0.3, T.sostenerlos + 0.8], [0, 1], clamp)} op={aparece(t, T.pesan - 0.2)} />
      <Texto x={760} y={1380} size={30} color={C.red} op={aparece(t, T.sostenerlos)}>
        adulto: se hunde
      </Texto>
    </Lienzo>
  );
};

// G. Cierre: así corre sobre el agua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
