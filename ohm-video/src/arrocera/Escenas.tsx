import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arrocera/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  sencilla: 2.98, // sencilla
  chips: 3.98, // chips
  temporizador: 4.50, // tempor
  apaga: 5.60, // apaga
  listo: 7.50, // listo
  final: 8.40, // final
  iman: 9.22, // iman
  agua: 10.98, // agua
  temperatura: 11.98, // temperatura
  energia: 14.54, // energia
  hervirla: 15.68, // hervirla
  debajo: 16.62, // debajo
  ferrita: 18.72, // ferrita
  interruptor: 20.22, // interruptor
  absorbe: 21.66, // absorbe
  gota: 22.58, // gota
  calienta: 24.02, // calienta
  ferrita2: 27.46, // ferrita
  magnetismo: 29.86, // magnetismo
  suelta: 31.56, // suelta
  resorte: 32.44, // resorte
  palanca: 33.34, // palanca
  corriente: 34.32, // corriente
  mantener: 36.08, // mantener
  asi: 37.26, // asi
  fin: 39.08, // FIN
};

const CUERPO = "#F0EEF4";

// Arrocera: cocinando (luz roja) o manteniendo (luz amarilla); palanca arriba/abajo
const Arrocera: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly cocina?: number }> = ({ x, y, t, s = 1, cocina = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 -60 Q -260 -230 0 -230 Q 260 -230 260 -60 Z" fill="#E0DEE6" />
    <rect x={-30} y={-260} width={60} height={34} rx={14} fill="#A8AEBC" />
    <rect x={-280} y={-70} width={560} height={320} rx={70} fill={CUERPO} />
    <rect x={-120} y={120} width={240} height={90} rx={20} fill="#2A2440" />
    <circle cx={-60} cy={165} r={18} fill={cocina > 0.5 ? C.red : "#4A3A3A"} />
    <circle cx={60} cy={165} r={18} fill={cocina > 0.5 ? "#4A4A3A" : C.yellow} />
    <rect x={-22} y={cocina > 0.5 ? 60 : 90} width={44} height={50} rx={10} fill="#5A6070" />
    {cocina > 0.5
      ? [0, 1, 2].map((k) => {
          const u = (t * 0.6 + k / 3) % 1;
          return <circle key={k} cx={-40 + k * 40 + 10 * Math.sin(t * 2 + k)} cy={-280 - u * 200} r={20 + 25 * u} fill="#E8E6F0" opacity={0.5 * (1 - u)} />;
        })
      : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Arrocera x={540} y={1100} t={t} s={1.2} cocina={1} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sabe la arrocera cuándo parar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.sencilla], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

const Tachado: React.FC<{ readonly x: number; readonly y: number; readonly op: number; readonly tipo: "chip" | "reloj" }> = ({ x, y, op, tipo }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    {tipo === "chip" ? (
      <g>
        <rect x={-50} y={-50} width={100} height={100} rx={10} fill="#2A2E3A" stroke="#8C92A4" strokeWidth={4} />
        {[-30, 0, 30].map((d) => (
          <g key={d}>
            <line x1={d} y1={-50} x2={d} y2={-68} stroke="#8C92A4" strokeWidth={5} />
            <line x1={d} y1={50} x2={d} y2={68} stroke="#8C92A4" strokeWidth={5} />
          </g>
        ))}
      </g>
    ) : (
      <g>
        <circle cx={0} cy={0} r={55} fill="#2A2E3A" stroke="#8C92A4" strokeWidth={6} />
        <line x1={0} y1={0} x2={0} y2={-35} stroke="#E8E6F0" strokeWidth={6} />
        <line x1={0} y1={0} x2={25} y2={10} stroke="#E8E6F0" strokeWidth={6} />
      </g>
    )}
    <line x1={-70} y1={-70} x2={70} y2={70} stroke={C.red} strokeWidth={10} />
  </g>
);

// B. Sin chips ni temporizador, se apaga sola cuando el arroz está listo + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sencilla, T.agua], [1, 1.04])}>
        <Arrocera x={540} y={1120} t={t} cocina={t < T.apaga ? 1 : 0} />
        <Tachado x={260} y={720} op={aparece(t, T.chips)} tipo="chip" />
        <Tachado x={820} y={720} op={aparece(t, T.temporizador)} tipo="reloj" />
        <Texto x={540} y={1480} size={38} color={C.yellow} op={aparece(t, T.apaga)}>
          se apaga sola: arroz listo
        </Texto>
        <g opacity={aparece(t, T.final)}>
          <Texto x={540} y={470} color={C.white} size={34}>
            el imán que la apaga: al final
          </Texto>
          <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
          <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.agua], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
        </g>
      </Lienzo>
      <Flash t={t} d={T.apaga} color={C.yellow} />
    </>
  );
};

