import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vibracion/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vibración fantasma: 89 % de universitarios en un estudio de 2012 (EE. UU.).
export const T = {
  vibrar: 0.55, // vibrar
  bolsillo: 2.33, // bolsillo
  notificacion: 3.93, // notificación
  final: 5.24, // final
  fantasma: 8.36, // fantasma
  cerebro: 9.46, // cerebro
  piel: 11.49, // piel
  roce: 12.22, // roce
  espasmo: 13.67, // espasmo
  ignora: 15.71, // ignora
  mensajes: 17.02, // mensajes
  cosquilleo: 19.53, // cosquilleo
  importante: 21.05, // importante
  interpretarlo: 22.44, // interpretarlo
  falsa: 24.51, // falsa
  nombre: 26.25, // nombre
  enfermedad: 27.89, // enfermedad
  cambias: 29.42, // cambias
  quitas: 30.98, // quitas
  cuantos: 32.44, // cuántos
  universitarios: 34.33, // universitarios
  nueve: 35.56, // nueve
  eso: 37.13, // eso
  fin: 38.84, // FIN
};

const JEAN = "#3A5A8A";

const Celular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly vib?: number; readonly t: number; readonly op?: number; readonly children?: React.ReactNode }> = ({ x, y, s = 1, vib = 0, t, op = 1, children }) => (
  <g transform={`translate(${x + vib * 6 * Math.sin(t * 60)} ${y}) scale(${s})`} opacity={op}>
    <rect x={-110} y={-210} width={220} height={420} rx={34} fill="#1A1630" stroke="#8C88A8" strokeWidth={8} />
    <rect x={-90} y={-180} width={180} height={340} rx={14} fill="#2A2448" />
    {children}
    {vib > 0
      ? [-1, 1].map((k) => (
          <path key={k} d={`M ${k * 140} -60 q ${k * 20} 30 0 60 q ${k * -20} 30 0 60`} stroke={C.yellow} strokeWidth={8} fill="none" opacity={vib} />
        ))
      : null}
  </g>
);

const Bolsillo: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly vib: number }> = ({ x, y, t, vib }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-300} y={-300} width={600} height={600} rx={30} fill={JEAN} />
    <path d="M -200 -160 Q 0 -60 200 -160 L 200 200 L -200 200 Z" fill="#2E4C78" stroke="#F4C048" strokeWidth={6} strokeDasharray="14 10" />
    <rect x={-80 + vib * 5 * Math.sin(t * 60)} y={-230} width={160} height={150} rx={20} fill="#1A1630" />
    {vib > 0
      ? [-1, 1].map((k) => <path key={k} d={`M ${k * 120} -200 q ${k * 20} 25 0 50`} stroke={C.yellow} strokeWidth={8} fill="none" opacity={vib} />)
      : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Bolsillo x={540} y={1050} t={t} vib={(t * 1.3) % 1 < 0.5 ? 1 : 0} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿sentiste vibrar el celular?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bolsillo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Lo sacas y no hay ninguna notificación + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bolsillo, T.fantasma], [1, 1.05])}>
      <Celular x={540} y={1030} s={1.3} t={t}>
        <Texto x={0} y={-10} size={30} color={C.grey} op={aparece(t, T.notificacion - 0.3)}>
          0 notificaciones
        </Texto>
      </Celular>
      <Texto x={540} y={1400} size={40} color={C.white} op={aparece(t, T.notificacion)}>
        ¿nada?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.fantasma} texto="cuánta gente lo vive: al final" />
    </Lienzo>
  );
};

