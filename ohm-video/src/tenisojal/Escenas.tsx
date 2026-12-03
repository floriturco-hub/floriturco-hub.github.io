import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tenisojal/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ojal extra de las zapatillas: «heel lock» o nudo de corredor (lace lock), sujeta el talón
// sin apretar el empeine. La punta del cordón es el herrete (aglet).
export const T = {
  tenis: 2.33, // tenis
  final: 5.96, // final
  nudo: 10.26, // nudo
  lazo: 14.58, // lazo
  cruzas: 15.64, // cruzas
  tiras: 18.40, // tiras
  tobillo: 20.22, // tobillo
  talon: 21.24, // talón
  desliza: 24.22, // desliza
  ampollas: 26.14, // ampollas
  yp: 28.87, // ¿Y
  herrete: 30.76, // herrete
  deshilache: 32.62, // deshilache
  ojales: 34.69, // ojales
  eso: 35.56, // eso
  fin: 37.24, // FIN
};

const FONDO = "#1A2238";
const CORDON = "#FFFFFF";

// Zapatilla de perfil; `ojal` resalta el último ojal; `bucle` 0..1 dibuja el lazo del nudo de corredor
const Tenis: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly ojal?: number; readonly bucle?: number }> = ({ x, y, s = 1, ojal = 0, bucle = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -320 80 L 340 80 Q 380 80 370 40 L -320 40 Z" fill="#F0F0F0" />
    <path d="M -320 40 L -320 -120 Q -300 -200 -200 -210 L -120 -210 Q -60 -100 60 -60 Q 260 -20 340 0 Q 380 20 370 40 Z" fill="#D84A3A" />
    <path d="M -320 -60 Q -320 -200 -220 -210" stroke="#A83A2A" strokeWidth={16} fill="none" />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={-20 + i * 50} cy={-90 + i * 14} r={9} fill="#2A2A2A" />
    ))}
    <circle cx={-80} cy={-150} r={11} fill="#2A2A2A" stroke={C.yellow} strokeWidth={ojal * 6} />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-20 + i * 50} y1={-90 + i * 14} x2={30 + i * 50} y2={-76 + i * 14 - 20} stroke={CORDON} strokeWidth={6} />
    ))}
    <path d="M -20 -90 Q -60 -130 -80 -150" stroke={CORDON} strokeWidth={6} fill="none" opacity={bucle} />
    <ellipse cx={-110} cy={-170} rx={34} ry={22} fill="none" stroke={CORDON} strokeWidth={6} opacity={bucle} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`translate(0 ${6 * Math.sin(t * 2)})`}>
      <Tenis x={560} y={1140} s={1.4} ojal={q} />
    </g>
    <Texto x={420} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué es el último agujero?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tenis], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Muchos tenis tienen un ojal extra arriba que casi nadie usa + bucle abierto (la punta del cordón)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tenis, T.nudo], [1, 1.05])}>
      <Inicio t={t} q={aparece(t, T.tenis + 0.8)} />
      <BucleAbierto t={t} d={T.final} hasta={T.nudo} texto="la punta del cordón: al final" />
    </Lienzo>
  );
};