const Termometro: React.FC<{ readonly x: number; readonly y: number; readonly grados: number }> = ({ x, y, grados }) => {
  const v = Math.max(0, Math.min(1, (grados - 20) / 90));
  return (
    <g>
      <rect x={x - 24} y={y - 320} width={48} height={320} rx={24} fill="#2A2440" stroke="#DDEEFF" strokeWidth={4} />
      <rect x={x - 12} y={y - 20 - 280 * v} width={24} height={20 + 280 * v} rx={12} fill={grados > 100.5 ? C.red : C.orange} />
      <circle cx={x} cy={y + 20} r={40} fill={grados > 100.5 ? C.red : C.orange} />
      <Texto x={x} y={y + 110} size={40} color={C.white}>
        {`${Math.round(grados)} °C`}
      </Texto>
    </g>
  );
};

// Olla en corte con agua (nivel 0..1) y burbujas
const Olla: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly nivel: number }> = ({ x, y, t, nivel }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-220} y={-200} width={440} height={340} rx={30} fill="#3A3E4A" stroke="#A8AEBC" strokeWidth={10} />
    <rect x={-200} y={120 - 180} width={400} height={60} fill="#F4F0E6" opacity={0.9} />
    <rect x={-200} y={60 - 200 * nivel} width={400} height={200 * nivel} fill="#5AB8F0" opacity={0.6} />
    {nivel > 0.05
      ? new Array(8).fill(0).map((_, k) => {
          const u = (t * 0.9 + k / 8) % 1;
          return <circle key={k} cx={-170 + ((k * 47) % 340)} cy={60 - u * 200 * nivel} r={8} fill="#E8F6FF" opacity={1 - u} />;
        })
      : null}
  </g>
);

// C. Mientras haya agua, no pasa de 100 °C: la energía extra se va en hervirla
export const Cien: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.debajo], [1, 1.04])}>
        <Olla x={430} y={1050} t={t} nivel={1} />
        <Termometro x={850} y={1150} grados={interpolate(t, [T.agua, T.temperatura + 0.8], [60, 100], clamp)} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.temperatura)}>
          con agua, no pasa de 100 °C
        </Texto>
        <Texto x={540} y={1450} size={34} color={C.orange} op={aparece(t, T.energia)}>
          la energía extra se va en hervir
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.temperatura} color={C.orange} />
    </>
  );
};

