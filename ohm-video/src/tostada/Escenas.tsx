import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tostada/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Robert Matthews, Ig Nobel de Física 1996.
export const T = {
  abajo: 0.78, // abajo
  tostada: 2.12, // tostada
  mantequilla: 4.66, // mantequilla
  final: 5.72, // final
  altura: 6.34, // altura
  suerte: 8.44, // suerte
  resbala: 9.94, // resbala
  girar: 12.20, // girar
  normal: 13.42, // normal
  media: 17.08, // media
  suelo: 18.74, // suelo
  empezo: 19.52, // empezó
  abajo2: 22.40, // abajo
  fisico: 24.88, // físico
  matthews: 25.58, // Matthews
  premio: 27.40, // premio
  mesa2: 28.98, // mesa
  metros: 30.76, // metros
  completa: 32.00, // completa
  eso: 32.98, // eso
  fin: 34.00, // FIN
};

const PAN = "#D8A060";
const MANT = "#F6D24A";

// Tostada vista de canto (rot en grados; la mantequilla está en la cara superior a 0°)
const Tostada: React.FC<{ readonly x: number; readonly y: number; readonly rot: number; readonly s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-14} width={180} height={28} rx={10} fill={PAN} stroke="#8A5A30" strokeWidth={4} />
    <rect x={-84} y={-24} width={168} height={12} rx={6} fill={MANT} />
  </g>
);

// Mesa de perfil; alto en píxeles
const Mesa: React.FC<{ readonly x: number; readonly piso: number; readonly alto: number }> = ({ x, piso, alto }) => (
  <g>
    <rect x={x - 260} y={piso - alto} width={300} height={24} rx={6} fill="#8A5A3A" />
    <rect x={x - 240} y={piso - alto + 24} width={20} height={alto - 24} fill="#6A4028" />
    <rect x={x + 10} y={piso - alto + 24} width={20} height={alto - 24} fill="#6A4028" />
  </g>
);

// Caída desde el borde de la mesa: p = 0..1; vueltas = fracción de vuelta al llegar al suelo
const caida = (p: number, x0: number, y0: number, piso: number, vueltas: number) => ({
  x: x0 + 140 * p,
  y: y0 + (piso - 30 - y0) * p * p,
  rot: 180 * 2 * vueltas * p,
});

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = Math.min(1, (t % 2.2) / 1.2);
  const c = caida(u, 470, 1000, 1400, 0.5);
  return (
    <>
      <rect x={-60} y={1400} width={1200} height={120} fill="#3A3448" />
      <Mesa x={460} piso={1400} alto={400} />
      <Tostada x={c.x} y={c.y} rot={c.rot} s={1.2} />
      <Texto x={820} y={760} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿por qué cae boca abajo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tostada], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MANT} />
    </>
  );
};

// B. Casi siempre cae del lado de la mantequilla + bucle abierto (la altura de mesa que lo cambiaría)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tostada, T.suerte], [1, 1.06])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#3A3448" />
        <Tostada x={540} y={1286} rot={180} s={2} />
        <g opacity={aparece(t, T.mantequilla)}>
          <ellipse cx={540} cy={1306} rx={200} ry={14} fill={MANT} opacity={0.7} />
          <Texto x={540} y={1150} size={44} color={MANT}>
            lado de la mantequilla
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.suerte} texto="la altura de mesa que lo cambiaría: al final" />
      </Lienzo>
      <Onda t={t} d={T.tostada + 0.3} x={540} y={1290} r={260} color={MANT} />
    </>
  );
};

