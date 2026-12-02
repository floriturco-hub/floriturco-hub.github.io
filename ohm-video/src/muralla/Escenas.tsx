import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/muralla/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Yang Liwei (2003).
export const T = {
  espacio: 1.26, // espacio
  datos: 2.70, // datos
  final: 4.42, // final
  astronauta: 6.10, // astronauta
  gran: 7.70, // Gran
  miles: 8.52, // miles
  largo: 9.74, // largo
  ancho: 11.78, // ancho
  color: 13.36, // color
  rodea: 14.46, // rodea
  estacion: 15.56, // estación
  altura: 18.08, // altura
  estrecho: 19.16, // estrecho
  vista: 21.68, // vista
  cambio: 22.52, // cambio
  autopistas: 23.18, // autopistas
  aeropuertos: 24.14, // aeropuertos
  noche: 26.16, // noche
  astronauta2: 28.26, // astronauta
  yang: 30.14, // Yang
  primer2: 31.16, // primer
  busco: 33.04, // buscó
  vio: 34.00, // vio
  la2: 34.58, // La
  fin: 36.44, // FIN
};

const TIERRA = "#8A7A5A";

// Muralla serpenteando sobre montañas (ancho visible 0..1)
const Muralla: React.FC<{ readonly visible?: number; readonly grosor?: number }> = ({ visible = 1, grosor = 18 }) => (
  <g opacity={visible}>
    <path d="M -40 1180 C 120 1080 220 1240 380 1130 C 520 1040 620 1200 780 1110 C 900 1040 1000 1150 1140 1080" fill="none" stroke="#B8A880" strokeWidth={grosor} strokeLinecap="round" />
    {[60, 300, 560, 820, 1040].map((x, i) => (
      <rect key={x} x={x - grosor} y={1110 + (i % 2 ? 30 : -10) - grosor * 1.6} width={grosor * 2} height={grosor * 2} fill="#B8A880" />
    ))}
  </g>
);

const Montes: React.FC = () => (
  <g>
    <rect x={-60} y={900} width={1200} height={620} fill={TIERRA} />
    <path d="M -60 1000 L 120 860 L 260 980 L 420 840 L 600 990 L 760 860 L 900 970 L 1140 850 L 1140 1100 L -60 1100 Z" fill="#7A6A4A" />
  </g>
);

const Planeta: React.FC<{ readonly t: number; readonly noche?: number }> = ({ t, noche = 0 }) => (
  <g>
    <circle cx={540} cy={1700} r={900} fill={noche > 0.5 ? "#0E1A3A" : "#2F7FE0"} />
    <ellipse cx={380} cy={1100} rx={260} ry={90} fill={noche > 0.5 ? "#1A2A2A" : "#3DBE6A"} opacity={0.9} />
    <ellipse cx={760} cy={1180} rx={220} ry={80} fill={noche > 0.5 ? "#1A2A2A" : "#C8A86A"} opacity={0.9} />
    {noche > 0
      ? new Array(40).fill(0).map((_, i) => (
          <circle key={i} cx={200 + random(`lx${i}`) * 700} cy={1020 + random(`ly${i}`) * 260} r={3 + random(`lr${i}`) * 6} fill="#F8C848" opacity={noche * (0.5 + 0.5 * Math.sin(t * 2 + i))} filter="url(#brillo)" />
        ))
      : null}
  </g>
);

const Estacion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-20} y={-20} width={40} height={40} fill="#E9EEF5" />
    <rect x={-160} y={-14} width={120} height={28} fill="#3A6AA8" />
    <rect x={40} y={-14} width={120} height={28} fill="#3A6AA8" />
    <rect x={-6} y={-60} width={12} height={120} fill="#C8CED8" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Planeta t={t} />
    <Estacion x={540 + 200 * Math.sin(t * 0.4)} y={680} s={1.1} />
    <Texto x={860} y={860} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la Muralla se ve desde el espacio?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.datos], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Uno de los datos más repetidos + bucle abierto (lo que dijo el primer astronauta chino)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.datos, T.gran], [1, 1.05])}>
        <Montes />
        <Muralla />
        <Persona x={540} y={820} s={0.8} color="#E9EEF5" op={aparece(t, T.astronauta)} />
        <BucleAbierto t={t} d={T.final} hasta={T.gran} texto="lo que dijo el primer astronauta chino: al final" />
      </Lienzo>
    </>
  );
};

