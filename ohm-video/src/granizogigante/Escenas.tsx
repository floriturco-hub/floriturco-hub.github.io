import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/granizogigante/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Granizo: núcleo + capas de agua sobreenfriada en corrientes ascendentes; récord de Vivian (Dakota del Sur, 2010), 20 cm.
export const T = {
  tormentas: 2.62, // tormentas
  naranja: 5.38, // naranja
  final: 8.80, // final
  gotita: 11.46, // gotita
  frio: 16.07, // frío
  pegan: 17.45, // pegan
  capa: 19.96, // capa
  viento: 22.95, // viento
  cien: 24.00, // cien
  subir: 28.07, // subir
  cebolla: 30.66, // cebolla
  pesa: 32.29, // pesa
  yp: 34.84, // ¿Y
  anio: 36.04, // 2010
  veinte: 38.62, // veinte
  asi: 40.69, // Así
  fin: 42.55, // FIN
};

const NUBE = "#2A3448";
const HIELO = "#DDF2FF";

// Granizo con `n` capas concéntricas
const Piedra: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly n?: number; readonly corte?: boolean }> = ({ x, y, r, n = 5, corte = false }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={HIELO} />
    {corte &&
      Array.from({ length: n }, (_, i) => (
        <circle key={i} r={(r * (n - i)) / (n + 0.5)} fill={i % 2 ? HIELO : "#B8DDF5"} stroke="#9AC8E8" strokeWidth={2} />
      ))}
    <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.18} fill={C.white} opacity={0.8} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NUBE} />
    <Piedra x={540} y={1020 + 8 * Math.sin(t * 3)} r={200} n={6} />
    <Texto x={540} y={1060} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo crece un granizo gigante?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tormentas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={HIELO} />
    </>
  );
};

// B. Bolas de hielo más grandes que una naranja: rompen techos y parabrisas + bucle abierto (el récord)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = T.naranja + 0.9;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tormentas, T.gotita], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NUBE} />
        <g transform={`translate(${sacudida(t, golpe).dx} 0)`}>
          <path d="M 200 1380 L 300 1240 L 760 1240 L 880 1380 Z" fill="#8AB0D0" opacity={0.6} stroke="#C8D8E8" strokeWidth={8} />
          <g opacity={aparece(t, golpe)}>
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={540} y1={1300} x2={540 + 90 * Math.cos(i * 1.3)} y2={1300 + 50 * Math.sin(i * 1.3)} stroke={C.white} strokeWidth={3} />
            ))}
          </g>
        </g>
        <Piedra x={540} y={interpolate(t, [T.tormentas, golpe], [620, 1250], clamp)} r={70} />
        <g opacity={aparece(t, T.naranja)}>
          <circle cx={820} cy={800} r={56} fill="#FF9A2A" />
          <Texto x={820} y={900} size={30} color={C.white}>
            naranja
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.gotita} texto="el récord: al final" />
      </Lienzo>
      <Destello t={t} d={golpe} x={540} y={1300} tam={80} color={C.white} />
    </>
  );
};

// C. Empieza con una gotita o mota de polvo que sube a donde hace muchísimo frío; se le pegan gotas que se congelan capa por capa
export const Nucleo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = interpolate(t, [T.gotita, T.frio], [1400, 800], clamp);
  const capas = Math.round(interpolate(t, [T.pegan, T.viento], [1, 4], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.gotita, T.viento], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NUBE} />
      <rect x={-60} y={560} width={1200} height={360} fill="#5A7AB8" opacity={0.35 * aparece(t, T.frio)} />
      <Texto x={880} y={640} size={34} color={HIELO} op={aparece(t, T.frio)}>
        −30 °C
      </Texto>
      <Piedra x={540} y={y} r={14 + 26 * aparece(t, T.pegan) * capas / 2} n={capas} corte />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 + t;
        const rr = 160 - ((t * 80 + i * 30) % 120);
        return <circle key={i} cx={540 + rr * Math.cos(a)} cy={y + rr * Math.sin(a)} r={8} fill="#7AC0FF" opacity={aparece(t, T.pegan)} />;
      })}
      <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.capa)}>
        <Texto x={540} y={1366} size={42} color={HIELO}>
          capa por capa
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Viento hacia arriba de más de 100 km/h: la sostiene, la hace subir y bajar; capas como una cebolla
export const Ascensor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = 1040 + 260 * Math.sin((t - T.subir) * 2.2) * aparece(t, T.subir);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.viento, T.pesa], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NUBE} />
        <g opacity={aparece(t, T.viento)}>
          {[200, 880].map((x) => (
            <Flecha key={x} x1={x} y1={1450} x2={x} y2={700} color="#7AC0FF" grosor={10} />
          ))}
        </g>
        <g opacity={aparece(t, T.cien)}>
          <Cifra x={540} y={680} texto="+100 km/h" sub="hacia arriba" color={C.yellow} />
        </g>
        <Piedra x={540} y={y} r={70 + 30 * aparece(t, T.cebolla)} n={7} corte={aparece(t, T.cebolla) > 0.5} />
        <Texto x={540} y={1460} size={40} color={HIELO} op={aparece(t, T.cebolla)}>
          como una cebolla
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.subir} x={540} y={1040} n={16} color="#7AC0FF" semilla="subir" />
    </>
  );
};

// E. Solo cae cuando pesa demasiado para el viento
export const Cae: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pesa, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NUBE} />
      <Piedra x={540} y={interpolate(t, [T.pesa + 0.6, T.yp], [800, 1350], clamp)} r={100} n={7} corte />
      <Flecha x1={540} y1={640} x2={540} y2={700} color="#7AC0FF" grosor={6} />
      <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.pesa)}>
        el viento ya no puede sostenerla
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y el récord? 2010, Dakota del Sur: 20 cm de diámetro
export const Record: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A4A3A" />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el récord?
        </Texto>
        <g opacity={aparece(t, T.anio)}>
          <Cifra x={540} y={790} texto="2010" sub="Dakota del Sur" color={C.white} />
        </g>
        <g opacity={aparece(t, T.veinte)}>
          <Piedra x={540} y={1150} r={200} n={8} corte />
          <line x1={340} y1={1400} x2={740} y2={1400} stroke={C.yellow} strokeWidth={6} />
          <Texto x={540} y={1460} size={44} color={C.yellow}>
            20 cm
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.veinte} x={540} y={1150} tam={130} color={HIELO} />
      <Onda t={t} d={T.veinte} x={540} y={1150} r={280} color={C.yellow} />
    </>
  );
};

// G. Cierre: así crece un granizo gigante (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