// C. Al resbalar empieza a girar; desde 75 cm solo da media vuelta antes del suelo
export const Gira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.girar - 0.2, T.suelo], [0, 1], clamp);
  const c = caida(p, 470, 1000, 1400, 0.5);
  const fantasmas = [0.2, 0.4, 0.6, 0.8].filter((f) => f < p);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suerte, T.fisico], [1, 1.05])}>
        <rect x={-60} y={1400} width={1200} height={120} fill="#3A3448" />
        <Mesa x={460} piso={1400} alto={400} />
        {fantasmas.map((f) => {
          const g = caida(f, 470, 1000, 1400, 0.5);
          return (
            <g key={f} opacity={0.25}>
              <Tostada x={g.x} y={g.y} rot={g.rot} />
            </g>
          );
        })}
        <Tostada x={c.x} y={c.y} rot={c.rot} s={1.1} />
        <g opacity={aparece(t, T.normal)}>
          <line x1={140} y1={1000} x2={140} y2={1400} stroke={C.cyan} strokeWidth={5} />
          <line x1={120} y1={1000} x2={160} y2={1000} stroke={C.cyan} strokeWidth={5} />
          <line x1={120} y1={1400} x2={160} y2={1400} stroke={C.cyan} strokeWidth={5} />
          <Texto x={150} y={960} size={36} color={C.cyan} anchor="start">
            75 cm
          </Texto>
        </g>
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.resbala)}>
          resbala y empieza a girar
        </Texto>
        <Texto x={760} y={760} size={52} color={C.yellow} op={aparece(t, T.media)}>
          media vuelta
        </Texto>
        <Texto x={540} y={1480} size={36} color={MANT} op={aparece(t, T.abajo2)}>
          mantequilla arriba → mantequilla abajo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.suelo} x={c.x} y={1390} r={180} color={MANT} />
    </>
  );
};

// D. En 1996 el físico Robert Matthews lo calculó y ganó un premio Ig Nobel
export const Matthews: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fisico, T.mesa2], [1, 1.06])}>
        <Cifra x={540} y={700} texto="1996" sub="Robert Matthews, físico" op={aparece(t, T.fisico - 0.2)} color={C.yellow} w={560} />
        <Rayos id="rtos" x={540} y={1060} t={t} largo={600} op={0.3 * aparece(t, T.premio)} />
        <g opacity={aparece(t, T.premio - 0.2)}>
          <path d="M 420 900 L 660 900 Q 660 1100 540 1130 Q 420 1100 420 900 Z" fill="#F2C230" />
          <rect x={515} y={1130} width={50} height={80} fill="#C99A20" />
          <rect x={440} y={1210} width={200} height={50} rx={10} fill="#5A4010" />
          <Tostada x={540} y={990} rot={0} s={0.8} />
        </g>
        <Texto x={540} y={1360} size={56} color={C.yellow} op={aparece(t, T.premio)}>
          premio Ig Nobel
        </Texto>
        <Particulas t={t} d={T.premio} x={540} y={980} n={40} semilla="ign" velocidad={460} gravedad={500} vida={1.1} duracion={0.2} colores={["#F2C230", "#FFFFFF"]} />
      </Lienzo>
    </>
  );
};

// E. La mesa tendría que medir unos 3 metros para que diera la vuelta completa
export const MesaAlta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.metros, T.completa + 0.3], [0, 1], clamp);
  const c = caida(p, 520, 620, 1420, 1);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mesa2, T.eso], [1, 1.04])}>
        <rect x={-60} y={1420} width={1200} height={100} fill="#3A3448" />
        <Mesa x={510} piso={1420} alto={800} />
        <Tostada x={c.x} y={c.y} rot={c.rot} s={1.1} />
        <g opacity={aparece(t, T.metros - 0.3)}>
          <line x1={160} y1={620} x2={160} y2={1420} stroke={C.cyan} strokeWidth={5} />
          <Texto x={180} y={1000} size={44} color={C.cyan} anchor="start">
            ~3 m
          </Texto>
        </g>
        <Visto x={c.x + 140} y={1300} s={50} op={aparece(t, T.completa + 0.3)} />
        <Texto x={760} y={560} size={40} color={C.yellow} op={aparece(t, T.completa)}>
          vuelta completa
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.completa + 0.3} x={c.x} y={1380} tam={100} color={MANT} />
    </>
  );
};

// F. Cierre: por eso cae boca abajo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
