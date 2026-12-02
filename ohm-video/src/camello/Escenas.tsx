import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/camello/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  agua: 0.98, // agua
  mucha: 1.74, // Mucha
  joroba: 3.98, // joroba
  final: 4.90, // final
  trago: 6.92, // trago
  grasa: 8.50, // grasa
  kilos: 10.30, // kilos
  lugar: 12.70, // lugar
  refresca: 14.36, // refresca
  desierto: 15.72, // desierto
  comida: 17.22, // comida
  grasa2: 18.96, // grasa
  encoge: 20.32, // encoge
  lado: 21.74, // lado
  ahorra: 22.90, // ahorra
  rinones: 24.44, // riñones
  suda: 26.88, // suda
  temperatura: 27.54, // temperatura
  cuanta: 30.48, // cuánta
  litros: 32.24, // litros
  minutos: 33.34, // minutos
  la2: 34.18, // La
  fin: 35.76, // FIN
};

const PELO = "#C89A5A";
const GRASA = "#F2D27A";

// Camello de perfil; joroba: tamaño 0..1; caida: inclina la joroba; corte: muestra el interior
const Camello: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly joroba?: number; readonly caida?: number; readonly corte?: number; readonly agua?: number; readonly paso?: number }> = ({
  x, y, s = 1, joroba = 1, caida = 0, corte = 0, agua = 0, paso = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={220} ry={16} fill="#000" opacity={0.25} />
    {[-140, -90, 90, 140].map((dx, i) => (
      <rect key={dx} x={dx - 14} y={40 + (i % 2 ? paso : -paso) * 6} width={28} height={210} rx={10} fill={PELO} />
    ))}
    <ellipse cx={0} cy={20} rx={190} ry={80} fill={PELO} />
    <g transform={`rotate(${caida * 35} 0 -40)`}>
      <path d={`M -110 -30 Q 0 ${-30 - 190 * joroba} 110 -30 Z`} fill={PELO} />
      <path d={`M -90 -30 Q 0 ${-30 - 160 * joroba} 90 -30 Z`} fill={agua > 0 ? "#5FC8FF" : GRASA} opacity={corte} />
    </g>
    <path d="M 170 -10 Q 240 -60 240 -160 L 280 -170 Q 300 -60 210 30 Z" fill={PELO} />
    <ellipse cx={290} cy={-170} rx={60} ry={34} fill={PELO} />
    <circle cx={300} cy={-182} r={7} fill="#1A1A1A" />
    <path d="M -190 0 Q -230 40 -220 100" stroke={PELO} strokeWidth={10} fill="none" />
  </g>
);

const Desierto: React.FC<{ readonly calor?: number; readonly t?: number }> = ({ calor = 0, t = 0 }) => (
  <g>
    <path d="M -60 1360 Q 300 1300 600 1350 Q 900 1400 1140 1340 L 1140 1520 L -60 1520 Z" fill="#D8A860" />
    {calor > 0
      ? [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${200 + i * 220} 1300 q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#FFB04A" strokeWidth={6} fill="none" opacity={calor * (0.3 + 0.3 * Math.sin(t * 4 + i))} />
        ))
      : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Desierto />
    <Camello x={460} y={1100} s={1.2} paso={Math.sin(t * 5)} />
    <path d="M 860 760 C 820 820 820 870 860 880 C 900 870 900 820 860 760 Z" fill="#5FC8FF" />
    <Texto x={860} y={1000} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la joroba guarda agua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mucha], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#5FC8FF" />
    </>
  );
};

// B. Mucha gente cree que lleva agua en la joroba + bucle abierto (cuánta agua bebe de un trago)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mucha, T.grasa], [1, 1.05])}>
        <Desierto />
        <Camello x={480} y={1100} s={1.3} corte={aparece(t, T.joroba)} agua={1} />
        <Texto x={480} y={700} size={40} color="#5FC8FF" op={aparece(t, T.joroba)}>
          «¿agua en la joroba?»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.grasa} texto="cuánta agua bebe de un trago: al final" />
      </Lienzo>
    </>
  );
};

