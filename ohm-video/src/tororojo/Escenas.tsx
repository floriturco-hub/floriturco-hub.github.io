import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tororojo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin violencia: solo el toro y la tela.
export const T = {
  rojo: 1.20, // rojo
  corridas: 2.34, // corridas
  tela: 4.00, // tela
  final: 5.08, // final
  verdad: 6.86, // verdad
  distinguen: 8.64, // distinguen
  conos: 11.56, // conos
  amarillo: 13.24, // amarillo
  muleta: 15.50, // muleta
  oscura: 16.68, // oscura
  provoca: 17.78, // provoca
  movimiento: 18.60, // movimiento
  experimentos: 19.74, // experimentos
  embistieron: 21.02, // embistieron
  blancas: 23.66, // blancas
  movieran: 25.00, // movieran
  quietas: 27.12, // quietas
  tradicion: 30.76, // tradición
  manchas: 32.50, // manchas
  al2: 33.20, // Al
  movimiento2: 35.36, // movimiento
  fin: 35.72, // FIN
};

const ROJO = "#D8243A";

const Toro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly paso?: number; readonly color?: string }> = ({ x, y, s = 1, paso = 0, color = "#1E1A22" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={200} ry={16} fill="#000" opacity={0.25} />
    {[-130, -70, 70, 130].map((dx, i) => (
      <rect key={dx} x={dx - 16} y={40 + (i % 2 ? paso : -paso) * 8} width={32} height={110} rx={10} fill={color} />
    ))}
    <ellipse cx={0} cy={0} rx={190} ry={90} fill={color} />
    <ellipse cx={-60} cy={-50} rx={80} ry={50} fill={color} />
    <path d="M -190 -10 Q -240 20 -230 80" stroke={color} strokeWidth={10} fill="none" />
    <g transform="translate(200 -20)">
      <ellipse cx={0} cy={0} rx={70} ry={56} fill={color} />
      <path d="M -20 -40 Q -60 -110 -10 -120" stroke="#F2E8D0" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 20 -40 Q 60 -110 30 -130" stroke="#F2E8D0" strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={30} cy={-10} r={8} fill="#F2F2F2" />
      <ellipse cx={56} cy={24} rx={18} ry={14} fill="#3A2A2A" />
    </g>
  </g>
);

// Tela en un palo; ondea según t
const Tela: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly t: number; readonly mueve?: number; readonly s?: number }> = ({ x, y, color, t, mueve = 1, s = 1 }) => {
  const w = mueve * 30 * Math.sin(t * 6);
  return (
    <g transform={`translate(${x + mueve * 40 * Math.sin(t * 2)} ${y}) scale(${s})`}>
      <line x1={-130} y1={-100} x2={130} y2={-100} stroke="#8A6A4A" strokeWidth={8} />
      <path d={`M -120 -100 Q ${-130 + w} 20 -110 140 Q 0 ${150 + w} 110 140 Q ${130 - w} 20 120 -100 Z`} fill={color} />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1300} width={1200} height={220} fill="#C8A060" />
    <Toro x={330} y={1150} s={1} paso={Math.sin(t * 6)} />
    <Tela x={820} y={1080} color={ROJO} t={t} />
    <Texto x={560} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿al toro le enfurece el rojo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.corridas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. El torero agita una tela roja + bucle abierto (qué ve el toro de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corridas, T.distinguen], [1, 1.05])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#C8A060" />
        <Tela x={540} y={1050} color={ROJO} t={t} s={1.5} />
        <BucleAbierto t={t} d={T.final} hasta={T.distinguen} texto="qué ve el toro de verdad: al final" />
      </Lienzo>
    </>
  );
};

