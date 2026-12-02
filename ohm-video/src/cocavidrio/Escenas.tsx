import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cocavidrio/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Envases genéricos de cola, sin marcas ni logotipos.
export const T = {
  mejor: 1.22, // mejor
  jura: 2.60, // jura
  razon: 4.40, // razón
  final: 5.36, // final
  receta: 7.96, // receta
  envase: 9.60, // envase
  vidrio: 11.34, // vidrio
  burbujas: 15.78, // burbujas
  plastico: 17.78, // plástico
  tiempo: 20.04, // tiempo
  lata: 20.94, // lata
  recubrimiento: 22.26, // recubrimiento
  aroma2: 24.74, // aroma
  ademas: 25.36, // Además
  fria: 27.36, // fría
  mexico2: 28.50, // México
  jarabe: 29.76, // jarabe
  cana: 33.20, // caña
  natural: 35.32, // natural
  eso: 36.18, // eso
  fin: 38.36, // FIN
};

const COLA = "#3A1A10";

const Botella: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tipo?: "vidrio" | "plastico"; readonly t?: number; readonly fuga?: number }> = ({ x, y, s = 1, tipo = "vidrio", t = 0, fuga = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -30 -260 L 30 -260 L 30 -190 Q 80 -150 80 -80 L 80 200 Q 80 230 50 230 L -50 230 Q -80 230 -80 200 L -80 -80 Q -80 -150 -30 -190 Z" fill={COLA} />
    <path d="M -30 -260 L 30 -260 L 30 -190 Q 80 -150 80 -80 L 80 200 Q 80 230 50 230 L -50 230 Q -80 230 -80 200 L -80 -80 Q -80 -150 -30 -190 Z" fill="none" stroke={tipo === "vidrio" ? "#9AD8B0" : "#C8E4FF"} strokeWidth={tipo === "vidrio" ? 12 : 5} opacity={0.9} />
    <rect x={-36} y={-290} width={72} height={34} rx={6} fill={tipo === "vidrio" ? "#C8CED8" : C.red} />
    <rect x={-80} y={-20} width={160} height={70} fill="#FFFFFF" opacity={0.85} />
    <rect x={-60} y={-120} width={14} height={300} rx={7} fill="#FFFFFF" opacity={0.25} />
    {new Array(10).fill(0).map((_, i) => {
      const u = (t * 0.5 + random(`bb${i}`)) % 1;
      return <circle key={i} cx={-50 + random(`bx${i}`) * 100} cy={200 - u * 380} r={5} fill="#FFFFFF" opacity={0.6} />;
    })}
    {fuga > 0
      ? new Array(6).fill(0).map((_, i) => {
          const u = (t * 0.6 + i / 6) % 1;
          return <circle key={`f${i}`} cx={(i % 2 ? 1 : -1) * (80 + u * 80)} cy={-40 + i * 40} r={6} fill="#FFFFFF" opacity={(1 - u) * fuga} />;
        })
      : null}
  </g>
);

const Lata: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number; readonly t?: number }> = ({ x, y, s = 1, corte = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-150} width={180} height={300} rx={18} fill={C.red} />
    <ellipse cx={0} cy={-150} rx={90} ry={20} fill="#C8CED8" />
    <rect x={-90} y={-30} width={180} height={60} fill="#FFFFFF" opacity={0.85} />
    <g opacity={corte}>
      <rect x={-80} y={-138} width={160} height={280} rx={12} fill={COLA} />
      <rect x={-80} y={-138} width={160} height={280} rx={12} fill="none" stroke={C.yellow} strokeWidth={10} />
      {new Array(8).fill(0).map((_, i) => {
        const u = (t * 0.7 + i / 8) % 1;
        const lado = i % 2 ? 1 : -1;
        return <circle key={i} cx={lado * (10 + 64 * u)} cy={-100 + i * 30} r={7} fill="#F28AB8" opacity={u < 0.95 ? 1 : 0} />;
      })}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Botella x={300} y={1080} s={1} tipo="vidrio" t={t} />
    <Botella x={560} y={1100} s={0.9} tipo="plastico" t={t + 2} />
    <Lata x={810} y={1180} s={0.9} />
    <Texto x={540} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la cola de vidrio sabe mejor?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.jura], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.red} />
    </>
  );
};

// B. Mucha gente jura que sí + bucle abierto (la de México)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.jura, T.receta], [1, 1.05])}>
        <Botella x={540} y={1040} s={1.1} tipo="vidrio" t={t} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={aparece(t, T.jura + i * 0.2)}>
            <Persona x={165 + i * 250} y={1310} s={0.6} color={[C.purpleLight, C.cyan, "#F28AB8", C.yellow][i]} />
          </g>
        ))}
        <Texto x={540} y={1460} size={40} color="#3DDC84" op={aparece(t, T.razon)}>
          ¡sabe mejor!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.receta} texto="qué tiene de especial la de México: al final" />
      </Lienzo>
    </>
  );
};

