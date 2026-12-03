import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bengalachispas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Chispas de bengala: partículas de hierro/aluminio a >1.000 °C pero de masa diminuta
// (calor = masa × calor específico × ΔT): ceden muy poca energía. El alambre, con mucha más masa, sigue al rojo vivo.
export const T = {
  bengala: 2.62, // bengala
  final: 6.62, // final
  polvo: 9.53, // polvo
  alambre: 11.64, // alambre
  arrancan: 13.38, // arrancan
  arden: 15.42, // arden
  pequenos: 18.47, // pequeños
  energia: 19.96, // energía
  tocar: 20.95, // tocar
  enfrian: 21.82, // enfrían
  gota: 26.00, // gota
  olla: 27.42, // olla
  yp: 28.51, // ¿Y
  alambre2: 30.11, // alambre
  rojo: 32.51, // rojo
  toques: 35.05, // toques
  eso: 36.00, // eso
  fin: 37.60, // FIN
};

const NOCHE = "#0E1428";
const CHISPA = ["#FFF6C8", "#FFC83A", "#FF8A3A"];

// Bengala: alambre vertical con mezcla en la punta y chispas que salen
const Bengala: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly s?: number; readonly quemado?: number }> = ({ t, x, y, s = 1, quemado = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={420} stroke="#9AA0B0" strokeWidth={8} />
    <line x1={0} y1={0} x2={0} y2={420 * quemado} stroke="#FF5A2A" strokeWidth={8} />
    <rect x={-14} y={420 * quemado} width={28} height={200} rx={10} fill="#5A5048" />
    {Array.from({ length: 22 }, (_, i) => {
      const a = (i / 22) * Math.PI * 2 + i;
      const p = (t * 1.6 + i * 0.37) % 1;
      const d = 30 + p * 170;
      const cx = Math.cos(a) * d;
      const cy = 420 * quemado + Math.sin(a) * d;
      return <line key={i} x1={cx * 0.8} y1={420 * quemado + (cy - 420 * quemado) * 0.8} x2={cx} y2={cy} stroke={CHISPA[i % 3]} strokeWidth={4} opacity={1 - p} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={420 * quemado} r={26} fill="#FFFFFF" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <Bengala t={t} x={540} y={700} s={1.2} />
    <Texto x={820} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta chispa no quema?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bengala], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Más de mil grados, pero casi no queman la piel + bucle abierto (la parte que sí quema)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bengala, T.polvo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <Bengala t={t} x={360} y={640} />
        <Tarjeta x={560} y={760} w={440} h={110} op={aparece(t, T.bengala + 1)}>
          <Texto x={780} y={834} size={56} color={C.orange}>
            +1.000 °C
          </Texto>
        </Tarjeta>
        <path d="M 640 1340 q 60 -120 140 -120 q 80 0 120 80 l 20 180 l -300 0 Z" fill="#E8B898" opacity={aparece(t, T.bengala + 2.4)} />
        <Texto x={780} y={1180} size={40} color={"#3AE87A"} op={aparece(t, T.bengala + 3)}>
          casi no quema
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.polvo} texto="la parte que sí quema: al final" />
      </Lienzo>
      <Particulas t={t} d={T.bengala + 0.3} x={360} y={800} n={20} semilla="bg" velocidad={300} gravedad={200} vida={0.9} duracion={0.4} colores={CHISPA} />
    </>
  );
};

// C. Polvo de hierro o aluminio en un alambre: al encenderla se arrancan trocitos de metal que arden en el aire
export const Polvo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.polvo, T.pequenos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <g transform="translate(540 1080)">
          <rect x={-60} y={-300} width={120} height={600} rx={30} fill="#5A5048" opacity={aparece(t, T.polvo)} />
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={-44 + ((i * 37) % 88)} cy={-280 + ((i * 53) % 560)} r={6} fill="#B8B8C8" opacity={aparece(t, T.polvo)} />
          ))}
          <line x1={0} y1={-400} x2={0} y2={400} stroke="#9AA0B0" strokeWidth={12} opacity={aparece(t, T.alambre)} />
          {t > T.arrancan &&
            Array.from({ length: 12 }, (_, i) => {
              const p = ((t - T.arrancan) * 0.7 + i / 12) % 1;
              const a = (i / 12) * Math.PI * 2;
              return <circle key={i} cx={Math.cos(a) * (70 + p * 340)} cy={-200 + Math.sin(a) * (70 + p * 260)} r={8} fill={t > T.arden ? CHISPA[i % 3] : "#B8B8C8"} opacity={1 - p} />;
            })}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.polvo)}>
          {t < T.alambre ? "polvo de hierro o aluminio" : t < T.arden ? "pegado a un alambre" : "trocitos de metal que arden"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.arden} x={540} y={880} tam={120} color={C.orange} />
    </>
  );
};

