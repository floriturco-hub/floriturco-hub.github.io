import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/elefantesalta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Elefantes: hasta ~6 t, patas columnares y sin tendones elásticos largos; corren hasta
// ~25 km/h sin fase aérea (Hutchinson et al., 2003): delanteras casi trotan, traseras caminan.
export const T = {
  nadar: 3.24, // nadar
  cuatro: 6.84, // cuatro
  final: 8.44, // final
  africano: 11.27, // africano
  seis: 12.51, // seis
  columnas: 14.84, // columnas
  rectos: 16.44, // rectos
  tendones: 19.27, // tendones
  canguro: 22.07, // canguro
  golpe: 25.24, // golpe
  romperles: 26.44, // romperles
  yp: 27.86, // ¿Y
  veinticinco: 29.82, // veinticinco
  pata: 33.09, // pata
  delanteras: 34.40, // delanteras
  traseras: 36.11, // traseras
  eso: 37.85, // eso
  fin: 39.64, // FIN
};

const PIEL = "#8A8A92";
const SABANA = "#D8B868";

// Elefante de perfil; `paso` mueve las patas (fase), `alza` levanta el cuerpo
const Elefante: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly paso?: number; readonly alza?: number; readonly huesos?: number }> = ({
  x, y, s = 1, paso = 0, alza = 0, huesos = 0,
}) => {
  const patas = [-110, -50, 70, 130];
  return (
    <g transform={`translate(${x} ${y - alza}) scale(${s})`}>
      {patas.map((px, i) => {
        const lev = Math.max(0, Math.sin(paso + i * (Math.PI / 2))) * 26;
        return (
          <g key={px}>
            <rect x={px - 26} y={-10 - lev} width={52} height={150} rx={14} fill="#7A7A82" />
            <line x1={px} y1={0 - lev} x2={px} y2={130 - lev} stroke="#F0F0F0" strokeWidth={14} opacity={huesos} strokeLinecap="round" />
          </g>
        );
      })}
      <ellipse cx={0} cy={-60} rx={190} ry={120} fill={PIEL} />
      <circle cx={190} cy={-110} r={80} fill={PIEL} />
      <path d="M 150 -170 Q 80 -120 120 -40 Q 160 -90 150 -170 Z" fill="#7A7A82" />
      <path d="M 250 -90 Q 290 0 260 80" stroke={PIEL} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M 240 -70 Q 280 -40 300 -60" stroke="#F0E8D8" strokeWidth={10} fill="none" />
      <circle cx={215} cy={-130} r={7} fill="#1A1A1A" />
      <path d="M -186 -70 L -220 10" stroke={PIEL} strokeWidth={8} />
    </g>
  );
};

const Sabana: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#E8C890" />
    <rect x={-60} y={1380} width={1200} height={140} fill={SABANA} />
    <path d="M 900 1380 L 900 1100 M 820 1120 Q 900 1060 980 1120" stroke="#5A4A2A" strokeWidth={14} fill="none" />
    <ellipse cx={900} cy={1080} rx={130} ry={36} fill="#5A7A3A" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sabana />
    <Elefante x={460} y={1250} s={1.1} paso={t * 3} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los elefantes no saltan?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nadar], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Nadan, corren y empujan árboles, pero nunca despegan las cuatro patas + bucle abierto (cómo corren sin despegar)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nadar, T.africano], [1, 1.05])}>
      <Sabana />
      <Elefante x={460} y={1250} s={1} />
      <g opacity={aparece(t, T.nadar) * (1 - aparece(t, T.cuatro))}>
        {["nadar", "correr", "empujar árboles"].map((w, i) => (
          <Texto key={w} x={540} y={760 + i * 60} size={38} color="#3A2A1A" op={aparece(t, T.nadar + i * 0.7)}>
            {w}
          </Texto>
        ))}
      </g>
      <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.cuatro)}>
        <Texto x={540} y={826} size={40} color={C.red}>
          nunca despega las 4 patas
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.africano} texto="cómo corren sin despegar: al final" />
    </Lienzo>
  );
};

// C. Elefante africano: hasta 6 t; patas como columnas, con los huesos rectos hacia abajo
export const Columnas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.africano, T.tendones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2030" />
        <Elefante x={460} y={1250} s={1.1} huesos={aparece(t, T.rectos)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.africano)}>
          elefante africano
        </Texto>
        <Cifra x={540} y={830} texto="6 t" op={aparece(t, T.seis)} w={300} />
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.columnas)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            patas como columnas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.rectos} x={400} y={1320} tam={90} color={C.white} />
    </>
  );
};

// D. Sin tendones largos que hagan de resorte (canguro, caballo); y el golpe al caer podría romperles los huesos
export const Resorte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bote = Math.abs(Math.sin(t * 4)) * 140;
  const s = sacudida(t, T.romperles, 18);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tendones, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#E8C890" />
        <rect x={-60} y={1380} width={1200} height={140} fill={SABANA} />
        <g opacity={aparece(t, T.canguro) * (1 - aparece(t, T.golpe))} transform={`translate(780 ${1380 - bote})`}>
          <path d="M 0 0 Q -10 -40 -60 -20 L 30 -10 Z" fill="#B8784A" />
          <ellipse cx={0} cy={-110} rx={46} ry={80} fill="#C8885A" />
          <circle cx={30} cy={-200} r={30} fill="#C8885A" />
          <path d="M -40 -60 Q -120 -20 -150 -100" stroke="#C8885A" strokeWidth={20} fill="none" />
          <path d="M -20 -20 l 0 -60" stroke={C.yellow} strokeWidth={6} strokeDasharray="10 8" />
        </g>
        <g transform={`translate(${s.dx} ${s.dy})`}>
          <Elefante x={340} y={1250} s={0.9} alza={aparece(t, T.golpe) * (1 - aparece(t, T.romperles)) * 60} />
        </g>
        <Cruz x={340} y={900} s={70} op={aparece(t, T.tendones) * (1 - aparece(t, T.canguro))} />
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.tendones)}>
          sin tendones resorte
        </Texto>
        <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.romperles)}>
          <Texto x={540} y={826} size={40} color={C.red}>
            el golpe rompería sus huesos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.romperles} x={340} y={1380} r={260} color={C.red} />
    </>
  );
};

// E. ¿Y cómo corren? Hasta 25 km/h, siempre con al menos una pata en el suelo: delanteras casi trotan, traseras caminan
export const Corre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Sabana />
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={((-t * 500 + i * 260) % 1300) + 1300 * (((-t * 500 + i * 260) % 1300) < -60 ? 1 : 0)} y1={1430 + (i % 2) * 30} x2={((-t * 500 + i * 260) % 1300) + 60 + 1300 * (((-t * 500 + i * 260) % 1300) < -60 ? 1 : 0)} y2={1430 + (i % 2) * 30} stroke="#A88848" strokeWidth={6} />
        ))}
        <Elefante x={460} y={1250} s={1} paso={t * 9} />
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.yp)}>
          ¿y cómo corren?
        </Texto>
        <Cifra x={540} y={830} texto="25 km/h" op={aparece(t, T.veinticinco)} w={460} />
        <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.pata)}>
          <Texto x={540} y={1466} size={38} color={C.yellow}>
            siempre una pata en el suelo
          </Texto>
        </Tarjeta>
        <Texto x={640} y={1040} size={34} color={C.cyan} op={aparece(t, T.delanteras)}>
          delanteras: trote
        </Texto>
        <Texto x={300} y={1040} size={34} color={C.orange} op={aparece(t, T.traseras)}>
          traseras: paso
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.pata} x={400} y={1380} tam={80} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso los elefantes no saltan (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
