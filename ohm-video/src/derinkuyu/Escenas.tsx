import { interpolate } from "remotion";
import { Destello, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/derinkuyu/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Derinkuyu (Capadocia, Turquía): descubierta en 1963 tras una pared de una casa; ~85 m de
// profundidad, varios niveles, miles de personas; toba volcánica; más de 50 pozos de ventilación; puertas de piedra rodantes.
export const T = {
  turquia: 4.29, // Turquía
  derribo: 4.87, // derribó
  tunel: 7.49, // túnel
  final: 8.44, // final
  ciudad: 12.07, // ciudad
  ochenta: 15.35, // ochenta
  miles: 18.40, // miles
  establos: 20.69, // establos
  iglesia: 23.49, // iglesia
  roca: 24.44, // roca
  chimeneas: 28.44, // chimeneas
  yp: 30.96, // ¿Y
  piedras: 33.02, // piedras
  rodaban: 34.04, // rodaban
  dentro: 37.24, // dentro
  eso: 37.96, // eso
  fin: 40.80, // FIN
};

const TOBA = "#D8C0A0";
const OSCURO = "#3A2A20";

// Pared de la casa con grieta; `cae` 0..1 la derriba y deja ver el túnel oscuro
const Pared: React.FC<{ readonly cae: number; readonly t: number }> = ({ cae, t }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#E8D8C0" />
    <rect x={-60} y={1380} width={1200} height={140} fill="#8A6A4A" />
    <path d="M 340 1380 L 340 960 Q 540 820 740 960 L 740 1380 Z" fill="#120A08" />
    <g opacity={1 - cae}>
      {Array.from({ length: 24 }, (_, i) => {
        const cx = 360 + (i % 6) * 64;
        const cy = 900 + Math.floor(i / 6) * 120;
        return <rect key={i} x={cx - 60 * 0} y={cy + cae * 300 * (1 + (i % 3))} width={62} height={118} fill={i % 2 ? "#D8C8A8" : "#E0D0B0"} stroke="#B8A888" strokeWidth={2} />;
      })}
      <path d="M 520 900 L 540 1000 L 500 1100 L 560 1220" stroke="#5A4A3A" strokeWidth={5} fill="none" opacity={0.6 + 0.3 * Math.sin(t * 3)} />
    </g>
  </>
);

// Corte de la ciudad subterránea: niveles con salas, escaleras y pozo de aire
const Corte: React.FC<{ readonly t: number; readonly niveles?: number }> = ({ t, niveles = 1 }) => (
  <>
    <rect x={-60} y={560} width={1200} height={140} fill="#8AC0E0" />
    <rect x={-60} y={700} width={1200} height={820} fill={TOBA} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} opacity={interpolate(niveles, [i / 5, (i + 1) / 5], [0, 1], clamp)}>
        <rect x={140 + (i % 2) * 120} y={780 + i * 140} width={300} height={90} rx={30} fill={OSCURO} />
        <rect x={560 - (i % 2) * 80} y={780 + i * 140} width={320} height={90} rx={30} fill={OSCURO} />
        <path d={`M ${440 + (i % 2) * 120} ${860 + i * 140} L ${470 + (i % 2) * 120} ${920 + i * 140}`} stroke={OSCURO} strokeWidth={30} />
      </g>
    ))}
    <rect x={960} y={700} width={36} height={760 * niveles} fill={OSCURO} />
    <circle cx={978} cy={720 + ((t * 200) % (760 * Math.max(niveles, 0.1)))} r={6} fill="#CFE8FF" opacity={niveles} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Pared cae={0} t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué había detrás de esta pared?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.turquia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1963, Turquía: un hombre derriba una pared de su casa y encuentra un túnel + bucle abierto (cómo se defendían)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.derribo + 0.4, 18);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.turquia, T.ciudad], [1, 1.05])}>
        <g transform={`translate(${s.dx} ${s.dy})`}>
          <Pared cae={interpolate(t, [T.derribo + 0.3, T.tunel], [0, 1], clamp)} t={t} />
        </g>
        <Persona x={180} y={1380} s={0.8} color="#5A3A2A" />
        <Texto x={540} y={650} size={46} color="#3A2A1A" op={aparece(t, T.turquia)}>
          Turquía, 1963
        </Texto>
        <Texto x={540} y={1460} size={40} color={C.yellow} op={aparece(t, T.tunel)}>
          ¡un túnel!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.ciudad} texto="cómo se defendían ahí abajo: al final" />
      </Lienzo>
      <Particulas t={t} d={T.derribo + 0.4} x={540} y={1100} n={26} color="#D8C8A8" />
    </>
  );
};