// C. Misma receta, pero el envase cambia: el vidrio conserva gas y aroma
export const Vidrio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.receta, T.plastico], [1, 1.05])}>
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.receta)}>
          misma receta...
        </Texto>
        <Texto x={540} y={720} size={40} color={C.yellow} op={aparece(t, T.envase)}>
          ...otro envase
        </Texto>
        <Botella x={540} y={1100} s={1.2} tipo="vidrio" t={t} />
        <Visto x={800} y={950} s={50} op={aparece(t, T.vidrio + 0.5)} />
        <Texto x={540} y={1460} size={38} color="#9AD8B0" op={aparece(t, T.burbujas)}>
          conserva las burbujas y el aroma
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.vidrio + 0.5} x={800} y={950} tam={80} color="#9AD8B0" />
    </>
  );
};

// D. El plástico deja escapar un poco de gas con el tiempo
export const Plastico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.plastico, T.lata], [1, 1.05])}>
        <Botella x={540} y={1100} s={1.2} tipo="plastico" t={t} fuga={aparece(t, T.plastico + 0.4)} />
        <Texto x={540} y={680} size={40} color="#C8E4FF" op={aparece(t, T.plastico)}>
          el plástico deja escapar gas
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.tiempo)}>
          poco a poco, con el tiempo
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La lata tiene un recubrimiento plástico que puede atrapar algo del aroma
export const LataEsc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lata, T.ademas], [1, 1.05])}>
        <Lata x={540} y={1060} s={1.5} corte={aparece(t, T.recubrimiento - 0.3)} t={t} />
        <Texto x={540} y={680} size={40} color={C.yellow} op={aparece(t, T.recubrimiento)}>
          recubrimiento plástico
        </Texto>
        <Texto x={540} y={1400} size={36} color="#F28AB8" op={aparece(t, T.aroma2)}>
          puede atrapar algo del aroma
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Además, solemos tomarla de vidrio más fría
export const Fria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.mexico2], [1, 1.05])}>
        <Botella x={420} y={1080} s={1.1} tipo="vidrio" t={t} />
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={300 + random(`ix${i}`) * 240} y={1260 + random(`iy${i}`) * 60} width={60} height={60} rx={10} fill="#BFE8FF" opacity={0.7 * aparece(t, T.fria)} transform={`rotate(${random(`ir${i}`) * 40} ${330 + random(`ix${i}`) * 240} ${1290})`} />
        ))}
        <g transform="translate(780 1040)">
          <rect x={-24} y={-200} width={48} height={330} rx={24} fill="#E9EEF5" />
          <rect x={-12} y={-180 + 200 * aparece(t, T.fria)} width={24} height={300 - 200 * aparece(t, T.fria)} rx={12} fill={C.cyan} />
          <circle cy={150} r={44} fill={C.cyan} />
        </g>
        <Texto x={540} y={680} size={44} color={C.cyan} op={aparece(t, T.fria)}>
          más fría
        </Texto>
      </Lienzo>
    </>
  );
};

// G. La de México: azúcar de caña en lugar de jarabe de maíz
export const Mexico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mexico2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.jarabe)}>
          <Botella x={300} y={1000} s={0.8} tipo="vidrio" t={t} />
          <g transform="translate(300 1300)">
            <ellipse rx={40} ry={90} fill="#F8C848" />
            {new Array(10).fill(0).map((_, i) => (
              <circle key={i} cx={(i % 2 ? 14 : -14)} cy={-70 + i * 15} r={9} fill="#F8E080" />
            ))}
            <path d="M -40 40 Q -80 -40 -20 -100 M 40 40 Q 80 -40 20 -100" stroke="#7CB342" strokeWidth={10} fill="none" />
          </g>
          <Texto x={300} y={1450} size={30} color={C.yellow}>
            jarabe de maíz
          </Texto>
        </g>
        <g opacity={aparece(t, T.cana)}>
          <Botella x={780} y={1000} s={0.8} tipo="vidrio" t={t + 1} />
          <g transform="translate(780 1300)">
            {[-30, 0, 30].map((dx) => (
              <g key={dx}>
                <rect x={dx - 10} y={-110} width={20} height={200} rx={8} fill="#8BC34A" />
                {[0, 1, 2].map((k) => (
                  <rect key={k} x={dx - 12} y={-80 + k * 60} width={24} height={6} fill="#558B2F" />
                ))}
              </g>
            ))}
          </g>
          <Texto x={780} y={1450} size={30} color="#8BC34A">
            azúcar de caña
          </Texto>
        </g>
        <Texto x={540} y={660} size={48} color={C.white} op={aparece(t, T.mexico2)}>
          la de México
        </Texto>
        <Texto x={780} y={740} size={34} color="#3DDC84" op={aparece(t, T.natural)}>
          «más natural»
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cana} x={860} y={860} tam={80} color="#8BC34A" />
      <Particulas t={t} d={T.natural} x={780} y={1100} n={20} semilla="mx" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={["#8BC34A", C.yellow]} />
      <Onda t={t} d={T.cana} x={780} y={1200} r={220} color="#8BC34A" />
    </>
  );
};

// H. Cierre: por eso la cola de vidrio puede saber mejor (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
