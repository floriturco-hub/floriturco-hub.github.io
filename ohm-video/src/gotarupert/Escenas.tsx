import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gotarupert/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gotas del príncipe Rupert (lágrimas de Batavia): temple térmico; compresión superficial de hasta
// ~700 MPa (Aben, Chandrasekar et al., 2016). Al romper la cola, la fractura avanza a ~1450-1900 m/s.
export const T = {
  gota: 3.02, // gota
  rompes: 5.60, // rompes
  final: 7.71, // final
  lagrima: 10.54, // lágrima
  fundido: 13.49, // fundido
  endurece: 16.73, // endurece
  centro: 18.55, // centro
  encoge: 20.14, // encoge
  apretadisima: 24.40, // apretadísima
  irrompible: 26.62, // irrompible
  grieta: 28.84, // grieta
  yp: 32.22, // ¿Y
  quinientos: 35.34, // quinientos
  bala: 37.93, // bala
  eso: 38.62, // eso
  fin: 40.95, // FIN
};

const FONDO = "#1E2430";

// Gota de vidrio con cola hacia la derecha; `rota` 0..1 la desintegra desde la cola
const Gota: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rota?: number; readonly tension?: number }> = ({ x, y, s = 1, rota = 0, tension = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 A 90 90 0 1 1 -40 80 Q 120 40 330 6 Q 120 -30 -40 -80 A 90 90 0 0 1 -90 0 Z" fill="#B8E0F0" opacity={rota > 0 ? 0.2 : 0.75} stroke="#E8F8FF" strokeWidth={4} transform="rotate(0)" />
    {tension > 0 &&
      Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={-20 + 100 * Math.cos(a)} y1={100 * Math.sin(a)} x2={-20 + 70 * Math.cos(a)} y2={70 * Math.sin(a)} stroke={C.red} strokeWidth={6} opacity={tension} />;
      })}
    {rota > 0 &&
      Array.from({ length: 30 }, (_, i) => {
        const px = 330 - (i / 30) * 420;
        const vis = px > 330 - 420 * rota;
        return vis ? <rect key={i} x={px + ((i * 37) % 30) - 15} y={((i * 53) % 80) - 40} width={14} height={14} fill="#E8F8FF" transform={`rotate(${i * 30} ${px} 0)`} /> : null;
      })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const k = (t * 1.2) % 1;
  return (
    <>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Gota x={380} y={1160} s={1.1} />
      <g transform={`rotate(${-40 + 50 * Math.min(1, k * 3)} 640 900)`}>
        <rect x={600} y={760} width={40} height={240} rx={8} fill="#8A5A3A" />
        <rect x={540} y={980} width={160} height={70} rx={10} fill="#6A6A70" />
      </g>
      <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿por qué este vidrio aguanta martillazos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.gota], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Resiste un martillazo, pero si le rompes la cola, explota + bucle abierto (a qué velocidad estalla)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = T.gota + 1.1;
  const romper = T.rompes + 0.8;
  const dx = sacudida(t, golpe, 14, 0.4).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gota, T.lagrima], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform={`translate(${dx} 0)`}>
          <Gota x={400} y={1160} s={1.1} rota={interpolate(t, [romper, romper + 0.3], [0, 1], clamp) * (t >= romper ? 1 : 0)} />
        </g>
        {t < romper && (
          <g transform={`rotate(${t < golpe ? -40 + 40 * interpolate(t, [golpe - 0.4, golpe], [0, 1], clamp) : 0} 360 900)`}>
            <rect x={320} y={760} width={40} height={240} rx={8} fill="#8A5A3A" />
            <rect x={260} y={980} width={160} height={70} rx={10} fill="#6A6A70" />
          </g>
        )}
        {t >= T.rompes && t < romper + 0.2 && (
          <Emoji x={760} y={1100} s={100}>
            🤏
          </Emoji>
        )}
        <BucleAbierto t={t} d={T.final} hasta={T.lagrima} texto="a qué velocidad estalla: al final" />
      </Lienzo>
      <Destello t={t} d={golpe} x={400} y={1100} tam={110} color={C.white} />
      <Particulas t={t} d={romper} x={400} y={1160} color={C.cyan} />
    </>
  );
};

