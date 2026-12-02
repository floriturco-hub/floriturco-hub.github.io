import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/globofuego/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Experimento con supervisión de un adulto.
export const T = {
  revienta: 1.04, // revienta
  llama: 2.62, // llama
  estalla: 4.04, // estalla
  agua: 6.16, // agua
  aguanta: 6.96, // aguanta
  final: 7.82, // final
  papel: 9.96, // papel
  aire: 11.36, // aire
  absorbe: 13.40, // absorbe
  debilita: 15.82, // debilita
  rompe: 16.72, // rompe
  agua2: 17.62, // agua
  atraviesa: 18.86, // atraviesa
  muchisimo: 21.50, // muchísimo
  fria: 24.46, // fría
  ennegrece: 26.30, // ennegrece
  papel2: 28.36, // papel
  igual: 29.28, // igual
  grados: 32.24, // grados
  quema: 33.08, // quema
  eso: 33.78, // eso
  fin: 35.42, // FIN
};

const GLOBO = "#E8414F";

const Vela: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number }> = ({ x, y, t, s = 1 }) => {
  const f = 1 + 0.15 * Math.sin(t * 13) + 0.08 * Math.sin(t * 21);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={0} width={68} height={200} rx={10} fill="#F2E8D0" />
      <line x1={0} y1={0} x2={0} y2={-16} stroke="#2A2020" strokeWidth={4} />
      <g transform={`translate(0 -16) scale(1 ${f})`} filter="url(#brillo)">
        <path d="M 0 0 C -30 -20 -24 -70 0 -110 C 24 -70 30 -20 0 0 Z" fill="#FF9A2A" />
        <path d="M 0 -4 C -14 -16 -12 -46 0 -70 C 12 -46 14 -16 0 -4 Z" fill="#FFE68A" />
      </g>
    </g>
  );
};

// Globo: agua = 0..1 (nivel); hollin = mancha negra; caliente = goma enrojecida
const Globo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly agua?: number; readonly hollin?: number; readonly caliente?: number; readonly t?: number }> = ({ x, y, s = 1, agua = 0, hollin = 0, caliente = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id={`gl${Math.round(x)}${Math.round(y)}`}>
        <ellipse cx={0} cy={0} rx={150} ry={180} />
      </clipPath>
    </defs>
    <ellipse cx={0} cy={0} rx={150} ry={180} fill={GLOBO} opacity={agua > 0 ? 0.55 : 1} />
    {agua > 0 ? (
      <g clipPath={`url(#gl${Math.round(x)}${Math.round(y)})`}>
        <path d={`M -160 ${180 - 300 * agua + 6 * Math.sin(t * 3)} Q 0 ${170 - 300 * agua - 6 * Math.sin(t * 3)} 160 ${180 - 300 * agua + 6 * Math.sin(t * 3)} L 160 200 L -160 200 Z`} fill="#3A8FD8" opacity={0.8} />
      </g>
    ) : null}
    <ellipse cx={0} cy={0} rx={150} ry={180} fill="#FF6A2A" opacity={caliente * 0.5} />
    <ellipse cx={0} cy={170} rx={60 * hollin} ry={20 * hollin} fill="#1A1A1A" opacity={0.8} />
    <ellipse cx={-60} cy={-90} rx={30} ry={50} fill="#FFFFFF" opacity={0.35} transform="rotate(-20 -60 -90)" />
    <path d="M -12 -180 L 12 -180 L 0 -200 Z" fill={GLOBO} />
    <line x1={0} y1={-200} x2={0} y2={-330} stroke="#C8CED8" strokeWidth={3} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Globo x={540} y={900} s={1.1} agua={0.6} t={t} hollin={0.6} />
    <Vela x={540} y={1180} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este globo no revienta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.llama], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FF9A2A" />
    </>
  );
};

