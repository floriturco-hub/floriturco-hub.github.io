import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mpemba/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  antes: 1.28, // antes
  absurdo: 2.46, // absurdo
  final: 4.50, // final
  tanzania: 5.84, // Tanzania
  logico: 7.66, // lógico
  fria: 8.78, // fría
  grados: 10.06, // grados
  experimentos: 11.34, // experimentos
  primero: 13.56, // primero
  explicaciones: 14.70, // explicaciones
  evapora: 17.22, // evapora
  gases: 20.28, // gases
  corrientes: 21.50, // corrientes
  siempre: 24.00, // siempre
  discuten: 25.94, // discuten
  estudiante2: 28.22, // estudiante
  erasto: 30.78, // Erasto
  tanzania2: 31.90, // Tanzania
  helado: 34.02, // helado
  congelaba: 34.46, // congelaba
  eso: 35.80, // eso
  fin: 37.54, // FIN
};

const CAL = "#FF6A4A";
const FRI = "#5FC8FF";

// Vaso con agua; hielo = 0..1 cristales; vapor = 0..1
const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color: string; readonly hielo?: number; readonly vapor?: number; readonly t: number; readonly nivel?: number }> = ({
  x, y, s = 1, color, hielo = 0, vapor = 0, t, nivel = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vapor > 0
      ? [0, 1, 2].map((i) => (
          <path key={i} d={`M ${-40 + i * 40} -150 q -16 -30 0 -60 q 16 -30 0 -60`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={vapor * (0.3 + 0.3 * Math.sin(t * 3 + i))} />
        ))
      : null}
    <path d="M -90 -140 L 90 -140 L 74 140 L -74 140 Z" fill="#E9F2FF" opacity={0.25} stroke="#FFFFFF" strokeWidth={4} />
    <path d={`M ${-88 + 16 * (1 - nivel)} ${-120 + 250 * (1 - nivel)} L ${88 - 16 * (1 - nivel)} ${-120 + 250 * (1 - nivel)} L 72 136 L -72 136 Z`} fill={color} opacity={0.75} />
    <g opacity={hielo}>
      <path d={`M ${-88 + 16 * (1 - nivel)} ${-120 + 250 * (1 - nivel)} L ${88 - 16 * (1 - nivel)} ${-120 + 250 * (1 - nivel)} L 72 136 L -72 136 Z`} fill="#E6F7FF" />
      {[-40, 0, 40].map((dx, i) => (
        <path key={i} d={`M ${dx} ${10 + i * 20} l 0 -30 m -14 8 l 28 16 m 0 -16 l -28 16`} stroke="#9FD4FF" strokeWidth={4} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t % 3) / 3;
  return (
    <>
      <rect x={140} y={760} width={800} height={620} rx={30} fill="#1E2A44" stroke="#BFE8FF" strokeWidth={6} />
      <Vaso x={360} y={1120} color={CAL} t={t} vapor={1 - u} hielo={u} />
      <Vaso x={720} y={1120} color={FRI} t={t} hielo={u * 0.6} />
      <Texto x={540} y={680} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿el agua caliente congela antes?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.absurdo], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={FRI} />
    </>
  );
};

// B. Suena absurdo, pero a veces pasa + bucle abierto (el estudiante de Tanzania)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.absurdo, T.logico], [1, 1.05])}>
        <Vaso x={360} y={1060} s={1.3} color={CAL} t={t} vapor={1} />
        <Vaso x={720} y={1060} s={1.3} color={FRI} t={t} />
        <Texto x={540} y={1380} size={44} color={C.white} op={aparece(t, T.absurdo)}>
          ¿absurdo? a veces pasa
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.logico} texto="el estudiante de Tanzania: al final" />
      </Lienzo>
    </>
  );
};

