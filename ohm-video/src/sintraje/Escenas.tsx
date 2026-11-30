import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sintraje/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  peliculas: 2.32, // pel
  revientas: 4.22, // revient
  congelas: 5.14, // congel
  final: 6.74, // final
  segundos: 7.76, // segundos
  explotas: 9.72, // explotas
  piel: 10.64, // piel
  hinchas: 11.94, // hinchas
  tampoco: 13.62, // tampoco
  vacio: 15.40, // vac
  calor: 16.92, // calor
  oxigeno: 18.52, // ox
  pulmones: 21.02, // pulmones
  cerebro: 21.80, // cerebro
  tecnico: 25.18, // tecnico
  camara: 26.90, // camara
  recuerdo: 28.46, // recuerdo
  saliva: 29.78, // saliva
  conocimiento: 31.82, // conoc
  salvo: 33.90, // salv
  presion2: 35.26, // presi
  porEso: 36.34, // por
  fin: 38.48, // FIN
};

const PIEL = "#E8B48A";

const Estrellas: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {new Array(30).fill(0).map((_, k) => (
      <circle key={k} cx={(k * 137) % 1080} cy={580 + ((k * 89) % 940)} r={2 + (k % 3)} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t * 2 + k)} />
    ))}
  </g>
);

// Persona flotando (sin traje); hincha 0..1
const Persona: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly hincha?: number }> = ({ x, y, t, s = 1, hincha = 0 }) => (
  <g transform={`translate(${x} ${y + 10 * Math.sin(t)}) rotate(${10 * Math.sin(t * 0.6)}) scale(${s * (1 + 0.06 * hincha)})`}>
    <circle cx={0} cy={-200} r={70} fill={PIEL} />
    <rect x={-80} y={-120} width={160} height={230} rx={50} fill="#3A6AB8" />
    <rect x={-150} y={-110} width={70} height={40} rx={20} fill={PIEL} transform="rotate(-30 -110 -90)" />
    <rect x={80} y={-110} width={70} height={40} rx={20} fill={PIEL} transform="rotate(30 110 -90)" />
    <rect x={-70} y={100} width={55} height={170} rx={26} fill="#2A3A5A" />
    <rect x={15} y={100} width={55} height={170} rx={26} fill="#2A3A5A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Estrellas t={t} />
    <path d="M -100 1560 Q 540 1260 1180 1560 Z" fill="#2A6AC8" opacity={0.8} />
    <Persona x={540} y={1000} t={t} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿explotarías sin traje espacial?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.peliculas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En las películas revientas o te congelas al instante + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rev = aparece(t, T.revientas);
  const hielo = aparece(t, T.congelas);
  return (
    <Lienzo zoom={interpolate(t, [T.peliculas, T.explotas], [1, 1.04])}>
      <rect x={110} y={660} width={860} height={720} rx={20} fill="#0A0A14" stroke="#5A6070" strokeWidth={12} />
      <Estrellas t={t} />
      <Persona x={540} y={1040} t={t} s={0.8} hincha={rev * 3 * (1 - hielo)} />
      {hielo > 0
        ? new Array(10).fill(0).map((_, k) => (
            <path key={k} d={`M ${400 + (k % 5) * 70} ${860 + Math.floor(k / 5) * 260} l 20 -30 l 20 30 l -20 30 Z`} fill="#BFE6FF" opacity={hielo * 0.8} />
          ))
        : null}
      <Texto x={540} y={1450} size={36} color={C.orange} op={rev}>
        cine: revientas... o te congelas
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          ¿cuántos segundos aguantas?: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.explotas], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

// C. No explotas: tu piel te contiene, te hinchas un poco. Tampoco te congelas: sin aire no hay quien robe el calor
export const Piel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tam = aparece(t, T.tampoco);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.explotas, T.oxigeno], [1, 1.04])}>
        <Estrellas t={t} />
        <Persona x={540} y={1020} t={t} hincha={aparece(t, T.hinchas)} />
        <g opacity={1 - tam}>
          <path d="M 540 720 m -230 0 a 230 330 0 1 0 460 0 a 230 330 0 1 0 -460 0" fill="none" stroke="#5AD08A" strokeWidth={6} strokeDasharray="18 12" opacity={aparece(t, T.piel)} transform="translate(0 280)" />
          <Texto x={540} y={600} size={42} color="#5AD08A" op={aparece(t, T.piel)}>
            tu piel te contiene
          </Texto>
          <Texto x={540} y={1470} size={34} color={C.white} op={aparece(t, T.hinchas)}>
            te hinchas un poco, nada más
          </Texto>
        </g>
        <g opacity={tam}>
          {[-1, 1].map((d) =>
            [0, 1].map((k) => <path key={`${d}${k}`} d={`M ${540 + d * (170 + k * 40)} ${930 + k * 70} q ${d * 18} -30 0 -60`} stroke={C.orange} strokeWidth={8} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 3 + k)} />),
          )}
          <Texto x={540} y={600} size={38} color={C.orange}>
            tampoco te congelas de golpe
          </Texto>
          <Texto x={540} y={1470} size={34} color={C.white} op={aparece(t, T.calor)}>
            en el vacío no hay aire que robe calor
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.tampoco} color={C.orange} />
    </>
  );
};

