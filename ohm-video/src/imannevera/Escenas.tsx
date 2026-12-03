import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/imannevera/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Imanes flexibles de nevera: magnetización en franjas de polos alternos (≈ matriz de Halbach),
// campo fuerte en una cara y casi nulo en la otra. Los burletes de las neveras llevan una tira magnética igual.
export const T = {
  imanes: 2.11, // imanes
  final: 6.47, // final
  polo: 9.74, // polo
  peliculas: 11.42, // películas
  franjas: 13.24, // franjas
  alternan: 15.38, // alternan
  concentra: 16.95, // concentra
  anula: 19.05, // anula
  frota: 22.25, // frota
  saltitos: 25.31, // saltitos
  yp: 27.34, // ¿Y
  goma: 28.73, // goma
  tira: 30.84, // tira
  cerrojo: 33.31, // cerrojo
  eso: 34.18, // eso
  fin: 35.71, // FIN
};

const FONDO = "#E8ECF0";
const NORTE = "#D84A3A";
const SUR = "#3A6AD8";

// Imán plano de nevera de canto: franjas N/S alternas; `x`,`y` centro
const Franjas: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly n?: number; readonly op?: number }> = ({ x, y, w = 700, h = 60, n = 10, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x - w / 2 + (i * w) / n} y={y - h / 2} width={w / n} height={h} fill={i % 2 ? SUR : NORTE} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={140} y={620} width={800} height={900} rx={30} fill="#F8FAFC" stroke="#C8D0D8" strokeWidth={6} />
    <rect x={860} y={900} width={30} height={260} rx={12} fill="#B8C0C8" />
    <g transform={`rotate(${-8 + 2 * Math.sin(t)} 440 1000)`}>
      <rect x={300} y={880} width={280} height={220} rx={18} fill={C.yellow} />
      <Texto x={440} y={1010} size={44} color="#3A2A1A">
        PIZZA
      </Texto>
    </g>
    <Texto x={720} y={800} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué pega por un solo lado?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imanes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Los imanes planos pegan por detrás pero por delante casi no + bucle abierto (el imán de la puerta)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vuelta = t > T.imanes + 2.4;
  return (
    <Lienzo zoom={interpolate(t, [T.imanes, T.polo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={760} y={640} width={60} height={860} fill="#B8C0C8" />
      <g transform={`translate(${vuelta ? 440 + 40 * Math.sin(t * 3) : 690} 0)`}>
        <rect x={0} y={960} width={60} height={240} fill={vuelta ? C.yellow : "#5A4A3A"} />
      </g>
      <Texto x={400} y={900} size={44} color={vuelta ? C.red : "#2A8A3A"} op={aparece(t, T.imanes + 0.5)}>
        {vuelta ? "por delante: casi nada" : "por detrás: ¡pega!"}
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.polo} texto="el imán de la puerta: al final" />
    </Lienzo>
  );
};

// C. No tiene un polo norte y uno sur como en las películas: franjas muy finas de polos alternos
export const Polos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fr = t > T.franjas;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.polo, T.concentra], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {!fr ? (
          <g opacity={aparece(t, T.polo)}>
            <path d="M 300 820 L 300 1240 Q 300 1340 400 1340 L 680 1340 Q 780 1340 780 1240 L 780 820 L 660 820 L 660 1200 L 420 1200 L 420 820 Z" fill={NORTE} />
            <rect x={300} y={820} width={120} height={100} fill="#E8E8E8" />
            <rect x={660} y={820} width={120} height={100} fill="#E8E8E8" />
            <rect x={540} y={820} width={240} height={520} fill={SUR} opacity={0} />
            <Texto x={360} y={790} size={40} color={NORTE}>
              N
            </Texto>
            <Texto x={720} y={790} size={40} color={SUR}>
              S
            </Texto>
          </g>
        ) : (
          <g>
            <Franjas x={540} y={1080} w={860} h={120} n={14} />
            {Array.from({ length: 14 }, (_, i) => (
              <Texto key={i} x={540 - 430 + (i + 0.5) * (860 / 14)} y={1094} size={28} color="#FFFFFF">
                {i % 2 ? "S" : "N"}
              </Texto>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.polo)}>
          {t < T.peliculas ? "¿un norte y un sur?" : t < T.franjas ? "no como en las películas" : "franjas que se alternan"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.franjas} x={540} y={1080} tam={120} color={C.yellow} />
    </>
  );
};

// D. Esa disposición concentra la fuerza en una cara y la anula en la otra; frota dos y avanzan a saltitos
export const Cara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frota = t > T.frota;
  const salto = frota ? Math.floor((t - T.frota) * 3) * 30 % 300 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.concentra, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {!frota ? (
          <g>
            <Franjas x={540} y={1060} w={800} h={60} n={12} />
            {Array.from({ length: 11 }, (_, i) => {
              const cx = 540 - 400 + ((i + 1) * 800) / 12;
              return <path key={i} d={`M ${cx - 30} 1090 Q ${cx} ${1220 + 20 * Math.sin(t * 3 + i)} ${cx + 30} 1090`} stroke={C.purple} strokeWidth={5} fill="none" opacity={aparece(t, T.concentra)} />;
            })}
            {Array.from({ length: 11 }, (_, i) => {
              const cx = 540 - 400 + ((i + 1) * 800) / 12;
              return <path key={i} d={`M ${cx - 30} 1030 Q ${cx} 1010 ${cx + 30} 1030`} stroke={C.purple} strokeWidth={3} fill="none" opacity={0.4 * aparece(t, T.anula)} />;
            })}
            <Texto x={540} y={1300} size={40} color={"#2A8A3A"} op={aparece(t, T.concentra)}>
              cara fuerte
            </Texto>
            <Texto x={540} y={960} size={40} color={C.red} op={aparece(t, T.anula)}>
              cara casi nula
            </Texto>
          </g>
        ) : (
          <g>
            <Franjas x={540} y={1110} w={700} h={50} n={12} />
            <g transform={`translate(${salto - 150} 0)`}>
              <Franjas x={540} y={1060} w={700} h={50} n={12} />
            </g>
            <Tarjeta x={290} y={1300} w={500} h={100} op={aparece(t, T.saltitos - 0.4)}>
              <Texto x={540} y={1366} size={42} color={C.purple}>
                ¡a saltitos!
              </Texto>
            </Tarjeta>
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.concentra)}>
          {t < T.frota ? "la fuerza, en una sola cara" : "frota dos por detrás"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.anula} x={540} y={1000} tam={100} color={C.red} />
    </>
  );
};