// C. Sirve para el nudo de corredor: pasas el cordón por el ojal del mismo lado, formas un lazo, cruzas y tiras
export const Nudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const l = interpolate(t, [T.lazo - 1.2, T.lazo], [0, 1], clamp);
  const cruza = interpolate(t, [T.cruzas, T.tiras], [0, 1], clamp);
  const tira = interpolate(t, [T.tiras, T.tiras + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nudo, T.tobillo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={340} y={760} width={400} height={640} rx={60} fill="#D84A3A" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={420} cy={1300 - i * 120} r={14} fill="#2A2A2A" />
            <circle cx={660} cy={1300 - i * 120} r={14} fill="#2A2A2A" />
          </g>
        ))}
        <circle cx={420} cy={840} r={16} fill="#2A2A2A" stroke={C.yellow} strokeWidth={5} />
        <circle cx={660} cy={840} r={16} fill="#2A2A2A" stroke={C.yellow} strokeWidth={5} />
        <path d="M 420 1300 L 660 1180 L 420 1060 L 660 940" stroke={CORDON} strokeWidth={8} fill="none" />
        <path d="M 660 1300 L 420 1180 L 660 1060 L 420 940" stroke={CORDON} strokeWidth={8} fill="none" />
        <g opacity={l}>
          <ellipse cx={380 + 10 * tira} cy={880} rx={44 - 30 * tira} ry={24 - 12 * tira} fill="none" stroke={CORDON} strokeWidth={8} />
          <ellipse cx={700 - 10 * tira} cy={880} rx={44 - 30 * tira} ry={24 - 12 * tira} fill="none" stroke={CORDON} strokeWidth={8} />
        </g>
        <path d={`M 420 940 Q 540 ${900 - 40 * cruza} ${420 + 280 * cruza} 880`} stroke={C.cyan} strokeWidth={8} fill="none" opacity={cruza > 0 ? 1 : 0} />
        <path d={`M 660 940 Q 540 ${900 - 40 * cruza} ${660 - 280 * cruza} 880`} stroke={C.cyan} strokeWidth={8} fill="none" opacity={cruza > 0 ? 1 : 0} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.nudo)}>
          {t < T.lazo - 1.2 ? "el nudo de corredor" : t < T.cruzas ? "formas un lazo" : t < T.tiras ? "cruzas al lado contrario" : "y tiras"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tiras} x={540} y={880} tam={100} color={C.cyan} />
    </>
  );
};

// D. El lazo abraza el tobillo y sujeta el talón sin apretar el empeine: el pie no se desliza; menos ampollas y uñas moradas
export const Talon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fijo = t > T.desliza;
  const dx = fijo ? 0 : 30 * Math.sin(t * 6) * aparece(t, T.tobillo + 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tobillo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="rotate(-12 540 1100)">
          <g transform={`translate(${dx} 0)`}>
            <path d="M 300 1060 Q 300 860 420 820 L 420 700 L 560 700 L 560 960 Q 800 980 860 1060 Q 880 1120 820 1130 L 320 1130 Z" fill="#E8B898" />
          </g>
          <Tenis x={560} y={1140} s={1.1} bucle={1} ojal={1} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tobillo)}>
          {t < T.desliza ? "sujeta el talón" : "el pie no se desliza"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.ampollas)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            sin ampollas cuesta abajo
          </Texto>
        </Tarjeta>
        <Visto x={880} y={860} s={60} op={aparece(t, T.desliza)} />
      </Lienzo>
      <Destello t={t} d={T.talon} x={380} y={1000} tam={100} color={C.yellow} />
    </>
  );
};

// E. ¿Y la punta del cordón? Se llama herrete: evita que se deshilache y lo hace pasar por los ojales
export const Herrete: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mal = t > T.deshilache - 0.4 && t < T.ojales - 0.6;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <path d="M -60 1080 Q 300 1000 600 1080" stroke={CORDON} strokeWidth={34} fill="none" strokeLinecap="round" />
        {mal ? (
          Array.from({ length: 7 }, (_, i) => <line key={i} x1={600} y1={1080} x2={700 + (i % 3) * 20} y2={1020 + i * 20} stroke={CORDON} strokeWidth={6} />)
        ) : (
          <rect x={590} y={1062} width={170} height={36} rx={14} fill="#B8B8C8" opacity={aparece(t, T.herrete - 0.3)} />
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y la punta del cordón?
        </Texto>
        <Tarjeta x={290} y={760} w={500} h={100} op={aparece(t, T.herrete)}>
          <Texto x={540} y={826} size={46} color={C.cyan}>
            el herrete
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.ojales - 0.6)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            pasa fácil por los ojales
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.herrete} x={680} y={1080} r={260} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso existe el último agujero (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