// D. El problema es el oxígeno: sin presión el aire sale de los pulmones y el cerebro se queda sin él
export const Oxigeno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ox = interpolate(t, [T.pulmones, T.tecnico], [1, 0.1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oxigeno, T.tecnico], [1, 1.04])}>
        <g transform="translate(380 1020)">
          <path d="M -20 -180 L -20 -60 Q -150 -140 -170 40 Q -170 180 -60 170 Q -20 160 -20 60 Z" fill="#E87A8A" />
          <path d="M 20 -180 L 20 -60 Q 150 -140 170 40 Q 170 180 60 170 Q 20 160 20 60 Z" fill="#E87A8A" />
          {aparece(t, T.pulmones) > 0
            ? new Array(8).fill(0).map((_, k) => {
                const u = (t * 0.9 + k / 8) % 1;
                return <circle key={k} cx={Math.cos(k) * (60 + 260 * u)} cy={Math.sin(k) * (60 + 260 * u)} r={12} fill="#BFE6FF" opacity={(1 - u) * aparece(t, T.pulmones)} />;
              })
            : null}
        </g>
        <g transform="translate(800 900)" opacity={aparece(t, T.cerebro)}>
          <ellipse cx={0} cy={0} rx={130} ry={100} fill="#E8A0B0" opacity={0.3 + 0.7 * ox} />
          <path d="M -100 0 Q -50 -50 0 0 Q 50 50 100 0" stroke="#B8607A" strokeWidth={6} fill="none" />
          <rect x={-110} y={140} width={220} height={24} rx={12} fill="#2A2440" />
          <rect x={-110} y={140} width={220 * ox} height={24} rx={12} fill={ox > 0.4 ? C.cyan : C.red} />
          <Texto x={0} y={210} size={30} color={C.white}>
            oxígeno
          </Texto>
        </g>
        <Texto x={540} y={620} size={42} color={C.cyan} op={aparece(t, T.oxigeno)}>
          el problema es el oxígeno
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.oxigeno} color={C.cyan} />
    </>
  );
};

// E. 1966: un técnico de la NASA en una cámara de vacío; recuerda la saliva hirviendo; pierde el conocimiento en ~15 s y se salva
export const Nasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const reloj = interpolate(t, [T.saliva, T.conocimiento + 0.8], [0, 15], clamp);
  const salva = aparece(t, T.salvo);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tecnico, T.porEso], [1, 1.04])}>
        <g transform="translate(400 1020)">
          <rect x={-240} y={-330} width={480} height={660} rx={240} fill="#2A2E3A" stroke="#8C92A4" strokeWidth={14} />
          <circle cx={0} cy={-80} r={110} fill="#1A1636" stroke="#8C92A4" strokeWidth={8} />
          <g opacity={aparece(t, T.camara)} transform="scale(0.45) translate(0 -180)">
            <circle cx={0} cy={-120} r={110} fill="#DDE2EA" />
            <circle cx={0} cy={-120} r={80} fill="#5A6E90" />
            <rect x={-120} y={-10} width={240} height={300} rx={60} fill="#DDE2EA" />
          </g>
          {aparece(t, T.saliva) > 0
            ? [0, 1, 2, 3].map((k) => (
                <circle key={k} cx={-30 + k * 20} cy={-60 - ((t * 60 + k * 15) % 50)} r={6} fill="#BFE6FF" opacity={0.8 * (1 - salva)} />
              ))
            : null}
        </g>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.tecnico)}>
          1966 · cámara de vacío de la NASA
        </Texto>
        <g opacity={aparece(t, T.saliva)} transform="translate(820 940)">
          <circle cx={0} cy={0} r={110} fill="#1A1636" stroke={salva > 0.5 ? "#5AD08A" : C.red} strokeWidth={10} />
          <Texto x={0} y={22} size={64} color={salva > 0.5 ? "#5AD08A" : C.red}>
            {`${Math.round(reloj)} s`}
          </Texto>
        </g>
        <Texto x={820} y={1120} size={30} color={C.orange} op={aparece(t, T.saliva) * (1 - salva)}>
          saliva hirviendo
        </Texto>
        <Texto x={540} y={1460} size={38} color="#5AD08A" op={salva}>
          recuperaron la presión: se salvó
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.salvo} color="#5AD08A" />
    </>
  );
};

// F. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