// C. La joroba es grasa (hasta 35 kg); al guardarla en un solo lugar, el resto del cuerpo se refresca mejor
export const Grasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grasa, T.comida], [1, 1.05])}>
        <Desierto calor={aparece(t, T.desierto)} t={t} />
        <Camello x={480} y={1100} s={1.3} corte={1} />
        <Cifra x={540} y={680} texto="35 kg" sub="de grasa, como máximo" op={aparece(t, T.kilos - 0.3)} color={GRASA} w={460} />
        <Texto x={480} y={1440} size={36} color={C.cyan} op={aparece(t, T.refresca)}>
          el resto del cuerpo se refresca mejor
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.grasa} x={480} y={860} tam={100} color={GRASA} />
    </>
  );
};

// D. Sin comida usa esa grasa: la joroba se encoge y se cae hacia un lado
export const Encoge: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.encoge - 0.2, T.lado + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.comida, T.ahorra], [1, 1.05])}>
        <Desierto />
        <Camello x={480} y={1100} s={1.3} joroba={1 - 0.55 * k} caida={k} corte={0.4} />
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.comida)}>
          sin comida, usa la grasa
        </Texto>
        <Texto x={540} y={720} size={36} color={GRASA} op={aparece(t, T.encoge)}>
          la joroba se encoge y se cae
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El agua la ahorra: riñones que concentran la orina, casi no suda y aguanta subir de temperatura
export const Ahorra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ahorra, T.cuanta], [1, 1.04])}>
        <Texto x={540} y={620} size={44} color="#5FC8FF" op={aparece(t, T.ahorra)}>
          ahorra agua así:
        </Texto>
        <g opacity={aparece(t, T.rinones)}>
          <Tarjeta x={140} y={720} w={800} h={170} />
          <path d="M 250 760 Q 200 800 230 850 Q 260 880 290 840 Q 300 800 250 760 Z" fill="#C85A5A" />
          <Texto x={360} y={820} size={38} color={C.white} anchor="start">
            riñones muy eficientes
          </Texto>
        </g>
        <g opacity={aparece(t, T.suda)}>
          <Tarjeta x={140} y={920} w={800} h={170} />
          <path d="M 250 960 C 220 1010 220 1040 250 1050 C 280 1040 280 1010 250 960 Z" fill="#5FC8FF" />
          <Cruz x={250} y={1010} s={40} />
          <Texto x={360} y={1020} size={38} color={C.white} anchor="start">
            casi no suda
          </Texto>
        </g>
        <g opacity={aparece(t, T.temperatura)}>
          <Tarjeta x={140} y={1120} w={800} h={170} />
          <rect x={240} y={1150} width={20} height={90} rx={10} fill="#E9EEF5" />
          <circle cx={250} cy={1250} r={22} fill={C.red} />
          <Texto x={360} y={1220} size={38} color={C.white} anchor="start">
            su temperatura sube sin problema
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. ¿Cuánta bebe? Más de 100 litros en unos 10 minutos
export const Bebe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const l = Math.round(interpolate(t, [T.cuanta, T.litros + 0.6], [0, 100], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanta, T.la2], [1, 1.06])}>
        <Camello x={360} y={1120} s={0.9} />
        <g transform="translate(760 1180)">
          <path d="M -150 -160 L 150 -160 L 120 160 L -120 160 Z" fill="#8A90A4" />
          <path d={`M ${-148 + 30 * (1 - l / 100)} ${-150 + 300 * (l / 100)} L ${148 - 30 * (1 - l / 100)} ${-150 + 300 * (l / 100)} L 120 156 L -120 156 Z`} fill="#3A8FD8" opacity={0.85} />
        </g>
        <Cifra x={540} y={700} texto={`${l} L`} op={aparece(t, T.cuanta)} color="#5FC8FF" w={380} />
        <Reloj x={880} y={860} r={70} frac={interpolate(t, [T.cuanta, T.minutos], [0, 0.17], clamp)} color={C.yellow} op={aparece(t, T.minutos - 0.4)} />
        <Texto x={760} y={1440} size={38} color={C.yellow} op={aparece(t, T.minutos)}>
          en unos 10 minutos
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.litros} x={540} y={1060} n={30} semilla="beb" velocidad={260} gravedad={400} vida={0.9} duracion={0.4} colores={["#5FC8FF", "#FFFFFF"]} />
      <Onda t={t} d={T.minutos} x={760} y={1180} r={220} color="#5FC8FF" />
    </>
  );
};

// G. Cierre: la joroba no guarda agua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.la2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={860} y={830} s={70} op={aparece(t, T.la2 + 0.6)} />
    </Lienzo>
  );
};
