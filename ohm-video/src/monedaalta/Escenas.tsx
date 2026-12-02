import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/monedaalta/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Medidas del físico Louis Bloomfield.
export const T = {
  mata: 1.14, // mata
  dicen: 2.28, // Dicen
  rascacielos: 4.24, // rascacielos
  atravesar: 5.14, // atravesar
  final: 6.80, // final
  suelo: 8.70, // suelo
  plana: 10.36, // plana
  vueltas: 12.86, // vueltas
  frena: 13.98, // frena
  enseguida: 15.20, // Enseguida
  terminal: 17.82, // terminal
  acelera: 19.14, // acelera
  pisos: 20.64, // pisos
  doleria: 22.20, // dolería
  golpecito: 23.08, // golpecito
  atravesaria: 24.60, // atravesaría
  distinto: 25.46, // Distinto
  herramienta: 28.06, // herramienta
  velocidad: 29.16, // velocidad
  bloomfield: 31.88, // Bloomfield
  kilometros: 33.36, // kilómetros
  una2: 34.58, // Una
  fin: 36.50, // FIN
};

const ORO = "#E8B850";

const Moneda: React.FC<{ readonly x: number; readonly y: number; readonly giro: number; readonly r?: number }> = ({ x, y, giro, r = 40 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro * 0.6})`}>
    <ellipse cx={0} cy={0} rx={r} ry={Math.max(4, r * Math.abs(Math.cos(giro / 30)))} fill={ORO} stroke="#A87A20" strokeWidth={4} />
  </g>
);

const Edificio: React.FC = () => (
  <g>
    <rect x={120} y={560} width={260} height={960} fill="#2A2640" />
    {new Array(14).fill(0).map((_, i) => (
      <g key={i}>
        <rect x={150} y={600 + i * 64} width={60} height={30} fill="#F8C848" opacity={0.3} />
        <rect x={290} y={600 + i * 64} width={60} height={30} fill="#F8C848" opacity={0.3} />
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t % 2) / 2;
  return (
    <>
      <Edificio />
      <Moneda x={460 + 60 * u} y={600 + 780 * u} giro={t * 900} />
      <Persona x={720} y={1460} s={1} color={C.purpleLight} />
      <Texto x={820} y={780} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿una moneda desde lo alto mata?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ORO} />
    </>
  );
};

// B. Dicen que desde un rascacielos puede atravesar a una persona + bucle abierto (a qué velocidad llega)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dicen, T.plana], [1, 1.05])}>
        <Edificio />
        <Moneda x={500} y={700 + 120 * Math.sin(t * 2)} giro={t * 900} r={50} />
        <Persona x={740} y={1460} s={1} color={C.purpleLight} />
        <Texto x={740} y={1180} size={80} color={C.red} op={aparece(t, T.atravesar)}>
          !
        </Texto>
        <Texto x={760} y={1060} size={36} color={C.white} op={aparece(t, T.atravesar)}>
          «¿te atraviesa?»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.plana} texto="a qué velocidad llega al suelo: al final" />
      </Lienzo>
    </>
  );
};

// C. Plana y ligera: da vueltas, el aire la frena; enseguida llega a su velocidad terminal y no acelera más
export const Caida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.enseguida - 0.4, T.doleria], [0, 1], clamp);
  const curva = new Array(30).fill(0).map((_, i) => {
    const x = i / 29;
    const v = 1 - Math.exp(-x * 6);
    return `${560 + x * 400},${1380 - v * 300}`;
  }).slice(0, Math.max(2, Math.floor(30 * p)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.plana, T.doleria], [1, 1.04])}>
        <Moneda x={290} y={900} giro={t * 900} r={90} />
        <g opacity={aparece(t, T.frena)}>
          {[-1, 0, 1].map((k) => (
            <Flecha key={k} x1={290 + k * 80} y1={1120} x2={290 + k * 80} y2={1010} color="#BFE8FF" grosor={6} />
          ))}
          <Texto x={290} y={1200} size={32} color="#BFE8FF">
            el aire la frena
          </Texto>
        </g>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.vueltas)}>
          plana y ligera: da vueltas
        </Texto>
        <g opacity={aparece(t, T.enseguida - 0.4)}>
          <line x1={560} y1={1380} x2={960} y2={1380} stroke={C.grey} strokeWidth={4} />
          <line x1={560} y1={1380} x2={560} y2={1040} stroke={C.grey} strokeWidth={4} />
          <polyline points={curva.join(" ")} fill="none" stroke={ORO} strokeWidth={8} strokeLinecap="round" filter="url(#brillo)" />
          <Texto x={760} y={1020} size={30} color={ORO} op={aparece(t, T.terminal)}>
            velocidad terminal
          </Texto>
          <Texto x={760} y={1440} size={28} color={C.grey}>
            tiempo de caída →
          </Texto>
        </g>
        <Texto x={540} y={760} size={36} color={C.cyan} op={aparece(t, T.pisos)}>
          igual desde 10 pisos que desde 100
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Te dolería como un golpecito, pero no te atravesaría; distinto sería algo pesado y con punta
export const Dolor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.doleria, T.velocidad], [1, 1.05])}>
        <Persona x={330} y={1360} s={1.2} color={C.purpleLight} />
        <Moneda x={330} y={1120} giro={0} r={34} />
        <Texto x={330} y={1060} size={40} color={C.yellow} op={aparece(t, T.golpecito)}>
          ¡auch!
        </Texto>
        <Cruz x={330} y={760} s={60} op={aparece(t, T.atravesaria)} />
        <Texto x={330} y={860} size={30} color={C.white} op={aparece(t, T.atravesaria)}>
          no atraviesa
        </Texto>
        <g opacity={aparece(t, T.distinto)}>
          <path d="M 760 820 L 800 820 L 800 1160 L 780 1220 L 760 1160 Z" fill="#8A90A4" />
          <rect x={720} y={760} width={120} height={80} rx={12} fill="#5A6070" />
          <Texto x={780} y={1320} size={34} color={C.red}>
            pesado y con punta: peligro
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Según Louis Bloomfield, llega a unos 40 km/h
export const Velocidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = interpolate(t, [T.kilometros - 0.6, T.kilometros + 0.4], [0, 40], clamp);
  const a = Math.PI + (v / 120) * Math.PI;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.velocidad, T.una2], [1, 1.06])}>
        <g transform="translate(540 1060)">
          <path d="M -240 0 A 240 240 0 0 1 240 0" fill="none" stroke="#2A2440" strokeWidth={40} />
          <path d="M -240 0 A 240 240 0 0 1 240 0" fill="none" stroke={ORO} strokeWidth={40} pathLength={1} strokeDasharray={`${v / 120} 1`} />
          <line x1={0} y1={0} x2={200 * Math.cos(a)} y2={200 * Math.sin(a)} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
          <circle r={20} fill="#E9EEF5" />
        </g>
        <Cifra x={540} y={1300} texto="~40 km/h" op={aparece(t, T.kilometros - 0.3)} color={ORO} w={460} />
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.bloomfield)}>
          medidas del físico Louis Bloomfield
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.kilometros} x={760} y={1200} tam={90} color={ORO} />
      <Onda t={t} d={T.kilometros} x={540} y={1060} r={300} color={ORO} />
      <Particulas t={t} d={T.kilometros} x={540} y={1060} n={20} semilla="ve" velocidad={300} gravedad={300} vida={0.8} duracion={0.2} colores={[ORO]} />
    </>
  );
};

// F. Cierre: una moneda desde lo alto no mata (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.una2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
