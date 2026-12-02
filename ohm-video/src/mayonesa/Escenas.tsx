import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mayonesa/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  mayonesa: 0.82, // mayonesa
  batiendo: 1.98, // batiendo
  grumosa: 4.18, // grumosa
  final: 5.08, // final
  salvarla: 6.06, // salvarla
  emulsion: 8.08, // emulsión
  gotitas: 9.66, // gotitas
  limon: 12.30, // limón
  mezclan: 14.22, // mezclan
  lecitina: 16.90, // lecitina
  yema: 17.62, // yema
  envuelve: 20.38, // envuelve
  rapido: 23.20, // rápido
  pequenas: 25.34, // pequeñas
  juntan: 26.72, // juntan
  rompe: 28.10, // rompe
  como2: 28.46, // Cómo
  tazon: 30.22, // tazón
  cortada: 32.46, // cortada
  batir: 34.34, // batir
  ya: 35.12, // ya
  fin: 36.56, // FIN
};

const MAYO = "#F6EAB0";
const ACEITE = "#E8C040";

// Tazón visto en diagonal; cortada = 0 cremosa .. 1 cortada
const Tazon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cortada?: number; readonly t: number; readonly batidor?: number }> = ({ x, y, s = 1, cortada = 0, t, batidor = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -240 -40 Q -230 180 0 190 Q 230 180 240 -40 Z" fill="#E9EEF5" />
    <ellipse cx={0} cy={-40} rx={240} ry={56} fill="#C8CED8" />
    <ellipse cx={0} cy={-36} rx={216} ry={46} fill={cortada > 0.5 ? "#E8D888" : MAYO} />
    {cortada > 0
      ? new Array(16).fill(0).map((_, i) => (
          <circle key={i} cx={-170 + random(`m${i}`) * 340} cy={-50 + random(`n${i}`) * 30} r={8 + random(`o${i}`) * 14} fill={ACEITE} opacity={cortada * 0.85} />
        ))
      : null}
    <g opacity={batidor} transform={`translate(${50 * Math.sin(t * 8)} 0) rotate(${10 * Math.sin(t * 8)})`}>
      <line x1={0} y1={-40} x2={60} y2={-320} stroke="#8A90A4" strokeWidth={12} strokeLinecap="round" />
      {[-30, 0, 30].map((dx) => (
        <ellipse key={dx} cx={dx * 0.3} cy={-60} rx={30 + Math.abs(dx) * 0.3} ry={60} fill="none" stroke="#C8CED8" strokeWidth={5} transform={`rotate(${dx} 0 -60)`} />
      ))}
    </g>
  </g>
);

// Vista al microscopio: gotas de aceite en agua; juntas = 0 pequeñas .. 1 fusionadas; envueltas = lecitina alrededor
const Micro: React.FC<{ readonly juntas?: number; readonly envueltas?: number; readonly t: number }> = ({ juntas = 0, envueltas = 0, t }) => (
  <g transform="translate(540 1030)">
    <defs>
      <clipPath id="mic">
        <circle r={330} />
      </clipPath>
    </defs>
    <circle r={330} fill="#BFE8FF" opacity={0.35} />
    <g clipPath="url(#mic)">
      {juntas < 0.5
        ? new Array(24).fill(0).map((_, i) => {
            const x = (random(`dx${i}`) - 0.5) * 520;
            const y = (random(`dy${i}`) - 0.5) * 520;
            const r = 26 + random(`dr${i}`) * 14;
            return (
              <g key={i} transform={`translate(${x + 6 * Math.sin(t + i)} ${y})`}>
                <circle r={r} fill={ACEITE} opacity={0.9} />
                {envueltas > 0
                  ? new Array(10).fill(0).map((__, k) => {
                      const a = (k / 10) * Math.PI * 2;
                      return (
                        <g key={k} opacity={envueltas}>
                          <line x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + 12)} y2={Math.sin(a) * (r + 12)} stroke="#8A6A2A" strokeWidth={3} />
                          <circle cx={Math.cos(a) * (r + 14)} cy={Math.sin(a) * (r + 14)} r={4} fill={C.red} />
                        </g>
                      );
                    })
                  : null}
              </g>
            );
          })
        : [[-120, -80, 140], [130, 60, 170], [-60, 190, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * juntas} fill={ACEITE} opacity={0.9} />)}
    </g>
    <circle r={330} fill="none" stroke="#E9EEF5" strokeWidth={16} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tazon x={540} y={1100} s={1.3} cortada={0.5 + 0.5 * Math.sin(t * 1.5)} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se corta la mayonesa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.batiendo], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MAYO} />
    </>
  );
};

