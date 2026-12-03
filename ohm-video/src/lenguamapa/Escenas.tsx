import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lenguamapa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). D. P. Hänig (1901) midió pequeñas diferencias de umbral; E. G. Boring (Harvard, 1942) las graficó
// de forma engañosa y nació el «mapa». Cada botón gustativo tiene receptores para todos los sabores. Umami: Kikunae Ikeda, 1908.
export const T = {
  colegio: 2.25, // colegio
  final: 6.69, // final
  falso: 10.91, // falso
  aleman: 12.51, // alemán
  harvard: 18.84, // Harvard
  solo: 22.98, // solo
  botones: 25.60, // botones
  todos: 29.09, // todos
  yp: 30.40, // ¿Y
  umami: 31.86, // umami
  japon: 34.91, // Japón
  eso: 37.13, // eso
  fin: 39.27, // FIN
};

const FONDO = "#2A2034";
const ROSA = "#E87A8A";

// Lengua vista desde arriba; `zonas` 0..1 muestra el mapa falso; `puntos` 0..1 los botones gustativos
const Lengua: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly zonas?: number; readonly puntos?: number }> = ({ x, y, s = 1, zonas = 0, puntos = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 -260 C -260 -60 -220 180 0 280 C 220 180 260 -60 200 -260 Z" fill={ROSA} stroke="#C85A6A" strokeWidth={8} />
    <line x1={0} y1={-240} x2={0} y2={160} stroke="#C85A6A" strokeWidth={6} />
    <g opacity={zonas}>
      <ellipse cx={0} cy={210} rx={110} ry={60} fill="#F0D060" opacity={0.85} />
      <ellipse cx={-170} cy={30} rx={50} ry={120} fill="#60C0E0" opacity={0.85} />
      <ellipse cx={170} cy={30} rx={50} ry={120} fill="#60C0E0" opacity={0.85} />
      <ellipse cx={-150} cy={-180} rx={50} ry={70} fill="#E0A040" opacity={0.85} />
      <ellipse cx={150} cy={-180} rx={50} ry={70} fill="#E0A040" opacity={0.85} />
      <ellipse cx={0} cy={-230} rx={130} ry={40} fill="#A060C0" opacity={0.85} />
    </g>
    <g opacity={puntos}>
      {Array.from({ length: 40 }, (_, i) => {
        const px = ((i * 73) % 360) - 180;
        const py = ((i * 131) % 460) - 240;
        const dentro = Math.abs(px) < 200 - Math.max(0, py - 60) * 0.6;
        return dentro ? <circle key={i} cx={px} cy={py} r={9} fill="#FFE0E8" /> : null;
      })}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Lengua x={540} y={1060} s={1.1} zonas={0.5 + 0.5 * Math.sin(t * 2)} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tu lengua tiene zonas de sabor?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.colegio], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El mapa del colegio: dulce en la punta, amargo al fondo + bucle abierto (el sabor que no aparecía)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.colegio, T.falso], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={180} y={720} width={720} height={720} rx={20} fill="#F0E8D0" opacity={aparece(t, T.colegio)} />
      <Lengua x={540} y={1080} s={0.95} zonas={aparece(t, T.colegio + 0.5)} />
      <Texto x={540} y={1370} size={36} color="#3A2A1A" op={aparece(t, T.colegio + 1.8)}>
        dulce
      </Texto>
      <Texto x={540} y={800} size={36} color="#3A2A1A" op={aparece(t, T.colegio + 2.8)}>
        amargo
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.falso} texto="el sabor que faltaba: al final" />
    </Lienzo>
  );
};

// C. Es falso: un estudio alemán de 1901 con pequeñas diferencias; un psicólogo de Harvard dibujó mal sus datos
export const Error: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.falso, T.botones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.aleman ? (
          <g>
            <Lengua x={540} y={1060} s={0.9} zonas={1} />
            <Cruz x={540} y={1060} s={200} op={aparece(t, T.falso)} />
          </g>
        ) : t < T.harvard ? (
          <g opacity={aparece(t, T.aleman)}>
            <rect x={260} y={820} width={560} height={480} rx={20} fill="#E8E0C8" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={330 + i * 120} y={1220 - (180 + (i % 2) * 20)} width={80} height={180 + (i % 2) * 20} fill="#8A6A4A" />
            ))}
            <Texto x={540} y={890} size={40} color="#3A2A1A">
              Alemania, 1901
            </Texto>
          </g>
        ) : (
          <g opacity={aparece(t, T.harvard)}>
            <rect x={260} y={820} width={560} height={480} rx={20} fill="#E8E0C8" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={330 + i * 120} y={1220 - (i === 1 ? 300 : 60)} width={80} height={i === 1 ? 300 : 60} fill={C.red} />
            ))}
            <Texto x={540} y={890} size={40} color="#3A2A1A">
              Harvard, 1942
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.falso)}>
          {t < T.aleman ? "ese mapa es falso" : t < T.harvard ? "solo pequeñas diferencias" : t < T.solo ? "alguien dibujó mal los datos" : "parecía un sabor por zona"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.harvard} x={540} y={1080} tam={130} color={C.red} />
    </>
  );
};

// D. En realidad: miles de botones gustativos por toda la lengua, cada uno detecta todos los sabores
export const Botones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.botones, T.yp], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Lengua x={540} y={1060} s={1.05} puntos={aparece(t, T.botones)} />
        <g opacity={aparece(t, T.todos)}>
          {["🍬", "🍋", "🧂", "☕"].map((e, i) => (
            <Emoji key={e} x={220 + i * 213} y={1430} s={90}>
              {e}
            </Emoji>
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.botones)}>
          {t < T.todos ? "miles de botones gustativos" : "cada uno detecta todos"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.todos} x={540} y={1060} r={340} color={C.yellow} />
    </>
  );
};

// E. ¿Y el sabor olvidado? El umami: caldo y queso, descubierto en Japón en 1908
export const Umami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={320} y={1040} s={210} op={aparece(t, T.umami)}>
          🍜
        </Emoji>
        <Emoji x={760} y={1040} s={210} op={aparece(t, T.umami + 0.6)}>
          🧀
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.umami ? "¿y el sabor olvidado?" : "el umami"}
        </Texto>
        <Tarjeta x={240} y={1380} w={600} h={100} op={aparece(t, T.japon)}>
          <Texto x={540} y={1446} size={44} color={C.yellow}>
            Japón, 1908
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.umami} x={540} y={1040} tam={140} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso tu lengua no tiene zonas de sabor (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