// C. Lo lógico: la fría llega antes a 0 °C; pero en algunos experimentos la caliente se congela primero
export const Logica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sorpresa = aparece(t, T.experimentos);
  const kc = interpolate(t, [T.experimentos, T.primero + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.logico, T.explicaciones], [1, 1.05])}>
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.logico) * (1 - sorpresa)}>
          lo lógico: la fría llega antes a 0 °C
        </Texto>
        <Texto x={540} y={620} size={44} color={C.yellow} op={sorpresa}>
          pero a veces gana la caliente
        </Texto>
        {[["caliente", CAL, kc], ["fría", FRI, kc * 0.7]].map(([n, col, k], i) => (
          <g key={n as string}>
            <Texto x={160} y={800 + i * 220} size={40} color={col as string} anchor="start">
              {n as string}
            </Texto>
            <rect x={160} y={830 + i * 220} width={760} height={50} rx={25} fill="#2A2440" />
            <rect x={160} y={830 + i * 220} width={760 * (k as number)} height={50} rx={25} fill={col as string} />
          </g>
        ))}
        <line x1={920} y1={780} x2={920} y2={1120} stroke="#E6F7FF" strokeWidth={6} strokeDasharray="12 10" opacity={aparece(t, T.grados)} />
        <Texto x={920} y={1180} size={36} color="#E6F7FF" op={aparece(t, T.grados)}>
          hielo
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Explicaciones: se evapora más, tiene menos gases disueltos y forma corrientes
export const Explicaciones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.explicaciones, T.siempre], [1, 1.04])}>
        <Texto x={540} y={600} size={44} color={C.white} op={aparece(t, T.explicaciones)}>
          posibles explicaciones
        </Texto>
        <g opacity={aparece(t, T.evapora)}>
          <Vaso x={220} y={1040} s={0.8} color={CAL} t={t} vapor={1} nivel={0.7} />
          <Texto x={220} y={1240} size={30} color={C.white}>
            se evapora
          </Texto>
        </g>
        <g opacity={aparece(t, T.gases)}>
          <Vaso x={540} y={1040} s={0.8} color={CAL} t={t} />
          <Particulas t={t % 1.2} d={0} x={540} y={1060} n={10} semilla={`gas${Math.floor(t / 1.2)}`} angulo={-90} apertura={40} velocidad={180} gravedad={-60} vida={1} duracion={1} tam={7} colores={["#FFFFFF"]} brillo={false} />
          <Texto x={540} y={1240} size={30} color={C.white}>
            menos gases
          </Texto>
        </g>
        <g opacity={aparece(t, T.corrientes)}>
          <Vaso x={860} y={1040} s={0.8} color={CAL} t={t} />
          <path d={`M 830 1110 Q 800 1040 830 970 M 890 970 Q 920 1040 890 1110`} stroke={FRI} strokeWidth={6} fill="none" strokeDasharray="12 8" strokeDashoffset={-t * 40} />
          <Texto x={860} y={1240} size={30} color={C.white}>
            corrientes
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Pero no siempre pasa: los científicos aún discuten cuándo y por qué
export const Discuten: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.siempre, T.estudiante2], [1, 1.05])}>
        <Persona x={330} y={1260} s={1.1} color={C.purpleLight} op={aparece(t, T.siempre)} />
        <Persona x={750} y={1260} s={1.1} color={C.cyan} op={aparece(t, T.siempre + 0.2)} />
        {[0, 1, 2].map((i) => (
          <Texto key={i} x={420 + i * 120} y={880 + 20 * Math.sin(t * 3 + i)} size={110} color={C.yellow} op={aparece(t, T.discuten + i * 0.15)}>
            ?
          </Texto>
        ))}
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.siempre)}>
          no siempre pasa
        </Texto>
      </Lienzo>
    </>
  );
};

// F. En 1963, Erasto Mpemba, en Tanzania, notó que su mezcla caliente de helado se congelaba antes
export const Mpemba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudiante2, T.eso], [1, 1.05])}>
        <Cifra x={540} y={680} texto="1963" sub="Erasto Mpemba, Tanzania" op={aparece(t, T.estudiante2 + 0.3)} color={C.yellow} w={580} />
        <Persona x={300} y={1300} s={1.1} color="#8A6A4A" op={aparece(t, T.erasto)} />
        <g opacity={aparece(t, T.helado - 0.3)}>
          <path d="M 640 1060 L 840 1060 L 800 1330 L 680 1330 Z" fill="#E9F2FF" opacity={0.3} stroke="#FFFFFF" strokeWidth={4} />
          <path d="M 648 1100 L 832 1100 L 800 1326 L 680 1326 Z" fill="#F6E6C8" />
          <ellipse cx={740} cy={1060} rx={110} ry={70} fill="#F8F0E0" />
          <ellipse cx={700} cy={1030} rx={60} ry={40} fill="#E8A0B8" />
          <Texto x={740} y={980} size={34} color={C.white}>
            helado
          </Texto>
        </g>
        <Flecha x1={740} y1={1380} x2={740} y2={1450} color={FRI} op={aparece(t, T.congelaba)} />
        <Texto x={740} y={1490} size={34} color={FRI} op={aparece(t, T.congelaba)}>
          ¡se congeló antes!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.congelaba} x={840} y={1080} tam={90} color={FRI} />
    </>
  );
};

// G. Cierre: por eso se llama efecto Mpemba (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Tarjeta x={240} y={560} w={600} h={110} op={aparece(t, T.eso + 0.3)}>
          <Texto x={540} y={630} size={48} color={C.yellow}>
            efecto Mpemba
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.eso + 0.3} x={540} y={620} r={260} color={C.yellow} />
    </>
  );
};