// E. ¿Y el de la puerta? La goma que sella la nevera lleva una tira magnética igual: la mantiene cerrada sin cerrojo
export const Puerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={140} y={760} width={360} height={620} fill="#F8FAFC" stroke="#C8D0D8" strokeWidth={6} />
        <rect x={520} y={760} width={60} height={620} fill="#B8C0C8" />
        <path d="M 600 800 q 60 0 60 60 l 0 500 q 0 60 -60 60" stroke="#5A5A6A" strokeWidth={50} fill="none" opacity={aparece(t, T.goma)} />
        <g opacity={aparece(t, T.tira)}>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={612} y={860 + i * 60} width={24} height={60} fill={i % 2 ? SUR : NORTE} />
          ))}
        </g>
        <rect x={700} y={760} width={260} height={620} fill="#F8FAFC" stroke="#C8D0D8" strokeWidth={6} opacity={0.9} transform={`translate(${interpolate(t, [T.tira, T.tira + 0.8], [60, 0], clamp)} 0)`} />
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          ¿y el de la puerta?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.cerrojo - 0.6)}>
          <Texto x={540} y={1466} size={42} color={C.purple}>
            cerrada sin cerrojo
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.tira} x={620} y={1080} r={300} color={C.purple} />
    </>
  );
};

// F. Cierre: por eso pega por un solo lado (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
