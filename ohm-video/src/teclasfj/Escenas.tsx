import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/teclasfj/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Las marcas táctiles de F y J (home row) se atribuyen a June E. Botich (patente de 2002); antes
// se usaban teclas cóncavas. El 5 del teclado numérico y del teléfono lleva un punto en relieve (norma ITU-T E.161 / ISO 9995).
export const T = {
  mira: 1.89, // Mira
  raya: 5.53, // raya
  final: 6.91, // final
  sirven: 9.38, // Sirven
  mecanografia: 11.46, // mecanografía
  indices: 15.42, // índices
  alcanza: 18.98, // alcanza
  tacto: 24.36, // tacto
  oscuras: 25.55, // oscuras
  yp: 28.07, // ¿Y
  cinco: 29.31, // cinco
  telefono: 30.84, // teléfono
  ciegas: 34.62, // ciegas
  eso: 35.42, // eso
  fin: 37.38, // FIN
};

const FONDO = "#1E2028";
const FILA = "ASDFGHJKLÑ";

// Fila central del teclado; resalta F y J (rayita); `brillo` letras activas
const Fila: React.FC<{ readonly y: number; readonly t: number; readonly marca?: number; readonly dedos?: number; readonly luz?: number }> = ({ y, t, marca = 1, dedos = 0, luz = 1 }) => (
  <g>
    {FILA.split("").map((l, i) => {
      const x = 75 + i * 96;
      const fj = l === "F" || l === "J";
      return (
        <g key={l}>
          <rect x={x - 42} y={y - 42} width={84} height={84} rx={12} fill={`rgba(70,72,86,${luz})`} stroke="#5A5C6A" strokeWidth={3} />
          <Texto x={x} y={y + 6} size={36} color={fj ? C.yellow : C.white} op={luz}>
            {l}
          </Texto>
          {fj && <rect x={x - 16} y={y + 24} width={32} height={6} rx={3} fill={C.yellow} opacity={marca} />}
          {dedos > 0 && i !== 4 && i !== 5 && i < 9 && (
            <ellipse cx={x} cy={y - 60 + 4 * Math.sin(t * 3 + i)} rx={30} ry={44} fill="#E8B890" opacity={dedos * 0.8} />
          )}
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform="translate(540 1100) scale(1.6) translate(-540 -1100)">
      <Fila y={1100} t={t} />
    </g>
    <circle cx={75 + 3 * 96} cy={1130} r={40} fill="none" stroke={C.yellow} strokeWidth={6} transform="translate(540 1100) scale(1.6) translate(-540 -1100)" />
    <Texto x={540} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué son esas rayitas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mira], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mira tu teclado: F y J tienen una raya en relieve + bucle abierto (qué otra tecla tiene marca)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mira, T.sirven], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Fila y={1000} t={t} marca={aparece(t, T.raya - 0.6)} />
        <Fila y={900} t={t} marca={0} luz={0.5} />
        <Fila y={1100} t={t} marca={0} luz={0.5} />
        <BucleAbierto t={t} d={T.final} hasta={T.sirven} texto="qué otra tecla tiene marca: al final" />
      </Lienzo>
      <Destello t={t} d={T.raya} x={363} y={1028} tam={80} color={C.yellow} />
      <Destello t={t} d={T.raya} x={651} y={1028} tam={80} color={C.yellow} />
    </>
  );
};

// C. Para escribir sin mirar: en mecanografía cada dedo descansa en la fila central; los índices, sobre F y J
export const Mecanografia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sirven, T.alcanza], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Fila y={1100} t={t} dedos={aparece(t, T.mecanografia)} />
        {t >= T.indices && (
          <g>
            <circle cx={363} cy={1100} r={56} fill="none" stroke={C.yellow} strokeWidth={6} />
            <circle cx={651} cy={1100} r={56} fill="none" stroke={C.yellow} strokeWidth={6} />
          </g>
        )}
        {t < T.mecanografia && (
          <Emoji x={540} y={880} s={120}>
            🙈
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sirven)}>
          {t < T.mecanografia ? "sirven para escribir sin mirar" : t < T.indices ? "cada dedo tiene su lugar" : "los índices, sobre la F y la J"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.indices} x={507} y={1100} r={240} color={C.yellow} />
    </>
  );
};

// D. Cada dedo alcanza sus teclas sin moverse; las rayas te dejan encontrar la posición solo con el tacto, incluso a oscuras
export const Tacto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const osc = aparece(t, T.oscuras);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.alcanza, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Fila y={1000} t={t} luz={0.6} marca={0} />
        <Fila y={1100} t={t} dedos={1} />
        <Fila y={1200} t={t} luz={0.6} marca={0} />
        {t < T.tacto &&
          [0, 1, 2].map((i) => (
            <line key={i} x1={267 + i * 192} y1={1060} x2={267 + i * 192 + 30 * Math.sin(t * 4)} y2={1000 + 200 * ((Math.floor(t * 2) + i) % 2)} stroke={C.cyan} strokeWidth={4} opacity={0.7} />
          ))}
        <rect x={-60} y={760} width={1200} height={760} fill="#000000" opacity={osc * 0.75} />
        {t >= T.tacto && (
          <g>
            <circle cx={363} cy={1128} r={22} fill={C.yellow} opacity={0.9} />
            <circle cx={651} cy={1128} r={22} fill={C.yellow} opacity={0.9} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.alcanza)}>
          {t < T.tacto ? "cada dedo alcanza sus teclas" : t < T.oscuras ? "encuentras la posición con el tacto" : "incluso a oscuras"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.tacto} x={507} y={1128} color={C.yellow} />
    </>
  );
};

// E. ¿Y la otra tecla? El 5 del teclado numérico y del teléfono: es el centro, y desde ahí encuentras los demás a ciegas
export const Cinco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t >= T.telefono && (
          <Emoji x={880} y={820} s={110}>
            📱
          </Emoji>
        )}
        {n.map((d, i) => {
          const x = 380 + (i % 3) * 140;
          const y = 900 + Math.floor(i / 3) * 140;
          return (
            <g key={d} opacity={aparece(t, T.cinco - 0.6)}>
              <rect x={x - 58} y={y - 58} width={116} height={116} rx={16} fill="#3A3C4A" stroke={d === "5" ? C.yellow : "#5A5C6A"} strokeWidth={d === "5" ? 6 : 3} />
              <Texto x={x} y={y + 8} size={50} color={d === "5" ? C.yellow : C.white}>
                {d}
              </Texto>
              {d === "5" && <rect x={x - 14} y={y + 32} width={28} height={6} rx={3} fill={C.yellow} />}
            </g>
          );
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.cinco ? "¿y la otra tecla?" : t < T.telefono ? "el 5 del teclado numérico" : t < T.ciegas ? "y del teléfono: es el centro" : "los demás, a ciegas"}
        </Texto>
        <Tarjeta x={290} y={1360} w={500} h={100} op={aparece(t, T.ciegas - 1)}>
          <Texto x={540} y={1426} size={44} color={C.yellow}>
            👆 5 = centro
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.cinco} x={520} y={1040} r={220} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso las teclas tienen esas rayitas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