// Mecanismo: fondo de la olla con ferrita; imán debajo (baja si se suelta); resorte y palanca; circuito
const Mecanismo: React.FC<{ readonly suelto: number; readonly ferritaOk: number; readonly circuito: number; readonly t: number }> = ({ suelto, ferritaOk, circuito, t }) => (
  <g>
    <rect x={240} y={700} width={600} height={60} rx={10} fill="#3A3E4A" stroke="#A8AEBC" strokeWidth={6} />
    <rect x={470} y={760} width={140} height={46} rx={8} fill={ferritaOk > 0.5 ? "#6A5ACD" : "#5A5A64"} />
    <Texto x={760} y={796} size={28} color={ferritaOk > 0.5 ? "#B0A0FF" : C.grey}>
      ferrita
    </Texto>
    <g transform={`translate(0 ${170 * suelto})`}>
      <rect x={480} y={812} width={120} height={70} rx={8} fill={C.red} />
      <rect x={480} y={812} width={60} height={70} rx={8} fill="#3A6AD8" />
      <Texto x={540} y={862} size={26} color="#FFFFFF">
        imán
      </Texto>
      <line x1={540} y1={882} x2={540} y2={980} stroke="#A8AEBC" strokeWidth={10} />
    </g>
    <path d={new Array(8).fill(0).map((_, k) => `${k ? "L" : "M"} ${k % 2 ? 500 : 580} ${1150 - k * (16 - 6 * suelto)}`).join(" ")} stroke={C.yellow} strokeWidth={6} fill="none" opacity={0.9} />
    <line x1={300} y1={1000 + 170 * suelto} x2={780} y2={1000 + 120 * suelto} stroke="#8C92A4" strokeWidth={14} strokeLinecap="round" />
    <path d="M 160 1300 L 160 1080 L 300 1080" stroke={circuito > 0.5 ? C.yellow : "#5A6070"} strokeWidth={8} fill="none" />
    <path d="M 920 1300 L 920 1080 L 780 1080" stroke={circuito > 0.5 ? C.yellow : "#5A6070"} strokeWidth={8} fill="none" />
    {circuito > 0.5 ? <circle cx={300 + ((t * 300) % 480)} cy={1080} r={8} fill={C.yellow} /> : null}
  </g>
);

// D. Debajo, un imán pegado a una ferrita mantiene cerrado el interruptor
export const Iman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.debajo, T.absorbe], [1, 1.04])}>
        <Mecanismo suelto={0} ferritaOk={1} circuito={aparece(t, T.interruptor)} t={t} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.debajo)}>
          debajo: un imán pegado a una ferrita
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.yellow} op={aparece(t, T.interruptor)}>
          mantiene cerrado el interruptor
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.ferrita} color="#B0A0FF" />
    </>
  );
};

// E. Al absorber la última gota la olla pasa de 100 °C; a ~103 °C la ferrita llega a su punto de Curie y el imán se suelta
export const Curie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = interpolate(t, [T.absorbe, T.gota + 0.6], [0.5, 0], clamp);
  const grados = interpolate(t, [T.calienta, T.ferrita2 + 0.6], [100, 103], clamp);
  const mec = aparece(t, T.ferrita2);
  const suelto = interpolate(t, [T.suelta, T.suelta + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.absorbe, T.resorte], [1, 1.04])}>
        <g opacity={1 - mec}>
          <Olla x={430} y={1050} t={t} nivel={nivel} />
          <Texto x={540} y={620} size={38} color={C.white} op={aparece(t, T.gota)}>
            se acaba la última gota
          </Texto>
        </g>
        <g opacity={mec}>
          <Mecanismo suelto={suelto} ferritaOk={aparece(t, T.magnetismo) > 0.5 ? 0 : 1} circuito={1} t={t} />
          <Texto x={540} y={620} size={40} color={C.yellow} op={aparece(t, T.magnetismo)}>
            punto de Curie: pierde el magnetismo
          </Texto>
        </g>
        <Termometro x={900} y={1150} grados={grados} />
      </Lienzo>
      <Flash t={t} d={T.suelta} color={C.red} />
    </>
  );
};

// F. Un resorte baja la palanca, corta la corriente y pasa a mantener el calor
export const Corte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const man = aparece(t, T.mantener);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.resorte, T.asi], [1, 1.04])}>
        <g opacity={1 - man}>
          <Mecanismo suelto={1} ferritaOk={0} circuito={t < T.corriente ? 1 : 0} t={t} />
          <Texto x={540} y={620} size={38} color={C.white} op={aparece(t, T.palanca)}>
            el resorte baja la palanca
          </Texto>
          <Texto x={540} y={1440} size={38} color={C.orange} op={aparece(t, T.corriente)}>
            corta la corriente
          </Texto>
        </g>
        <g opacity={man}>
          <Arrocera x={540} y={1100} t={t} cocina={0} />
          <Texto x={540} y={1480} size={38} color={C.yellow}>
            modo «mantener caliente»
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.corriente} color={C.orange} />
    </>
  );
};

// G. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
