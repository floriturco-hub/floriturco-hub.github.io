import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salmon/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin marcas.
export const T = {
  gris: 1.32, // gris
  salvaje: 2.60, // salvaje
  rosado: 3.34, // rosado
  final: 4.94, // final
  catalogo: 5.74, // catálogo
  mar: 8.56, // mar
  crustaceos: 10.12, // crustáceos
  astaxantina: 11.34, // astaxantina
  pigmento: 12.46, // pigmento
  flamencos: 14.62, // flamencos
  granjas: 15.80, // granjas
  grisacea: 18.12, // grisácea
  eso: 19.26, // eso
  pienso: 20.76, // pienso
  laboratorio: 22.50, // laboratorio
  segura: 23.52, // segura
  antioxidante: 24.84, // antioxidante
  catalogo2: 27.14, // catálogo
  abanico: 29.02, // abanico
  pintura: 30.86, // pintura
  rosado2: 32.62, // rosado
  chile: 33.68, // Chile
  sin2: 36.08, // Sin
  fin: 38.72, // FIN
};

const ROSA = "#F2826A";
const GRIS = "#A8A8A8";

// Filete de salmón con vetas
const Filete: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 -60 Q 0 -100 160 -50 Q 190 0 160 50 Q 0 100 -160 60 Q -190 0 -160 -60 Z" fill={color} />
    {[-110, -60, -10, 40, 90].map((dx) => (
      <path key={dx} d={`M ${dx} -70 Q ${dx + 30} 0 ${dx} 70`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.6} />
    ))}
  </g>
);

