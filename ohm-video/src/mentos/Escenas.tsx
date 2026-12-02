import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mentos/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Caramelos y botellas genéricos, sin logotipos. Coffey (2008), Am. J. Phys.
export const T = {
  mentos: 0.94, // Mentos
  caramelos: 2.16, // caramelos
  chorro: 4.56, // chorro
  final: 6.20, // final
  light: 7.26, // light
  quimica: 9.62, // química
  gas: 11.58, // gas
  apoyo: 13.42, // apoyo
  superficie: 15.26, // superficie
  lisa: 16.50, // lisa
  microscopio: 17.36, // microscopio
  poros: 18.82, // poros
  millones: 21.68, // millones
  pesado: 24.30, // pesado
  hunde: 25.04, // hunde
  botella2: 27.48, // botella
  cuello: 29.72, // cuello
  light2: 30.58, // light
  edulcorante: 31.30, // edulcorante
  pegajosa: 35.48, // pegajosa
  eso: 36.46, // eso
  fin: 37.88, // FIN
};

const COLA = "#3A1A10";
const ESPUMA = "#F4EEDC";

const Botella: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly chorro?: number; readonly t?: number; readonly tapa?: string }> = ({ x, y, s = 1, chorro = 0, t = 0, tapa = C.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {chorro > 0 ? (
      <g>
        <path d={`M -24 -260 Q ${-40 + 10 * Math.sin(t * 9)} ${-260 - 400 * chorro} 0 ${-280 - 480 * chorro} Q ${40 + 10 * Math.sin(t * 7)} ${-260 - 400 * chorro} 24 -260 Z`} fill={ESPUMA} opacity={0.95} />
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={(random(`ch${i}`) - 0.5) * 140} cy={-300 - 480 * chorro + random(`cy${i}`) * 80} r={20 + random(`cr${i}`) * 20} fill={ESPUMA} opacity={0.9 * chorro} />
        ))}
      </g>
    ) : (
      <rect x={-30} y={-290} width={60} height={30} rx={6} fill={tapa} />
    )}
    <path d="M -24 -260 L 24 -260 L 24 -200 Q 80 -160 80 -90 L 80 220 Q 80 250 50 250 L -50 250 Q -80 250 -80 220 L -80 -90 Q -80 -160 -24 -200 Z" fill={COLA} stroke="#C8E4FF" strokeWidth={5} />
    <rect x={-80} y={-20} width={160} height={70} fill="#FFFFFF" opacity={0.8} />
    <rect x={-60} y={-130} width={12} height={320} rx={6} fill="#FFFFFF" opacity={0.25} />
  </g>
);

const Caramelo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={40} ry={30} fill="#F8F6EE" stroke="#D8D4C4" strokeWidth={4} />
    <ellipse cx={-10} cy={-10} rx={14} ry={8} fill="#FFFFFF" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Botella x={480} y={1200} s={0.9} chorro={0.7 + 0.05 * Math.sin(t * 3)} t={t} />
    <Caramelo x={800} y={1300} s={1.3} />
    <Texto x={820} y={900} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué explota con Mentos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.caramelos], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ESPUMA} />
    </>
  );
};

// B. Echas caramelos y sale un chorro de varios metros + bucle abierto (la light)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ch = interpolate(t, [T.chorro - 0.3, T.chorro + 0.6], [0, 0.75], clamp);
  const cae = interpolate(t, [T.caramelos, T.chorro - 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.caramelos, T.quimica], [1, 1.05])}>
        <Botella x={540} y={1230} s={0.9} chorro={ch} t={t} />
        {t < T.chorro ? <Caramelo x={540} y={700 + 260 * cae} s={0.6} /> : null}
        <Texto x={820} y={1000} size={40} color={C.yellow} op={aparece(t, T.chorro + 0.4)}>
          ¡varios metros!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.quimica} texto="por qué la light funciona mejor: al final" />
      </Lienzo>
      <Particulas t={t} d={T.chorro} x={540} y={900} n={30} semilla="me" velocidad={500} gravedad={600} vida={1} duracion={0.3} colores={[ESPUMA, "#FFFFFF"]} />
    </>
  );
};

