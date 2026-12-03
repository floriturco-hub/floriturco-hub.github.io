import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/guerraemus/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Gran Guerra del Emú» (Australia Occidental, nov.-dic. 1932): el mayor G. P. W. Meredith con
// dos ametralladoras Lewis y ~10.000 balas; ~20.000 emús. Después funcionaron las recompensas y las vallas de exclusión.
export const T = {
  treinta: 3.13, // treinta
  final: 7.86, // final
  veinte: 10.44, // veinte
  trigo: 12.87, // trigo
  granjeros: 14.76, // granjeros
  mayor: 17.64, // mayor
  cincuenta: 22.18, // cincuenta
  separaban: 24.00, // separaban
  balas: 28.22, // balas
  retiro: 29.67, // retiró
  yp: 30.40, // ¿Y
  pagar: 31.75, // Pagar
  vallas: 34.98, // vallas
  eso: 36.11, // eso
  fin: 38.18, // FIN
};

const CAMPO = "#E8C878";

// Emú estilizado; `corre` fase de carrera
const Emu: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corre?: number }> = ({ x, y, s = 1, corre = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -20 40 L ${-40 + 30 * Math.sin(corre)} 160 M 20 40 L ${30 - 30 * Math.sin(corre)} 160`} stroke="#5A4A3A" strokeWidth={12} />
    <ellipse cx={0} cy={0} rx={90} ry={60} fill="#6A5A4A" />
    <path d="M -60 -20 Q -90 -100 -70 -170" stroke="#7A6A5A" strokeWidth={24} fill="none" strokeLinecap="round" />
    <circle cx={-70} cy={-180} r={26} fill="#4A6A8A" />
    <path d="M -94 -180 L -124 -174 L -94 -168 Z" fill="#2A2A2A" />
    <circle cx={-76} cy={-186} r={5} fill="#F0C83A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#9ACCE8" />
    <rect x={-60} y={1200} width={1200} height={320} fill={CAMPO} />
    <Emu x={420} y={1120} s={1.2} corre={t * 8} />
    <Emu x={760} y={1160} s={1} corre={t * 8 + 1} />
    <Texto x={880} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un ejército perdió contra aves?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.treinta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1932: Australia contra los emús + bucle abierto (qué funcionó)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.treinta, T.veinte], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.treinta)}>
        <Texto x={540} y={694} size={48} color={C.yellow}>
          Australia, 1932
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.veinte} texto="qué funcionó de verdad: al final" />
    </Lienzo>
  );
};

// C. 20.000 emús arrasaban el trigo; los granjeros pidieron ayuda: un mayor con dos ametralladoras
export const Invasion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.veinte, T.cincuenta], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#9ACCE8" />
        <rect x={-60} y={1060} width={1200} height={460} fill={CAMPO} />
        {t < T.granjeros ? (
          <g>
            {Array.from({ length: 14 }, (_, i) => (
              <Emu key={i} x={60 + (i % 7) * 160} y={i < 7 ? 1120 : 1340} s={0.55} corre={t * 6 + i} />
            ))}
            {Array.from({ length: 20 }, (_, i) => (
              <path key={i} d={`M ${30 + i * 55} 1500 l 0 -60`} stroke="#C8A848" strokeWidth={8} opacity={1 - aparece(t, T.trigo)} />
            ))}
          </g>
        ) : (
          <g>
            <Persona x={300} y={1300} s={1.4} color="#7A6A4A" />
            <Persona x={700} y={1300} s={1.5} color="#5A6A3A" op={aparece(t, T.mayor - 0.4)} />
            <g opacity={aparece(t, T.mayor)}>
              <rect x={760} y={1200} width={200} height={30} fill="#2A2A2A" />
              <rect x={790} y={1230} width={20} height={80} fill="#2A2A2A" />
            </g>
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.veinte)}>
          {t < T.granjeros ? "20.000 emús en el trigo" : t < T.mayor ? "los granjeros pidieron ayuda" : "un mayor y dos ametralladoras"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.veinte} x={540} y={1200} tam={120} color={C.yellow} />
    </>
  );
};

// D. Corrían a 50 km/h y se separaban al oír disparos; tras miles de balas, el ejército se retiró
export const Derrota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.separaban, T.separaban + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cincuenta, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#9ACCE8" />
        <rect x={-60} y={1060} width={1200} height={460} fill={CAMPO} />
        {t < T.balas ? (
          <g>
            {[[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]].map(([dx, dy], i) => (
              <Emu key={i} x={540 + dx * (60 + 320 * sep)} y={1240 + dy * (40 + 120 * sep)} s={0.7} corre={t * 12 + i} />
            ))}
            <Tarjeta x={290} y={760} w={500} h={110} op={aparece(t, T.cincuenta)}>
              <Texto x={540} y={834} size={56} color={C.orange}>
                50 km/h
              </Texto>
            </Tarjeta>
          </g>
        ) : (
          <g>
            {Array.from({ length: 30 }, (_, i) => (
              <rect key={i} x={200 + (i % 10) * 70} y={1260 - Math.floor(i / 10) * 30} width={20} height={50} rx={6} fill="#C8A83A" opacity={aparece(t, T.balas + i * 0.02)} />
            ))}
            <path d="M 200 900 L 200 1120" stroke="#5A4A3A" strokeWidth={10} opacity={aparece(t, T.retiro)} />
            <rect x={200} y={900} width={140} height={90} fill="#F0F0F0" opacity={aparece(t, T.retiro)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.cincuenta)}>
          {t < T.separaban ? "corrían muy rápido" : t < T.balas ? "y se separaban al oír disparos" : t < T.retiro ? "miles de balas gastadas" : "el ejército se retiró"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.retiro} x={270} y={945} tam={110} color={C.white} />
    </>
  );
};

// E. ¿Y qué funcionó? Pagar a los granjeros por cada emú y, sobre todo, construir vallas
export const Vallas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#9ACCE8" />
        <rect x={-60} y={1060} width={1200} height={460} fill={CAMPO} />
        {t < T.vallas - 0.6 ? (
          <Tarjeta x={290} y={960} w={500} h={140} op={aparece(t, T.pagar)}>
            <Texto x={540} y={1050} size={64} color={C.yellow}>
              $ × emú
            </Texto>
          </Tarjeta>
        ) : (
          <g>
            {Array.from({ length: 9 }, (_, i) => (
              <rect key={i} x={60 + i * 120} y={1080} width={14} height={240} fill="#7A5A3A" />
            ))}
            {[1120, 1180, 1240, 1300].map((y) => (
              <line key={y} x1={60} y1={y} x2={1040} y2={y} stroke="#8A8A9A" strokeWidth={4} />
            ))}
            <Emu x={540} y={1000} s={0.6} corre={0} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          {t < T.pagar ? "¿y qué funcionó?" : t < T.vallas - 0.6 ? "pagar por cada emú" : "y sobre todo: vallas"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.vallas} x={540} y={1200} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso un ejército perdió contra aves (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
