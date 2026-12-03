import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/orejascalientes/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). La oreja (piel y cartílago, sin grasa, muy vascularizada) ayuda a regular la temperatura;
// la adrenalina en vergüenza/enfado dilata vasos de cara y orejas. El dicho aparece en Plinio el Viejo (Historia natural, XXVIII).
export const T = {
  dicen: 1.75, // Dicen
  final: 5.86, // final
  piel: 9.16, // piel
  vasos: 11.93, // vasos
  radiadores: 14.33, // radiadores
  calor: 15.78, // calor
  emociones: 21.02, // emociones
  verguenza: 22.36, // vergüenza
  adrenalina: 25.16, // adrenalina
  dilatan: 27.60, // dilatan
  pillan: 32.29, // pillan
  yp: 33.41, // ¿Y
  plinio: 35.42, // Plinio
  eso: 38.00, // eso
  fin: 39.49, // FIN
};

const FONDO = "#2A1E2A";

// Oreja con `rojo` 0..1 (se enrojece y brilla)
const Oreja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rojo?: number; readonly venas?: number }> = ({ x, y, s = 1, rojo = 0, venas = 0 }) => {
  const r = Math.round(240 - 10 * rojo);
  const g = Math.round(200 - 120 * rojo);
  const b = Math.round(160 - 90 * rojo);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rojo > 0.3 && <ellipse cx={40} cy={0} rx={210} ry={260} fill={C.red} opacity={0.18 * rojo} />}
      <path d="M 0 -200 C 140 -200 170 -60 130 20 C 100 80 80 120 40 170 C 10 200 -40 190 -40 140 L -40 -140 C -40 -180 -20 -200 0 -200 Z" fill={`rgb(${r},${g},${b})`} stroke="#B0805A" strokeWidth={6} />
      <path d="M 10 -150 C 90 -150 110 -60 80 0 C 60 40 30 40 20 0" stroke="#B0805A" strokeWidth={10} fill="none" />
      <g opacity={venas} stroke="#C8303A" strokeWidth={4} fill="none">
        <path d="M -20 160 C 0 60 20 -40 60 -140" />
        <path d="M 10 60 C 50 40 90 0 110 -60" />
        <path d="M 0 -20 C 40 -60 60 -120 30 -170" />
        <path d="M -10 110 C 30 100 60 120 70 140" />
      </g>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Oreja x={500} y={1040} s={1.6} rojo={0.75 + 0.25 * Math.sin(t * 3)} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${760 + i * 50} ${900 - ((t * 60 + i * 40) % 160)} q 20 -30 0 -60 q -20 -30 0 -60`} stroke={C.orange} strokeWidth={8} fill="none" opacity={0.6} />
    ))}
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué te arden las orejas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Dicen que alguien habla de ti + bucle abierto (desde cuándo se cree)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dicen, T.piel], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Persona x={300} y={1250} s={1.6} color="#5A4A7A" />
      <g opacity={aparece(t, T.dicen + 0.3)}>
        <Persona x={720} y={1250} s={1.5} color="#7A5A4A" />
        <Persona x={900} y={1250} s={1.5} color="#4A6A5A" />
        <Tarjeta x={640} y={760} w={340} h={110} op={1}>
          <Texto x={810} y={830} size={50} color={C.white}>
            bla bla...
          </Texto>
        </Tarjeta>
      </g>
      <circle cx={340} cy={960} r={30} fill={C.red} opacity={0.5 + 0.4 * Math.sin(t * 6)} />
      <BucleAbierto t={t} d={T.final} hasta={T.piel} texto="desde cuándo se cree: al final" />
    </Lienzo>
  );
};

// C. Piel y cartílago sin grasa, llena de vasos finos: funciona como radiador
export const Radiador: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = aparece(t, T.calor);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.piel, T.emociones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Oreja x={460} y={1060} s={1.4} rojo={0.5 * calor} venas={aparece(t, T.vasos)} />
        {t >= T.calor &&
          [0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${740 + i * 60} ${1100 - ((t * 80 + i * 50) % 260)} q 20 -30 0 -60 q -20 -30 0 -60`} stroke={C.orange} strokeWidth={8} fill="none" opacity={0.7} />
          ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.piel)}>
          {t < T.vasos ? "piel y cartílago, sin grasa" : t < T.radiadores ? "llena de vasos muy finos" : t < T.calor ? "funciona como un radiador" : "con calor, suelta calor"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.radiadores} x={460} y={1060} tam={120} color={C.orange} />
      <Particulas t={t} d={T.calor} x={800} y={1000} color={C.orange} />
    </>
  );
};

// D. Las emociones: vergüenza, enfado o nervios -> adrenalina -> los vasos se dilatan
export const Emociones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rojo = interpolate(t, [T.dilatan - 0.4, T.dilatan + 1], [0, 1], clamp);
  const ancho = interpolate(t, [T.dilatan - 0.4, T.dilatan + 1], [14, 34], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.emociones, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.adrenalina ? (
          <g>
            {["😳", "😠", "😬"].map((e, i) => (
              <text key={e} x={240 + i * 300} y={1120} fontSize={170} textAnchor="middle" opacity={aparece(t, T.verguenza + i * 0.6)}>
                {e}
              </text>
            ))}
          </g>
        ) : t < T.dilatan ? (
          <g opacity={aparece(t, T.adrenalina)}>
            <circle cx={540} cy={1060} r={200} fill="none" stroke={C.yellow} strokeWidth={8} />
            <Texto x={540} y={1080} size={70} color={C.yellow}>
              ADRENALINA
            </Texto>
          </g>
        ) : (
          <g>
            <rect x={140} y={1020 - ancho / 2} width={800} height={ancho} rx={ancho / 2} fill="#C8303A" />
            <Oreja x={540} y={1060} s={1.1} rojo={rojo} venas={rojo} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.emociones)}>
          {t < T.adrenalina ? "también reaccionan a emociones" : t < T.dilatan ? "tu cuerpo libera adrenalina" : t < T.pillan ? "los vasos se dilatan" : "justo cuando te pillan"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.adrenalina} x={540} y={1060} tam={140} color={C.yellow} />
      <Onda t={t} d={T.dilatan} x={540} y={1060} r={300} color={C.red} />
    </>
  );
};

// E. ¿Y el dicho? Ya lo escribió el romano Plinio hace casi 2000 años
export const Dicho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.plinio - 0.4)}>
          <rect x={260} y={780} width={560} height={520} rx={20} fill="#E8D8B0" />
          <rect x={230} y={760} width={620} height={50} rx={25} fill="#C8A870" />
          <rect x={230} y={1270} width={620} height={50} rx={25} fill="#C8A870" />
          {Array.from({ length: 7 }, (_, i) => (
            <line key={i} x1={310} y1={860 + i * 56} x2={770 - (i % 3) * 60} y2={860 + i * 56} stroke="#6A5A3A" strokeWidth={8} />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.plinio ? "¿y el dicho?" : "Plinio, hace ~2000 años"}
        </Texto>
        <Tarjeta x={240} y={1380} w={600} h={100} op={aparece(t, T.plinio)}>
          <Texto x={540} y={1446} size={44} color={C.yellow}>
            Roma, siglo I
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.plinio} x={540} y={1040} tam={120} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso te arden las orejas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
