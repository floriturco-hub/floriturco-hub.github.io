import { interpolate, random } from "remotion";
import { Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/papaverde/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Solanina (glicoalcaloide) en papas verdes o con brotes.
export const T = {
  verde: 1.06, // verde
  ventana: 3.18, // ventana
  verdosa: 4.58, // verdosa
  final: 5.58, // final
  clorofila: 8.28, // clorofila
  tallo: 10.08, // tallo
  tierra: 10.90, // tierra
  luz: 11.90, // luz
  hoja: 13.68, // hoja
  dano: 15.42, // daño
  alarma: 16.44, // alarma
  tiempo: 17.48, // tiempo
  solanina: 19.70, // solanina
  amarga: 21.08, // amarga
  insectos: 22.22, // insectos
  cantidad: 23.86, // cantidad
  barriga: 25.26, // barriga
  cocinarla: 27.64, // cocinarla
  pelar2: 30.02, // pelar
  quita: 30.62, // Quita
  brotes: 32.18, // brotes
  margen: 32.88, // margen
  muy: 33.94, // muy
  tirala: 35.74, // tírala
  eso: 36.64, // eso
  fin: 37.98, // FIN
};

const PAPA = "#C8A060";
const VERDE = "#6AA84A";

const Papa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly verde?: number; readonly brotes?: number; readonly pelada?: number }> = ({ x, y, s = 1, verde = 0, brotes = 0, pelada = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 -20 Q -170 -120 -40 -110 Q 80 -140 160 -70 Q 220 0 160 80 Q 60 140 -60 110 Q -190 90 -180 -20 Z" fill={PAPA} />
    <path d="M -180 -20 Q -170 -120 -40 -110 Q 80 -140 160 -70 Q 100 -40 40 -20 Q -60 0 -180 -20 Z" fill={VERDE} opacity={verde * (1 - pelada)} />
    <path d="M -60 -20 Q 40 -30 120 -60 Q 100 -10 40 10 Q -20 20 -60 -20 Z" fill="#F4E4B0" opacity={pelada} />
    {[[-90, 30], [40, 60], [100, -20], [-30, -60]].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={8} ry={5} fill="#8A6A3A" />
    ))}
    {brotes > 0
      ? [[100, -90], [-120, -70]].map(([cx, cy], i) => <path key={`b${i}`} d={`M ${cx} ${cy} q ${10 + i * 6} -${50 * brotes} ${-6 + i * 12} -${80 * brotes}`} stroke="#B8C860" strokeWidth={14} fill="none" strokeLinecap="round" />)
      : null}
  </g>
);