// C. Una ciudad entera bajo tierra: unos 80 m, varios pisos, miles de personas; establos, cocinas, pozos e iglesia
export const Ciudad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ciudad, T.roca], [1, 1.05])}>
      <Corte t={t} niveles={interpolate(t, [T.ciudad, T.ochenta + 0.5], [0, 1], clamp)} />
      <Texto x={540} y={650} size={46} color="#0E2A4A" op={aparece(t, T.ciudad)}>
        Derinkuyu
      </Texto>
      <Cifra x={300} y={1000} texto="80 m" sub="de profundidad" op={aparece(t, T.ochenta) * (1 - aparece(t, T.establos))} w={440} />
      <Cifra x={760} y={1000} texto="miles" sub="de personas" op={aparece(t, T.miles) * (1 - aparece(t, T.establos))} w={420} />
      <g opacity={aparece(t, T.establos)}>
        {["establos", "cocinas", "pozos", "iglesia"].map((w, i) => (
          <Tarjeta key={w} x={110 + (i % 2) * 450} y={920 + Math.floor(i / 2) * 140} w={410} h={100} op={aparece(t, T.establos + i * 0.7)}>
            <Texto x={315 + (i % 2) * 450} y={986 + Math.floor(i / 2) * 140} size={40} color={C.yellow}>
              {w}
            </Texto>
          </Tarjeta>
        ))}
      </g>
    </Lienzo>
  );
};

// D. La roca es ceniza volcánica blanda; más de 50 chimeneas llevan aire fresco al fondo
export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.roca, T.yp], [1, 1.05])}>
      <Corte t={t} />
      <Tarjeta x={140} y={600} w={800} h={100} op={aparece(t, T.roca)}>
        <Texto x={540} y={666} size={40} color={C.yellow}>
          ceniza volcánica: blanda
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.chimeneas)}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const f = (t * 0.7 + i * 0.17) % 1;
          return <path key={i} d={`M 978 ${720 + f * 700} q 14 10 0 20`} stroke="#7FD0FF" strokeWidth={6} fill="none" />;
        })}
        <Texto x={760} y={1470} size={38} color="#3A2A1A">
          +50 chimeneas de aire
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. ¿Y cómo se defendían? Piedras redondas enormes que rodaban para tapar los pasillos, solo desde dentro
export const Defensa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rueda = interpolate(t, [T.rodaban, T.rodaban + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={TOBA} />
        <rect x={-60} y={900} width={1200} height={360} fill={OSCURO} />
        <rect x={720} y={840} width={80} height={480} fill="#B8A080" />
        <g transform={`translate(${interpolate(rueda, [0, 1], [860, 540])} 1080) rotate(${-rueda * 160})`} opacity={aparece(t, T.piedras)}>
          <circle cx={0} cy={0} r={190} fill="#A89070" stroke="#7A6A50" strokeWidth={8} />
          <circle cx={0} cy={0} r={34} fill="#5A4A3A" />
        </g>
        <Persona x={940} y={1240} s={0.6} color="#5A3A2A" />
        <Persona x={160} y={1240} s={0.6} color="#8A2A2A" />
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.yp)}>
          ¿cómo se defendían?
        </Texto>
        <Tarjeta x={190} y={1360} w={700} h={100} op={aparece(t, T.dentro)}>
          <Texto x={540} y={1426} size={40} color={C.yellow}>
            solo se movían desde dentro
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.rodaban + 1.2} x={360} y={1080} tam={100} color={C.white} />
    </>
  );
};

// F. Cierre: por eso nadie sabía qué había detrás de esta pared (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
