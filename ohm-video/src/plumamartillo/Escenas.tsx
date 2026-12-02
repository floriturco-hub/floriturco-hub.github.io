import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/plumamartillo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Apolo 15 (2 de agosto de 1971): David Scott y la pluma de halcón; principio de equivalencia (Galileo).
export const T = {
  luna: 0.98, // Luna
  martillo: 2.22, // martillo
  pluma: 2.91, // pluma
  gana: 5.38, // gana
  final: 6.62, // final
  tierra: 9.16, // Tierra
  aire: 11.20, // aire
  liviana: 12.65, // liviana
  cuatrocientos: 13.64, // cuatrocientos
  galileo: 14.69, // Galileo
  igual: 17.31, // igual
  pesado: 18.40, // pesado
  fuerza: 19.53, // fuerza
  moverlo: 21.82, // moverlo
  compensan: 23.38, // compensan
  juntos: 27.42, // juntos
  luna2: 28.51, // Luna
  video2: 30.47, // video
  y1971: 31.34, // 1971
  apolo: 33.38, // Apolo
  scott: 35.34, // Scott
  halcon: 37.53, // halcón
  tiempo2: 40.36, // tiempo
  eso: 41.05, // Eso
  fin: 42.69, // FIN
};

const Martillo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-10} width={16} height={130} rx={6} fill="#8A5A30" />
    <rect x={-50} y={-40} width={100} height={36} rx={6} fill="#8C88A8" />
  </g>
);

const Pluma: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 -80 Q 40 -20 10 80 L -10 80 Q -40 -20 0 -80 Z" fill="#E8D8B8" />
    <line x1={0} y1={-80} x2={0} y2={110} stroke="#8A6A4A" strokeWidth={4} />
  </g>
);

const SueloLuna: React.FC = () => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
    <path d="M -60 1300 Q 540 1240 1140 1300 L 1140 1520 L -60 1520 Z" fill="#B8B8C0" />
    <circle cx={260} cy={1380} r={40} fill="#9A9AA8" />
    <circle cx={840} cy={1420} r={60} fill="#9A9AA8" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t * 0.4) % 1;
  return (
    <>
      <SueloLuna />
      <Martillo x={420} y={760 + 440 * u} s={1.2} />
      <Pluma x={660} y={780 + 440 * u} s={1.2} />
      <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿qué cae antes en la Luna?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.martillo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#E8D8B8" />
    </>
  );
};

// B. Aquí, si sueltas un martillo y una pluma, el martillo gana por mucho + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.pluma, T.gana + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.martillo, T.tierra], [1, 1.05])}>
      <rect x={-60} y={1300} width={1200} height={220} fill="#5A8A4A" />
      <Martillo x={400} y={760 + 480 * k} s={1.1} />
      <Pluma x={680} y={760 + 160 * k + 20 * Math.sin(t * 3)} s={1.1} r={20 * Math.sin(t * 2)} />
      <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.gana)}>
        aquí gana el martillo
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.tierra} texto="el video del astronauta que lo probó: al final" />
    </Lienzo>
  );
};

// C. En la Tierra la pluma cae lento porque el aire la frena, no por ser liviana
export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tierra, T.cuatrocientos], [1, 1.05])}>
      <Pluma x={540} y={980 + 20 * Math.sin(t * 2)} s={2} r={15 * Math.sin(t * 2)} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Flecha key={i} x1={380 + i * 80} y1={1300} x2={380 + i * 80} y2={1180} color="#BFE8FF" grosor={6} op={aparece(t, T.aire)} />
      ))}
      <Texto x={540} y={700} size={36} color="#BFE8FF" op={aparece(t, T.aire)}>
        el aire la frena
      </Texto>
      <Texto x={540} y={1420} size={32} color={C.grey} op={aparece(t, T.liviana)}>
        no por ser liviana
      </Texto>
    </Lienzo>
  );
};

// D. Hace 400 años, Galileo propuso que sin aire todo caería igual
export const Galileo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuatrocientos, T.pesado], [1, 1.05])}>
        <Persona x={300} y={1200} s={1.2} color="#7A4A3A" op={aparece(t, T.galileo - 0.2)} />
        <Tarjeta x={460} y={760} w={480} h={110} op={aparece(t, T.galileo - 0.1)}>
          <Texto x={700} y={830} size={48} color={C.yellow}>
            Galileo
          </Texto>
        </Tarjeta>
        <Texto x={700} y={940} size={30} color={C.white} op={aparece(t, T.cuatrocientos)}>
          hace 400 años
        </Texto>
        <Texto x={700} y={1100} size={34} color={C.cyan} op={aparece(t, T.igual)}>
          sin aire, todo cae igual
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.igual} x={700} y={1090} tam={60} color={C.cyan} />
    </>
  );
};

// E. Lo pesado recibe más fuerza, pero cuesta más moverlo: se compensa; sin aire, caen juntos
export const Compensan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pesado, T.luna2], [1, 1.05])}>
      <Martillo x={300} y={860} s={1.4} />
      <Flecha x1={300} y1={1060} x2={300} y2={1300} color={C.red} grosor={14} op={aparece(t, T.fuerza)} />
      <Texto x={300} y={1360} size={28} color={C.red} op={aparece(t, T.fuerza)}>
        más fuerza
      </Texto>
      <Texto x={300} y={1420} size={28} color={C.white} op={aparece(t, T.moverlo)}>
        y cuesta más moverlo
      </Texto>
      <Pluma x={780} y={880} s={1.4} />
      <Flecha x1={780} y1={1060} x2={780} y2={1130} color={C.red} grosor={6} op={aparece(t, T.fuerza)} />
      <Texto x={540} y={720} size={40} color={C.yellow} op={aparece(t, T.compensan)}>
        = se compensa
      </Texto>
    </Lienzo>
  );
};

// F. En la Luna casi no hay aire. 1971, Apolo 15: David Scott soltó un martillo y una pluma de halcón; tocaron el suelo a la vez
export const Apolo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.halcon, T.tiempo2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luna2, T.eso], [1, 1.06])}>
        <SueloLuna />
        <Cifra x={540} y={720} texto="1971" sub="Apolo 15, David Scott" op={aparece(t, T.y1971 - 0.2)} w={520} />
        <Persona x={200} y={1300} s={1.1} color="#E8E8F0" op={aparece(t, T.scott - 0.2)} />
        <Martillo x={420} y={900 + 360 * cae * cae} s={1} />
        <Pluma x={640} y={920 + 360 * cae * cae} s={1} />
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.tiempo2)}>
          ¡al mismo tiempo!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.tiempo2} x={530} y={1290} r={200} color={C.yellow} />
    </>
  );
};

// G. Cierre: eso cae antes en la Luna (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