// D. Muy calientes pero tan pequeños que casi no guardan energía: al tocar la piel se enfrían en milésimas; gota contra olla
export const Energia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frio = interpolate(t, [T.enfrian, T.enfrian + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pequenos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <g opacity={1 - aparece(t, T.gota - 0.3)}>
          <rect x={-60} y={1200} width={1200} height={320} fill="#E8B898" opacity={aparece(t, T.tocar)} />
          <circle cx={540} cy={interpolate(t, [T.tocar, T.tocar + 0.6], [900, 1188], clamp)} r={12} fill={frio > 0.5 ? "#6A6A7A" : C.yellow} />
          <circle cx={540} cy={1000} r={60} fill="none" stroke={C.yellow} strokeWidth={3} opacity={aparece(t, T.pequenos) * (1 - aparece(t, T.tocar))} />
          <Texto x={540} y={1380} size={40} color="#5A2A1A" op={aparece(t, T.enfrian)}>
            se enfría en milésimas
          </Texto>
        </g>
        <g opacity={aparece(t, T.gota - 0.3)}>
          <path d="M 300 1060 q -40 60 0 90 q 40 -30 0 -90 Z" fill={C.cyan} />
          <Texto x={300} y={1240} size={38} color={C.cyan}>
            una gota
          </Texto>
          <g opacity={aparece(t, T.olla)}>
            <rect x={600} y={960} width={300} height={220} rx={20} fill="#8A8A9A" />
            <rect x={560} y={940} width={380} height={30} rx={10} fill="#6A6A7A" />
            <Texto x={750} y={1240} size={38} color={C.red}>
              una olla entera
            </Texto>
          </g>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pequenos)}>
          {t < T.gota - 0.3 ? "casi no guardan energía" : "misma temperatura, distinto calor"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tocar + 0.6} x={540} y={1190} tam={80} color={C.yellow} />
    </>
  );
};

// E. ¿Y la parte que sí quema? El alambre: más grande, sigue al rojo vivo después de apagarse
export const Alambre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <line x1={540} y1={800} x2={540} y2={1360} stroke={t > T.rojo ? "#FF4A2A" : "#9AA0B0"} strokeWidth={22} strokeLinecap="round" opacity={aparece(t, T.alambre2)} />
        <line x1={540} y1={800} x2={540} y2={1360} stroke="#FF8A3A" strokeWidth={60} opacity={t > T.rojo ? 0.25 + 0.1 * Math.sin(t * 6) : 0} strokeLinecap="round" />
        <Cruz x={800} y={1080} s={70} op={aparece(t, T.toques - 0.4)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y la parte que sí quema?
        </Texto>
        <Tarjeta x={290} y={1400} w={500} h={100} op={aparece(t, T.alambre2)}>
          <Texto x={540} y={1466} size={46} color={C.red}>
            el alambre
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.rojo} x={540} y={1080} r={300} color={C.red} />
    </>
  );
};

// F. Cierre: por eso esta chispa no quema (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