// C. Casi no distinguen el rojo: dos tipos de conos, tonos de amarillo y azul; la muleta se ve oscura
export const Vision: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const toro = aparece(t, T.amarillo - 0.3);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.distinguen, T.provoca], [1, 1.05])}>
        <g transform="translate(0 0)">
          <circle cx={290} cy={1000} r={220} fill="#3A2A20" />
          <Tela x={290} y={1010} color={ROJO} t={t} mueve={0.3} s={0.9} />
          <Texto x={290} y={1300} size={38} color={C.white}>
            tú
          </Texto>
        </g>
        <g opacity={toro}>
          <circle cx={790} cy={1000} r={220} fill="#4A4A3A" />
          <Tela x={790} y={1010} color="#3A3A30" t={t} mueve={0.3} s={0.9} />
          <Texto x={790} y={1300} size={38} color={C.white}>
            el toro
          </Texto>
        </g>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.conos)}>
          solo 2 tipos de conos
        </Texto>
        <g opacity={aparece(t, T.amarillo)}>
          <rect x={360} y={680} width={170} height={50} rx={10} fill="#E8D86A" />
          <rect x={550} y={680} width={170} height={50} rx={10} fill="#5A8AD8" />
        </g>
        <Texto x={790} y={1400} size={36} color={C.grey} op={aparece(t, T.oscura)}>
          la muleta: oscura
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Lo que lo provoca es el movimiento
export const Movimiento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const carga = interpolate(t, [T.movimiento - 0.2, T.movimiento + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.provoca, T.experimentos], [1, 1.06])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#C8A060" />
        <Toro x={240 + 300 * carga} y={1150} s={0.9} paso={Math.sin(t * 12) * carga} />
        <Tela x={820} y={1080} color={ROJO} t={t * 2} mueve={1.4} />
        <Particulas t={t} d={T.movimiento} x={200 + 300 * carga} y={1290} n={30} semilla="pol" angulo={-120} apertura={60} velocidad={240} gravedad={300} vida={0.9} duracion={0.9} tam={7} colores={["#C8A060", "#A8804A"]} brillo={false} />
        <Texto x={540} y={640} size={52} color={C.yellow} op={aparece(t, T.movimiento)}>
          ¡el movimiento!
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Embistieron por igual telas rojas, azules y blancas que se movían; ignoraron las quietas
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const telas = [ROJO, "#3A6AD8", "#F2F2F2"];
  const quieta = aparece(t, T.quietas);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.experimentos, T.tradicion], [1, 1.04])}>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.experimentos)}>
          en experimentos
        </Texto>
        <g opacity={1 - quieta}>
          {telas.map((c, i) => (
            <g key={c} opacity={aparece(t, T.embistieron - 0.3 + i * 0.25)}>
              <Tela x={220 + i * 320} y={920} color={c} t={t + i} mueve={1} s={0.7} />
              <Visto x={220 + i * 320} y={1180} s={44} op={aparece(t, T.blancas + i * 0.15)} />
            </g>
          ))}
          <Texto x={540} y={1300} size={38} color={C.cyan} op={aparece(t, T.movieran)}>
            si se mueven: embiste
          </Texto>
        </g>
        <g opacity={quieta}>
          <Tela x={540} y={980} color={ROJO} t={0} mueve={0} s={1} />
          <Cruz x={540} y={1250} s={50} />
          <Texto x={540} y={1350} size={38} color={C.grey}>
            roja pero quieta: la ignora
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. ¿Por qué roja? Por tradición, y porque disimula las manchas
export const Tradicion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tradicion, T.al2], [1, 1.05])}>
        <Tela x={540} y={1060} color={ROJO} t={t} s={1.3} />
        <Tarjeta x={290} y={600} w={500} h={120} op={aparece(t, T.tradicion - 0.2)}>
          <Texto x={540} y={680} size={56} color={C.yellow}>
            tradición
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1400} size={40} color={C.white} op={aparece(t, T.manchas)}>
          y disimula las manchas
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tradicion} x={760} y={610} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: al toro no le enfurece el rojo, sino el movimiento (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.al2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Flecha x1={640} y1={1000} x2={560} y2={1060} color={C.yellow} op={aparece(t, T.movimiento2)} />
      </Lienzo>
      <Onda t={t} d={T.movimiento2} x={820} y={1080} r={200} color={C.yellow} />
    </>
  );
};
