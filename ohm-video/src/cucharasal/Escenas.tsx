import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cucharasal/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Electric Salt Spoon» (Kirin, Japón, 2024): corriente débil que concentra iones de sodio en la lengua (~1,5× más salado),
// para dietas bajas en sal.
export const T = {
  japon: 1.82, // Japón
  sopa: 3.78, // sopa
  final: 5.71, // final
  particulas: 9.42, // partículas
  sodio: 11.49, // sodio
  bateria: 14.11, // batería
  debil: 16.00, // débil
  acerca: 18.25, // acerca
  lengua: 20.51, // lengua
  media: 23.31, // media
  misma: 25.31, // misma
  yp: 28.07, // ¿Y
  poca: 31.27, // poca
  tension: 33.02, // tensión
  asi: 34.07, // Así
  fin: 36.15, // FIN
};

const FONDO = "#2A3040";

const Cuchara: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number; readonly luz?: number }> = ({ x, y, rot = 0, s = 1, luz = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-30} y={20} width={60} height={320} rx={30} fill="#E8E8F0" />
    <rect x={-22} y={180} width={44} height={70} rx={10} fill="#3A6AC8" />
    <circle cx={0} cy={215} r={8} fill="#6AF07A" opacity={luz} />
    <ellipse cx={0} cy={-40} rx={80} ry={100} fill="#D8D8E0" stroke="#B8B8C8" strokeWidth={6} />
  </g>
);

const Bol: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={260} ry={70} fill="#E8A040" />
    <path d="M -260 0 Q -240 200 0 210 Q 240 200 260 0 Z" fill="#F0F0F0" />
  </g>
);

// Iones: sodio (amarillo, +) y cloruro (verde, −)
const Ion: React.FC<{ readonly x: number; readonly y: number; readonly na: boolean; readonly op?: number }> = ({ x, y, na, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <circle r={26} fill={na ? "#FFD84A" : "#6ACA6A"} />
    <Texto x={0} y={10} size={26} color="#1A1A1A">
      {na ? "+" : "−"}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Bol x={540} y={1200} />
    <Cuchara x={640} y={980 + 4 * Math.sin(t * 2)} rot={-20} luz={1} />
    <Texto x={360} y={880} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una cuchara que sala?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.japon], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Japón venden una cuchara que hace la sopa más salada + bucle abierto (para quién la inventaron)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.japon, T.particulas], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <g opacity={aparece(t, T.japon)}>
        <rect x={140} y={640} width={240} height={160} fill={C.white} />
        <circle cx={260} cy={720} r={50} fill="#D83A3A" />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.particulas} texto="para quién la inventaron: al final" />
    </Lienzo>
  );
};

// C. En la sopa, la sal se separa en partículas con carga; las de sodio dan el sabor salado
export const Iones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.particulas, T.bateria], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#C88A30" />
      {Array.from({ length: 16 }, (_, i) => (
        <Ion key={i} x={160 + ((i * 131) % 760) + 14 * Math.sin(t * 2 + i)} y={800 + ((i * 89) % 560) + 14 * Math.cos(t * 2 + i)} na={i % 2 === 0} op={aparece(t, T.particulas)} />
      ))}
      <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.particulas)}>
        partículas con carga
      </Texto>
      <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.sodio)}>
        <Texto x={540} y={1446} size={42} color="#FFD84A">
          sodio = sabor salado
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. La cuchara tiene una batería y manda una corriente débil; acerca el sodio a la lengua: 1,5× más salado
export const Corriente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.acerca, T.lengua + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bateria, T.misma], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cuchara x={260} y={900} rot={0} luz={aparece(t, T.bateria)} s={0.9} />
        <Rayos x={260} y={1090} t={t} n={6} largo={30} color="#6AF07A" id="bat" />
        <path d="M 560 1000 Q 760 900 960 1000 Q 960 1200 760 1260 Q 560 1200 560 1000 Z" fill="#E87A8A" opacity={aparece(t, T.acerca)} />
        {Array.from({ length: 8 }, (_, i) => (
          <Ion key={i} x={interpolate(k, [0, 1], [420 + (i % 4) * 40, 640 + (i % 4) * 70])} y={interpolate(k, [0, 1], [1300 + Math.floor(i / 4) * 60, 1060 + Math.floor(i / 4) * 70])} na op={aparece(t, T.acerca)} />
        ))}
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.debil)}>
          corriente muy débil
        </Texto>
        <g opacity={aparece(t, T.media)}>
          <Cifra x={760} y={820} texto="×1,5" sub="más salado" color={C.yellow} />
        </g>
        <Texto x={540} y={1460} size={36} color={C.cyan} op={aparece(t, T.misma)}>
          con la misma sal
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.media} x={760} y={800} tam={80} color={C.yellow} />
    </>
  );
};

// E. ¿Y para quién? Para quien debe comer con poca sal, por ejemplo por tener la tensión alta
export const Para: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y para quién?
        </Texto>
        <g opacity={aparece(t, T.poca)}>
          <path d="M 300 820 L 400 820 L 380 1000 L 320 1000 Z" fill="#F0F0F0" />
          <rect x={300} y={790} width={100} height={36} rx={10} fill="#A8A8B0" />
          <Texto x={350} y={1080} size={34} color={C.white}>
            poca sal
          </Texto>
        </g>
        <g opacity={aparece(t, T.tension)} transform="translate(760 940)">
          <path d="M 0 60 C -120 -20 -80 -120 0 -60 C 80 -120 120 -20 0 60 Z" fill="#E04A5A" />
          <rect x={-120} y={120} width={240} height={60} rx={14} fill="#3A3A44" />
          <Texto x={0} y={164} size={34} color="#FF6A5A">
            150/95
          </Texto>
        </g>
        <Tarjeta x={190} y={1280} w={700} h={100} op={aparece(t, T.tension)}>
          <Texto x={540} y={1346} size={42} color={C.white}>
            tensión alta
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.tension} x={760} y={940} r={200} color="#E04A5A" />
    </>
  );
};

// F. Cierre: así funciona una cuchara que sala (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