const Ventana: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    <rect x={620} y={600} width={340} height={340} rx={12} fill="#6AB8FF" opacity={0.35} stroke="#E9EEF5" strokeWidth={14} />
    <line x1={790} y1={600} x2={790} y2={940} stroke="#E9EEF5" strokeWidth={10} />
    <line x1={620} y1={770} x2={960} y2={770} stroke="#E9EEF5" strokeWidth={10} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${640 + i * 90} 940 L ${420 + i * 90} 1180`} stroke={C.yellow} strokeWidth={30} opacity={0.15 + 0.08 * Math.sin(t * 2 + i)} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Papa x={520} y={1080 + 6 * Math.sin(t * 2)} s={1.5} verde={0.85} />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta papa está verde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ventana], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. Unos días cerca de la ventana y se puso verdosa + bucle abierto (cuánto pelar)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = interpolate(t, [T.ventana, T.verdosa + 0.6], [0, 0.85], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ventana, T.clorofila], [1, 1.05])}>
        <Ventana t={t} op={aparece(t, T.ventana - 0.2)} />
        <Papa x={400} y={1220} s={1.1} verde={v} />
        <BucleAbierto t={t} d={T.final} hasta={T.clorofila} texto="cuánto hay que pelar: al final" />
      </Lienzo>
    </>
  );
};

// C. El verde es clorofila: la papa es un tallo bajo tierra y con luz actúa como una hoja
export const Clorofila: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.clorofila, T.dano], [1, 1.05])}>
        <rect x={-60} y={1060} width={1200} height={460} fill="#5A3A28" opacity={aparece(t, T.tierra - 0.3)} />
        <g opacity={aparece(t, T.tallo - 0.2)}>
          <path d="M 540 1060 L 540 760" stroke="#4CAF50" strokeWidth={14} />
          <path d="M 540 860 Q 460 800 420 840 Q 470 880 540 860 Z M 540 800 Q 620 740 660 780 Q 610 820 540 800 Z" fill="#4CAF50" />
          <path d="M 540 1060 Q 520 1140 400 1200 M 540 1060 Q 580 1160 680 1220" stroke="#C8A060" strokeWidth={8} fill="none" />
        </g>
        <Papa x={400} y={1240} s={0.5} verde={aparece(t, T.luz)} />
        <Papa x={690} y={1260} s={0.45} />
        <Texto x={540} y={680} size={48} color={VERDE} op={aparece(t, T.clorofila)}>
          clorofila
        </Texto>
        <Texto x={820} y={880} size={32} color={C.white} op={aparece(t, T.hoja)}>
          ¡como una hoja!
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La clorofila no hace daño, pero es una alarma
export const Alarma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const parp = Math.sin(t * 10) > 0 ? 1 : 0.4;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dano, T.solanina], [1, 1.05])}>
        <Papa x={540} y={1120} s={1.2} verde={0.85} />
        <Visto x={300} y={820} s={40} op={aparece(t, T.dano)} />
        <Texto x={560} y={830} size={34} color="#3DDC84" op={aparece(t, T.dano)}>
          la clorofila no daña
        </Texto>
        <g opacity={aparece(t, T.alarma) * parp}>
          <path d="M 540 620 L 620 760 L 460 760 Z" fill={C.red} />
          <Texto x={540} y={740} size={60} color="#FFFFFF">
            !
          </Texto>
        </g>
        <Texto x={540} y={1400} size={44} color={C.red} op={aparece(t, T.alarma)}>
          pero es una alarma
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Con la luz fabrica más solanina, amarga, que la protege de insectos y animales
export const Solanina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.solanina, T.cantidad], [1, 1.05])}>
        <Papa x={540} y={1080} s={1.2} verde={0.85} />
        {new Array(12).fill(0).map((_, i) => (
          <circle key={i} cx={380 + random(`sx${i}`) * 320} cy={1000 + random(`sy${i}`) * 150 + 6 * Math.sin(t * 3 + i)} r={10} fill={C.red} opacity={0.8 * aparece(t, T.solanina)} />
        ))}
        <Tarjeta x={240} y={620} w={600} h={110} op={aparece(t, T.solanina - 0.2)}>
          <Texto x={540} y={690} size={48} color={C.red}>
            solanina
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.insectos)}>
          {[0, 1].map((i) => {
            const u = interpolate(t, [T.insectos, T.insectos + 1], [0, 1], clamp);
            const x = i ? 900 + 100 * u : 180 - 100 * u;
            return (
              <g key={i} transform={`translate(${x} ${1200})`}>
                <ellipse rx={30} ry={20} fill="#3A2A20" />
                <circle cx={i ? 30 : -30} cy={-6} r={12} fill="#3A2A20" />
              </g>
            );
          })}
          <Texto x={540} y={1400} size={34} color={C.white}>
            ahuyenta insectos y animales
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. En cantidad: dolor de barriga, vómitos y dolor de cabeza; cocinarla no la destruye
export const Sintomas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cantidad, T.pelar2], [1, 1.05])}>
        <g opacity={aparece(t, T.barriga - 0.2)}>
          <circle cx={300} cy={900} r={90} fill="#E8B48E" />
          <path d="M 260 940 Q 300 910 340 940" stroke="#2A2020" strokeWidth={8} fill="none" />
          <circle cx={270} cy={880} r={8} fill="#2A2020" />
          <circle cx={330} cy={880} r={8} fill="#2A2020" />
          <Texto x={300} y={1040} size={30} color={C.white}>
            barriga y cabeza
          </Texto>
        </g>
        <g opacity={aparece(t, T.cocinarla - 0.2)}>
          <path d="M 640 900 L 920 900 L 890 1060 L 670 1060 Z" fill="#8A90A4" />
          <rect x={620} y={880} width={320} height={30} rx={10} fill="#5A6070" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${700 + i * 80} 1100 q -20 -40 0 -80 q 20 40 0 80 z`} fill={C.orange} transform="translate(0 60)" />
          ))}
          <Papa x={780} y={880} s={0.35} verde={0.85} />
          <Cruz x={880} y={820} s={40} op={aparece(t, T.cocinarla + 0.3)} />
          <Texto x={780} y={1290} size={30} color={C.red}>
            cocinarla no la destruye
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.red} op={aparece(t, T.cantidad)}>
          en cantidad, te enferma
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Quita toda la parte verde y los brotes, con margen; si está muy verde o amarga, tírala
export const Pelar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pel = interpolate(t, [T.quita, T.brotes + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pelar2, T.eso], [1, 1.06])}>
        <Papa x={400} y={1000} s={1} verde={0.85} pelada={pel} brotes={1 - aparece(t, T.brotes + 0.4)} />
        <g transform={`translate(${560 - 200 * pel} ${880 + 40 * Math.sin(t * 6)}) rotate(-30)`} opacity={aparece(t, T.quita) * (1 - aparece(t, T.muy))}>
          <rect x={0} y={-12} width={160} height={24} rx={6} fill="#C8CED8" />
          <rect x={160} y={-16} width={90} height={32} rx={10} fill="#5A3A28" />
        </g>
        <Texto x={400} y={1220} size={34} color={C.yellow} op={aparece(t, T.margen)}>
          con margen
        </Texto>
        <g opacity={aparece(t, T.muy)}>
          <path d="M 720 1180 L 760 1420 L 940 1420 L 980 1180 Z" fill="#5A6070" />
          <rect x={700} y={1150} width={300} height={40} rx={10} fill="#8A90A4" />
          <Papa x={850} y={1110} s={0.4} verde={1} />
          <Texto x={850} y={1060} size={30} color={C.red}>
            muy verde: ¡tírala!
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.pelar2)}>
          ¿cuánto pelar?
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.tirala} x={850} y={1150} n={20} semilla="pv" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={[VERDE, PAPA]} />
      <Onda t={t} d={T.tirala} x={850} y={1300} r={200} color={C.red} />
    </>
  );
};

// H. Cierre: por eso esta papa está verde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