// B. Una llama a un globo inflado: estalla al instante
export const Estalla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roto = t > T.estalla;
  const s = sacudida(t, T.estalla, 16, 0.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llama, T.agua], [1, 1.05])} dx={s.dx} dy={s.dy}>
        {!roto ? <Globo x={540} y={900} s={1.1} /> : null}
        <Vela x={540} y={1180} t={t} />
        <Texto x={540} y={600} size={60} color={C.red} op={aparece(t, T.estalla)}>
          ¡PUM!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.estalla} x={540} y={900} n={50} semilla="pum" velocidad={600} gravedad={500} vida={0.9} duracion={0.1} tam={8} colores={[GLOBO, "#FF8A9A"]} />
      <Flash t={t} d={T.estalla} color={C.white} />
    </>
  );
};

// C. Con agua dentro, aguanta + bucle abierto (hervir agua en un vaso de papel)
export const ConAgua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.aire], [1, 1.05])}>
        <Globo x={540} y={900} s={1.1} agua={aparece(t, T.agua)} t={t} />
        <Vela x={540} y={1180} t={t} />
        <Texto x={540} y={1460} size={44} color={C.cyan} op={aparece(t, T.aguanta)}>
          con agua: ¡aguanta!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.aire} texto="hervir agua en un vaso de papel: al final" />
      </Lienzo>
    </>
  );
};

// D. Con aire revienta: el aire casi no absorbe calor, la goma se calienta, se debilita y se rompe
export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cal = interpolate(t, [T.absorbe, T.debilita + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aire, T.agua2], [1, 1.05])}>
        <Globo x={540} y={900} s={1.1} caliente={cal} />
        <Vela x={540} y={1180} t={t} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${500 + i * 40} 1100 q -10 -30 0 -60`} stroke="#FF9A2A" strokeWidth={5} fill="none" opacity={aparece(t, T.absorbe) * (0.4 + 0.4 * Math.sin(t * 6 + i))} />
        ))}
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.absorbe)}>
          el aire casi no absorbe el calor
        </Texto>
        <Texto x={540} y={1460} size={40} color={C.red} op={aparece(t, T.debilita)}>
          la goma se debilita... y se rompe
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.rompe} x={540} y={900} r={260} color={C.red} />
    </>
  );
};

// E. Con agua, el calor atraviesa la goma y pasa al agua, que absorbe muchísimo: la goma queda fría (solo hollín)
export const AguaCalor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua2, T.papel2], [1, 1.05])}>
        <Globo x={540} y={900} s={1.1} agua={0.7} t={t} hollin={aparece(t, T.ennegrece)} />
        <Vela x={540} y={1180} t={t} />
        <g opacity={aparece(t, T.atraviesa)}>
          {[-60, 0, 60].map((dx) => (
            <Flecha key={dx} x1={540 + dx} y1={1120} x2={540 + dx * 1.4} y2={960} color="#FF9A2A" grosor={6} />
          ))}
        </g>
        <Texto x={540} y={600} size={40} color={C.cyan} op={aparece(t, T.muchisimo)}>
          el agua absorbe muchísimo calor
        </Texto>
        <Texto x={540} y={1460} size={38} color="#BFE8FF" op={aparece(t, T.fria)}>
          la goma se queda fría
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El vaso de papel con agua: el papel no pasa de 100 °C y no se quema
export const Papel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.papel2, T.eso], [1, 1.05])}>
        <g transform="translate(540 960)">
          <path d="M -130 -160 L 130 -160 L 100 140 L -100 140 Z" fill="#F2F4F8" />
          <path d="M -124 -100 L 124 -100 L 100 136 L -100 136 Z" fill="#3A8FD8" opacity={0.7} />
          <Particulas t={t % 1} d={0} x={0} y={60} n={14} semilla={`bur${Math.floor(t)}`} angulo={-90} apertura={80} velocidad={220} gravedad={-60} vida={0.8} duracion={0.9} tam={7} colores={["#FFFFFF"]} brillo={false} />
        </g>
        <Vela x={540} y={1200} t={t} s={0.9} />
        <Cifra x={540} y={700} texto="≤ 100 °C" sub="mientras tenga agua" op={aparece(t, T.grados - 0.4)} color={C.cyan} w={480} />
        <Texto x={540} y={1460} size={40} color="#3DDC84" op={aparece(t, T.quema)}>
          el papel no se quema
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.quema} x={700} y={820} tam={80} color="#3DDC84" />
    </>
  );
};

// G. Cierre: por eso este globo no revienta (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