// B. Batiendo, de repente se vuelve líquida y grumosa + bucle abierto (cómo salvarla)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.batiendo, T.emulsion], [1, 1.05])}>
        <Tazon x={540} y={1100} s={1.3} cortada={interpolate(t, [T.batiendo + 0.6, T.grumosa], [0, 1], clamp)} t={t} />
        <Texto x={540} y={1440} size={40} color={ACEITE} op={aparece(t, T.grumosa)}>
          líquida y grumosa
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.emulsion} texto="cómo salvarla: al final" />
      </Lienzo>
    </>
  );
};

// C. Es una emulsión: gotitas de aceite en el agua del huevo y el limón; aceite y agua no se mezclan solos
export const Emulsion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.emulsion, T.lecitina], [1, 1.05])}>
        <Tarjeta x={290} y={580} w={500} h={110} op={aparece(t, T.emulsion - 0.2)}>
          <Texto x={540} y={650} size={52} color={C.yellow}>
            emulsión
          </Texto>
        </Tarjeta>
        <Micro t={t} />
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.gotitas)}>
          gotitas de aceite en agua de huevo y limón
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La lecitina de la yema se pega al agua y al aceite y envuelve cada gotita
export const Lecitina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lecitina, T.rapido], [1, 1.05])}>
        <Micro t={t} envueltas={aparece(t, T.envuelve - 0.3)} />
        <Tarjeta x={290} y={580} w={500} h={110} op={aparece(t, T.lecitina - 0.2)}>
          <Texto x={540} y={650} size={50} color={C.red}>
            lecitina
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.yema)}>
          de la yema: envuelve cada gotita
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Si echas el aceite muy rápido, no se rompe en gotas pequeñas: se juntan y la emulsión se rompe
export const Rompe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const juntas = interpolate(t, [T.juntan - 0.2, T.rompe + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rapido, T.como2], [1, 1.05])}>
        <g opacity={1 - aparece(t, T.pequenas)}>
          <path d="M 640 600 L 760 600 L 740 720 L 660 720 Z" fill={ACEITE} opacity={0.8} />
          <path d={`M 690 720 Q 640 ${860 + 20 * Math.sin(t * 10)} 600 1000`} stroke={ACEITE} strokeWidth={50} fill="none" strokeLinecap="round" />
          <Tazon x={540} y={1150} s={1.1} t={t} batidor={0.6} />
          <Texto x={540} y={1440} size={40} color={C.red}>
            ¡demasiado rápido!
          </Texto>
        </g>
        <g opacity={aparece(t, T.pequenas)}>
          <Micro t={t} juntas={juntas < 0.1 ? 0 : 0.5 + 0.5 * juntas} />
          <Texto x={540} y={1440} size={40} color={C.red} op={aparece(t, T.rompe)}>
            la emulsión se rompe
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.rompe} x={540} y={1030} r={340} color={C.red} />
    </>
  );
};

// F. ¿Cómo salvarla? En otro tazón, una yema; añade la cortada poco a poco sin dejar de batir
export const Salvar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.cortada, T.batir + 0.8], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.como2, T.ya], [1, 1.05])}>
        <g opacity={aparece(t, T.tazon - 0.2)}>
          <Tazon x={540} y={1150} s={1.1} cortada={k} t={t} />
          <circle cx={540} cy={1110} r={36} fill="#F2A020" opacity={1 - aparece(t, T.cortada)} />
        </g>
        <g opacity={aparece(t, T.cortada)}>
          <path d="M 180 640 L 380 640 L 360 760 L 200 760 Z" fill="#E8D888" />
          <path d={`M 340 760 Q 400 ${860 + 10 * Math.sin(t * 6)} 460 960`} stroke="#E8D888" strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
        <Texto x={540} y={700} size={48} color={C.yellow} op={aparece(t, T.como2) * (1 - aparece(t, T.cortada - 0.3))}>
          ¿cómo salvarla?
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.batir)}>
          poco a poco, sin dejar de batir
        </Texto>
        <Visto x={860} y={900} s={50} op={aparece(t, T.batir + 0.8)} />
      </Lienzo>
      <Destello t={t} d={T.batir + 0.8} x={540} y={1060} tam={100} color={MAYO} />
      <Particulas t={t} d={T.batir + 0.8} x={540} y={1080} n={30} semilla="sal" velocidad={300} gravedad={300} vida={0.8} duracion={0.2} colores={[MAYO, "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: y ya no se corta la mayonesa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ya, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