const Salmon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -160 0 Q -40 -80 120 0 Q -40 80 -160 0 Z`} fill="#8A9AB8" />
    <path d="M -60 -20 Q 40 -40 110 0 Q 40 30 -60 20 Z" fill={ROSA} opacity={0.5} />
    <path d={`M 110 0 L 180 ${-50 + 10 * Math.sin(t * 8)} L 170 0 L 180 ${50 + 10 * Math.sin(t * 8)} Z`} fill="#7A8AA8" />
    <circle cx={-120} cy={-10} r={8} fill="#1A1A1A" />
  </g>
);

const Flamenco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={160} stroke="#F28AA0" strokeWidth={8} />
    <ellipse cx={0} cy={-20} rx={70} ry={44} fill="#F28AA0" />
    <path d="M 50 -40 Q 90 -120 50 -170 Q 30 -190 60 -200" stroke="#F28AA0" strokeWidth={14} fill="none" />
    <path d="M 60 -200 l 30 10 l -20 14 Z" fill="#2A2A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Filete x={300} y={1060} color={ROSA} s={0.95} />
    <Filete x={780} y={1060} color={GRIS} s={0.95} />
    <Texto x={540} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <Texto x={540} y={1300} size={40} color={C.white} op={0.5 + 0.5 * Math.sin(t * 2)}>
      ¿de granja?
    </Texto>
  </>
);

// A. Gancho: ¿el salmón de granja es gris?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.salvaje], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. El salvaje es rosado por lo que come + bucle abierto (el catálogo de colores)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salvaje, T.mar], [1, 1.05])}>
        <Salmon x={540} y={1000} s={1.6} t={t} />
        <Texto x={540} y={1280} size={44} color={ROSA} op={aparece(t, T.rosado)}>
          rosado por lo que come
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.mar} texto="el catálogo de colores: al final" />
      </Lienzo>
    </>
  );
};

// C. En el mar come crustáceos llenos de astaxantina, el pigmento de los flamencos
export const Mar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mar, T.granjas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A3A6A" opacity={0.6} />
        <Salmon x={300 + 30 * Math.sin(t)} y={1000} s={1.1} t={t} />
        <g opacity={aparece(t, T.crustaceos)}>
          {new Array(14).fill(0).map((_, i) => (
            <path key={i} d={`M ${560 + random(`kx${i}`) * 400} ${880 + random(`ky${i}`) * 260} q 14 -10 28 0 q -6 8 -28 0`} fill="#E8503A" stroke="#E8503A" strokeWidth={6} transform={`rotate(${Math.sin(t * 3 + i) * 20} ${580 + random(`kx${i}`) * 400} ${880 + random(`ky${i}`) * 260})`} />
          ))}
        </g>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.astaxantina - 0.2)}>
          <Texto x={540} y={670} size={48} color="#E8503A">
            astaxantina
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.flamencos)}>
          <Flamenco x={860} y={1240} s={0.8} />
        </g>
      </Lienzo>
    </>
  );
};

// D. En granjas, sin ese alimento, la carne sería grisácea: añaden astaxantina al pienso, casi siempre de laboratorio
export const Granja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tinte = interpolate(t, [T.pienso, T.laboratorio + 0.8], [0, 1], clamp);
  const col = tinte > 0.5 ? ROSA : GRIS;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.granjas, T.segura], [1, 1.05])}>
        <g opacity={aparece(t, T.granjas)}>
          <circle cx={540} cy={860} r={220} fill="none" stroke="#8A90A4" strokeWidth={10} />
          <circle cx={540} cy={860} r={200} fill="#1A3A6A" opacity={0.6} />
          {[0, 1, 2].map((i) => (
            <Salmon key={i} x={540 + 110 * Math.cos(t + i * 2.1)} y={860 + 70 * Math.sin(t + i * 2.1)} s={0.4} t={t} />
          ))}
        </g>
        <Filete x={540} y={1220} color={col} s={1} />
        <Texto x={540} y={1360} size={38} color={tinte > 0.5 ? ROSA : C.grey} op={aparece(t, T.grisacea)}>
          {tinte > 0.5 ? "con astaxantina en el pienso" : "sin ella: grisácea"}
        </Texto>
        <g opacity={aparece(t, T.laboratorio)} transform="translate(860 1080)">
          <path d="M -30 -80 L 30 -80 L 30 -20 L 70 60 Q 0 90 -70 60 L -30 -20 Z" fill="#E9F2FF" opacity={0.4} stroke="#FFFFFF" strokeWidth={4} />
          <path d="M -54 40 L 54 40 L 70 60 Q 0 90 -70 60 Z" fill="#E8503A" />
        </g>
      </Lienzo>
      <Destello t={t} d={T.laboratorio + 0.8} x={680} y={1170} tam={90} color={ROSA} />
    </>
  );
};

// E. Es segura y además es un antioxidante que el pez necesita
export const Segura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.segura, T.catalogo2], [1, 1.05])}>
        <g opacity={aparece(t, T.segura)} transform="translate(540 960)">
          <path d="M 0 -200 L 170 -130 Q 170 100 0 200 Q -170 100 -170 -130 Z" fill="#3DDC84" opacity={0.85} />
          <Visto x={0} y={0} s={90} />
        </g>
        <Texto x={540} y={1260} size={44} color={C.white} op={aparece(t, T.segura)}>
          es segura
        </Texto>
        <Texto x={540} y={1340} size={38} color={C.cyan} op={aparece(t, T.antioxidante)}>
          y el pez la necesita (antioxidante)
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Usan un abanico de colores, como el de las tiendas de pintura; Chile es el 2.º productor
export const Abanico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.abanico - 0.2, T.pintura + 0.4], [0, 1], clamp);
  const tonos = ["#F8C8B8", "#F6B09A", "#F49A80", "#F2826A", "#EE6E52", "#E85A3A", "#D8482A"];
  const sel = Math.floor(interpolate(t, [T.rosado2, T.rosado2 + 1], [0, 3.99], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.catalogo2, T.sin2], [1, 1.05])}>
        <g transform="translate(540 1200)">
          {tonos.map((c, i) => (
            <g key={c} transform={`rotate(${(i - 3) * 14 * abre})`}>
              <rect x={-36} y={-520} width={72} height={500} rx={14} fill={c} stroke={i === 3 + sel - 3 && t > T.rosado2 ? "#FFFFFF" : "none"} strokeWidth={8} />
              <text x={0} y={-470} textAnchor="middle" fontSize={26} fontWeight={800} fill="#3A2018" fontFamily="sans-serif">
                {20 + i * 2}
              </text>
            </g>
          ))}
          <circle r={20} fill="#5A6070" />
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.abanico)}>
          eligen el tono de rosado
        </Texto>
        <Cifra x={540} y={1420} texto="Chile" sub="2.º productor del mundo" op={aparece(t, T.chile - 0.2)} color={C.yellow} w={500} />
      </Lienzo>
      <Onda t={t} d={T.chile} x={540} y={1380} r={200} color={C.yellow} />
    </>
  );
};

// G. Cierre: sin pigmento, el salmón de granja sería gris (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sin2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Flecha x1={540} y1={940} x2={700} y2={1000} color={C.yellow} op={aparece(t, T.sin2 + 0.6)} />
      </Lienzo>
      <Particulas t={t} d={T.sin2 + 0.6} x={780} y={1060} n={20} semilla="gr" velocidad={200} gravedad={100} vida={0.8} duracion={0.2} colores={[GRIS, "#FFFFFF"]} />
    </>
  );
};