// C. No es una reacción química: el gas disuelto necesita un punto de apoyo para hacer burbujas
export const Gas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quimica, T.superficie], [1, 1.05])}>
        <g opacity={1 - aparece(t, T.gas)}>
          <path d="M 470 820 L 470 940 L 380 1140 Q 370 1180 410 1180 L 670 1180 Q 710 1180 700 1140 L 610 940 L 610 820 Z" fill="#9AE84A" opacity={0.6} />
          <Cruz x={540} y={1040} s={90} op={aparece(t, T.quimica)} />
          <Texto x={540} y={1300} size={40} color={C.white}>
            no es química
          </Texto>
        </g>
        <g opacity={aparece(t, T.gas)}>
          <rect x={200} y={820} width={680} height={480} rx={20} fill={COLA} />
          {new Array(30).fill(0).map((_, i) => (
            <circle key={i} cx={230 + random(`dx${i}`) * 620} cy={850 + random(`dy${i}`) * 420 + 6 * Math.sin(t * 3 + i)} r={6} fill="#C8E4FF" opacity={0.7} />
          ))}
          <Texto x={540} y={1380} size={36} color={C.cyan}>
            gas disuelto
          </Texto>
          <g opacity={aparece(t, T.apoyo)}>
            <rect x={500} y={1240} width={80} height={30} fill="#8A90A4" />
            {[0, 1, 2].map((i) => {
              const u = (t * 0.8 + i / 3) % 1;
              return <circle key={i} cx={540} cy={1230 - u * 300} r={10 + u * 20} fill="#E9F4FF" opacity={1 - u} />;
            })}
            <Texto x={540} y={760} size={36} color={C.yellow}>
              necesita un punto de apoyo
            </Texto>
          </g>
        </g>
      </Lienzo>
    </>
  );
};

// D. Parece liso, pero al microscopio está lleno de poros: millones de burbujas a la vez
export const Poros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const zoom = aparece(t, T.microscopio);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.superficie, T.pesado], [1, 1.05])}>
        <g opacity={1 - zoom}>
          <Caramelo x={540} y={1040} s={4} />
          <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.lisa)}>
            parece liso...
          </Texto>
        </g>
        <g opacity={zoom}>
          <circle cx={540} cy={1040} r={330} fill="#F8F6EE" stroke={C.cyan} strokeWidth={10} />
          {new Array(26).fill(0).map((_, i) => {
            const a = random(`pa${i}`) * Math.PI * 2;
            const r = Math.sqrt(random(`pr${i}`)) * 290;
            const x = 540 + Math.cos(a) * r;
            const y = 1040 + Math.sin(a) * r;
            const u = (t * 1.2 + random(`pu${i}`)) % 1;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={12} fill="#B8B4A4" />
                <circle cx={x} cy={y - u * 40} r={6 + u * 12} fill="none" stroke="#6AB8FF" strokeWidth={4} opacity={(1 - u) * aparece(t, T.millones - 0.3)} />
              </g>
            );
          })}
          <Texto x={540} y={680} size={40} color={C.cyan} op={aparece(t, T.poros)}>
            ¡lleno de poros!
          </Texto>
          <Texto x={540} y={1440} size={38} color={C.yellow} op={aparece(t, T.millones)}>
            millones de burbujas a la vez
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Es pesado y se hunde rápido: suelta burbujas en toda la botella y la espuma sale por el cuello
export const Hunde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.hunde - 0.2, T.botella2 + 0.4], [0, 1], clamp);
  const ch = interpolate(t, [T.cuello - 0.3, T.cuello + 0.5], [0, 0.4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pesado, T.light2], [1, 1.05])}>
        <Botella x={540} y={1200} s={1} chorro={ch} t={t} />
        <Caramelo x={540} y={1000 + 360 * baja} s={0.5} />
        {new Array(16).fill(0).map((_, i) => {
          const u = (t * 0.9 + i / 16) % 1;
          return baja > 0.05 ? <circle key={i} cx={540 + (random(`hx${i}`) - 0.5) * 120} cy={1000 + 360 * baja * random(`hy${i}`) - u * 200} r={8} fill="#E9F4FF" opacity={(1 - u) * 0.8} /> : null;
        })}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.pesado)}>
          es pesado y se hunde rápido
        </Texto>
      </Lienzo>
    </>
  );
};

// F. ¿Y la light? Su edulcorante ayuda a formar burbujas y no lleva azúcar pegajosa
export const Light: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ch = interpolate(t, [T.light2, T.edulcorante + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.light2, T.eso], [1, 1.06])}>
        <Botella x={300} y={1260} s={0.75} chorro={0.5 * ch} t={t} tapa={C.red} />
        <Botella x={780} y={1260} s={0.75} chorro={0.85 * ch} t={t + 1} tapa="#C8CED8" />
        <Texto x={300} y={1490} size={32} color={C.red}>
          normal
        </Texto>
        <Texto x={780} y={1490} size={32} color="#C8CED8">
          light
        </Texto>
        <Texto x={540} y={1060} size={30} color={C.yellow} op={aparece(t, T.edulcorante)}>
          edulcorante: + burbujas
        </Texto>
        <Texto x={540} y={1110} size={30} color={C.cyan} op={aparece(t, T.pegajosa)}>
          sin azúcar pegajosa
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.edulcorante + 0.5} x={780} y={560} tam={100} color={ESPUMA} />
      <Onda t={t} d={T.edulcorante + 0.5} x={780} y={1000} r={260} color={C.cyan} />
    </>
  );
};

// G. Cierre: por eso explota con Mentos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