// C. Miles de kilómetros de largo, solo unos 6 m de ancho, y del color del terreno
export const Medidas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gran, T.estacion], [1, 1.05])}>
        <Montes />
        <Muralla />
        <Cifra x={540} y={680} texto="miles de km" sub="de largo" op={aparece(t, T.largo - 0.3) * (1 - aparece(t, T.ancho - 0.3))} color={C.yellow} w={560} />
        <Cifra x={540} y={680} texto="~6 m" sub="de ancho" op={aparece(t, T.ancho - 0.3)} color={C.red} w={360} />
        <Texto x={540} y={1400} size={38} color={C.white} op={aparece(t, T.color)}>
          casi del mismo color que el terreno
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Desde la Estación Espacial, a 400 km, algo tan estrecho y del color del suelo se pierde a simple vista
export const Orbita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lejos = interpolate(t, [T.altura, T.vista + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estacion, T.cambio], [1, 1.04])}>
        <g transform={`translate(540 1150) scale(${1 - 0.8 * lejos}) translate(-540 -1150)`}>
          <Montes />
          <Muralla visible={1 - lejos} grosor={18} />
        </g>
        <Estacion x={540} y={680} s={1.2} />
        <line x1={540} y1={740} x2={540} y2={1060} stroke={C.cyan} strokeWidth={4} strokeDasharray="12 10" opacity={aparece(t, T.altura)} />
        <Texto x={700} y={900} size={44} color={C.cyan} op={aparece(t, T.altura)} anchor="start">
          400 km
        </Texto>
        <Texto x={540} y={1440} size={38} color={C.white} op={aparece(t, T.vista)}>
          se pierde a simple vista
        </Texto>
      </Lienzo>
    </>
  );
};

// E. En cambio, autopistas, aeropuertos y ciudades iluminadas de noche se ven mucho mejor
export const Visible: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cambio, T.astronauta2], [1, 1.05])}>
        <Planeta t={t} noche={aparece(t, T.noche - 0.3)} />
        <g opacity={aparece(t, T.autopistas)}>
          <path d="M 160 1260 Q 400 1120 640 1200 Q 860 1260 1000 1120" stroke="#F8C848" strokeWidth={8} fill="none" filter="url(#brillo)" />
        </g>
        <g opacity={aparece(t, T.aeropuertos)}>
          <rect x={700} y={1060} width={160} height={30} fill="#C8CED8" transform="rotate(-20 780 1075)" />
          <rect x={720} y={1110} width={140} height={24} fill="#C8CED8" transform="rotate(15 790 1122)" />
        </g>
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.cambio)}>
          esto sí se ve mejor:
        </Texto>
        <Texto x={540} y={780} size={34} color={C.yellow} op={aparece(t, T.noche)}>
          ciudades iluminadas de noche
        </Texto>
      </Lienzo>
    </>
  );
};

// F. En 2003, Yang Liwei, el primer astronauta de China, dijo que la buscó y no la vio
export const Yang: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.astronauta2, T.la2], [1, 1.05])}>
        <Cifra x={540} y={700} texto="2003" sub="Yang Liwei, primer astronauta de China" op={aparece(t, T.astronauta2 + 0.2)} color={C.yellow} w={760} />
        <g transform="translate(540 1080)" opacity={aparece(t, T.yang)}>
          <path d="M -120 120 Q -140 -60 0 -120 Q 140 -60 120 120 Z" fill="#E9EEF5" />
          <circle cx={0} cy={-10} r={60} fill="#3A6AA8" />
          <circle cx={-20} cy={-30} r={14} fill="#BFE8FF" opacity={0.7} />
        </g>
        <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.busco)}>
          «la busqué...»
        </Texto>
        <Texto x={540} y={1380} size={44} color={C.red} op={aparece(t, T.vio)}>
          «...y no la vi»
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.vio} x={540} y={1080} r={240} color={C.red} />
    </>
  );
};

// G. Cierre: la Muralla no se ve desde el espacio (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.la2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Cruz x={860} y={820} s={70} op={aparece(t, T.la2 + 0.6)} />
      </Lienzo>
      <Destello t={t} d={T.la2 + 0.6} x={900} y={780} tam={80} color={C.red} />
    </>
  );
};