// C. Lágrima de Batavia: vidrio fundido en agua fría; por fuera se enfría y endurece al instante
export const Fabricacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.fundido - 0.4, T.fundido + 0.8], [780, 1200], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lagrima, T.centro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={240} y={1060} width={600} height={380} rx={20} fill="#2A5A8A" opacity={0.75} />
        <circle cx={540} cy={cae} r={40} fill={t < T.endurece ? "#FF8A3A" : "#B8E0F0"} opacity={aparece(t, T.fundido - 0.6)} />
        {t >= T.endurece && <circle cx={540} cy={cae} r={40} fill="none" stroke="#E8F8FF" strokeWidth={10} />}
        {t >= T.fundido + 0.8 &&
          [0, 1, 2, 3].map((i) => <circle key={i} cx={510 + i * 20} cy={1180 - ((t * 140 + i * 40) % 120)} r={8} fill="#FFFFFF" opacity={0.6} />)}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.lagrima)}>
          {t < T.fundido ? "la lágrima de Batavia" : t < T.endurece ? "vidrio fundido en agua fría" : "por fuera se endurece al instante"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.fundido + 0.8} x={540} y={1100} r={200} color={C.cyan} />
    </>
  );
};

// D. Cuando el centro se enfría, se encoge y tira de la capa exterior: superficie apretadísima, casi irrompible
export const Tension: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nucleo = interpolate(t, [T.encoge, T.encoge + 1.4], [70, 45], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.centro, T.grieta], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={540} cy={1080} r={220} fill="#B8E0F0" opacity={0.6} />
        <circle cx={540} cy={1080} r={220} fill="none" stroke="#E8F8FF" strokeWidth={t >= T.apretadisima ? 26 : 10} />
        <circle cx={540} cy={1080} r={nucleo * 2} fill="#FF8A3A" opacity={interpolate(t, [T.centro, T.encoge + 1.5], [0.9, 0.3], clamp)} />
        {t >= T.encoge &&
          Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={540 + 210 * Math.cos(a)} y1={1080 + 210 * Math.sin(a)} x2={540 + 150 * Math.cos(a)} y2={1080 + 150 * Math.sin(a)} stroke={C.red} strokeWidth={8} opacity={aparece(t, T.encoge)} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.centro)}>
          {t < T.encoge ? "el centro se enfría después" : t < T.apretadisima ? "se encoge y tira hacia dentro" : t < T.irrompible ? "la superficie queda apretadísima" : "casi irrompible"}
        </Texto>
        <Tarjeta x={290} y={1380} w={500} h={100} op={aparece(t, T.irrompible)}>
          <Texto x={540} y={1446} size={44} color={C.yellow}>
            🛡️ coraza de vidrio
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.irrompible} x={540} y={860} tam={120} color={C.cyan} />
    </>
  );
};

// E. Romper la cola libera toda la energía de golpe. ¿Y la velocidad? Más de 1500 m/s, más rápido que una bala
export const Velocidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rota = interpolate(t, [T.grieta + 0.6, T.grieta + 2.2], [0, 1], clamp);
  const vel = Math.round(interpolate(t, [T.quinientos - 1, T.quinientos + 0.6], [0, 1500], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grieta, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.yp ? (
          <Gota x={380} y={1100} s={1.1} rota={rota} />
        ) : (
          <g>
            <Texto x={540} y={1060} size={110} color={C.yellow} op={aparece(t, T.quinientos - 1)}>
              {`${vel} m/s`}
            </Texto>
            {t >= T.bala && (
              <Emoji x={540} y={1260} s={100}>
                🐌
              </Emoji>
            )}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.grieta)}>
          {t < T.yp ? "la grieta libera toda la energía" : t < T.quinientos ? "¿y la velocidad?" : t < T.bala ? "más de 1500 metros por segundo" : "una bala, a su lado, es lenta"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.grieta + 0.6} x={500} y={1100} color={C.cyan} />
      <Onda t={t} d={T.quinientos + 0.6} x={540} y={1060} r={340} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso este vidrio aguanta martillazos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