const Cerebrito: React.FC<{ readonly x: number; readonly y: number; readonly color?: string; readonly op?: number }> = ({ x, y, color = "#E8A0B8", op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <path d="M -130 10 Q -140 -70 -70 -90 Q -20 -120 30 -100 Q 100 -110 130 -50 Q 150 20 110 60 Q 60 100 0 90 Q -80 100 -120 60 Z" fill={color} />
    <path d="M -90 -20 Q -50 -50 -10 -20 Q 30 -50 70 -20 M -90 30 Q -40 10 0 35 Q 40 10 90 30" stroke="#00000030" strokeWidth={8} fill="none" />
  </g>
);

// C. Vibración fantasma: el cerebro recibe señales de la piel (roce, espasmo) y normalmente las ignora
export const Senales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fantasma, T.mensajes], [1, 1.05])}>
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.fantasma - 0.1)}>
          <Texto x={540} y={670} size={46} color={C.yellow}>
            vibración fantasma
          </Texto>
        </Tarjeta>
        <Cerebrito x={540} y={880} color={aparece(t, T.ignora) > 0.5 ? "#8C88A8" : "#E8A0B8"} op={aparece(t, T.cerebro)} />
        {[
          ["roce de la tela", T.roce, 300],
          ["espasmo de un músculo", T.espasmo, 780],
        ].map(([txt, d, x], i) => (
          <g key={i} opacity={aparece(t, d as number)}>
            <Flecha x1={x as number} y1={1250} x2={540 + (i ? 80 : -80)} y2={990} color={C.cyan} grosor={6} />
            <Texto x={x as number} y={1320} size={30} color={C.cyan}>
              {txt as string}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={1440} size={36} color={C.grey} op={aparece(t, T.ignora)}>
          normalmente las ignora
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Si esperas mensajes, aprende que ese cosquilleo es importante y lo interpreta como vibración
export const Aprende: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mensajes, T.falsa], [1, 1.05])}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={aparece(t, T.mensajes + i * 0.15)} transform={`translate(${220 + i * 210} ${680})`}>
            <rect x={-70} y={-45} width={140} height={90} rx={24} fill="#3DD68C" />
            <path d="M -30 45 L -50 75 L 0 45 Z" fill="#3DD68C" />
          </g>
        ))}
        <Cerebrito x={540} y={930} color={aparece(t, T.importante) > 0.5 ? C.yellow : "#E8A0B8"} />
        <Texto x={540} y={1100} size={34} color={C.white} op={aparece(t, T.cosquilleo)}>
          cosquilleo en el bolsillo = importante
        </Texto>
        <Celular x={540} y={1300} s={0.5} t={t} vib={aparece(t, T.interpretarlo)} />
        <Texto x={540} y={1470} size={34} color={C.yellow} op={aparece(t, T.interpretarlo)}>
          lo interpreta como vibración
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.importante} x={540} y={930} tam={80} color={C.yellow} />
    </>
  );
};

// E. Falsa alarma, como oír tu nombre entre el ruido; no es enfermedad; cambia de bolsillo o quita la vibración
export const Falsa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.falsa, T.cuantos], [1, 1.05])}>
      <g opacity={aparece(t, T.falsa)}>
        <circle cx={300} cy={760} r={90} fill={C.red} opacity={0.3 + 0.3 * Math.sin(t * 8)} />
        <Texto x={300} y={790} size={80} color={C.white}>
          !
        </Texto>
        <Texto x={300} y={910} size={30} color={C.red}>
          falsa alarma
        </Texto>
      </g>
      <g opacity={aparece(t, T.nombre - 0.2)}>
        {["bla", "ruido", "bla", "¡TÚ!", "bla"].map((w, i) => (
          <Texto key={i} x={640 + (i % 2) * 160} y={680 + i * 55} size={i === 3 ? 44 : 28} color={i === 3 ? C.yellow : C.grey}>
            {w}
          </Texto>
        ))}
      </g>
      <Visto x={200} y={1100} s={36} op={aparece(t, T.enfermedad)} />
      <Texto x={280} y={1112} size={32} color="#3DFFA6" anchor="start" op={aparece(t, T.enfermedad)}>
        no es una enfermedad
      </Texto>
      <Texto x={540} y={1260} size={32} color={C.white} op={aparece(t, T.cambias)}>
        cambia el celular de bolsillo
      </Texto>
      <Texto x={540} y={1330} size={32} color={C.white} op={aparece(t, T.quitas)}>
        o quita la vibración
      </Texto>
    </Lienzo>
  );
};

// F. ¿Cuántos? En un estudio con universitarios, casi nueve de cada diez
export const Cuantos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuantos, T.eso], [1, 1.06])}>
        <Texto x={540} y={660} size={38} color={C.white} op={aparece(t, T.universitarios - 0.2)}>
          estudio con universitarios
        </Texto>
        {new Array(10).fill(0).map((_, i) => (
          <Persona
            key={i}
            x={200 + (i % 5) * 170}
            y={960 + Math.floor(i / 5) * 330}
            s={0.75}
            color={i < 9 && t > T.nueve + i * 0.06 ? "#C8A040" : "#3B3466"}
            op={aparece(t, T.universitarios)}
          />
        ))}
        <Texto x={540} y={1450} size={48} color={C.yellow} op={aparece(t, T.nueve)}>
          ¡casi 9 de cada 10!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.nueve} x={540} y={1100} r={300} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso sentiste vibrar el celular (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
