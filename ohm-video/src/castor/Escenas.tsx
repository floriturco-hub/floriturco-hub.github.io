import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/castor/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Castóreo: uso mínimo como saborizante (FEMA; unos cientos de kg/año en EE. UU.).
export const T = {
  helado: 0.00, // tu helado
  circula: 1.78, // Circula
  vainilla: 3.26, // vainilla
  trasero: 4.24, // trasero
  final: 5.94, // final
  castoreo: 8.32, // castóreo
  glandulas: 11.32, // glándulas
  huele: 13.62, // huele
  perfumes: 16.04, // perfumes
  saborizantes: 18.20, // saborizantes
  sacarlo: 19.50, // sacarlo
  atrapar: 21.76, // atrapar
  carisimo: 23.16, // carísimo
  vainilla2: 24.36, // vainilla
  orquidea: 26.36, // orquídea
  laboratorio: 29.40, // laboratorio
  barata: 30.62, // barata
  cuanto: 31.52, // cuánto
  kilos: 35.80, // kilos
  tu: 36.78, // Tu
  fin: 39.26, // FIN
};

const CAFE = "#8A5A34";
const CREMA = "#F6E7B8";

const Helado: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -80 0 L 0 220 L 80 0 Z" fill="#D9A15A" />
    <path d="M -60 20 L 40 160 M -20 10 L 60 120 M 60 20 L -30 160 M 20 10 L -55 110" stroke="#B07A3A" strokeWidth={6} />
    <circle cx={0} cy={-50} r={90} fill={CREMA} />
    <circle cx={-50} cy={-10} r={45} fill={CREMA} />
    <circle cx={50} cy={-10} r={45} fill={CREMA} />
    <circle cx={-20} cy={-80} r={8} fill="#3A2A1A" />
    <circle cx={25} cy={-60} r={7} fill="#3A2A1A" />
  </g>
);

const Castor: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number; readonly glow?: number }> = ({ x, y, s = 1, op = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={210} cy={40} rx={120} ry={45} fill="#4A3424" transform="rotate(-12 210 40)" />
    <path d="M 120 20 L 300 0 M 130 50 L 300 30 M 180 -10 L 200 80 M 240 -15 L 250 75" stroke="#3A2618" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={170} ry={110} fill={CAFE} />
    <circle cx={-150} cy={-60} r={80} fill={CAFE} />
    <circle cx={-195} cy={-85} r={10} fill="#1A1008" />
    <ellipse cx={-225} cy={-45} rx={20} ry={14} fill="#2A1A10" />
    <rect x={-215} y={-25} width={14} height={22} fill="#F4F0E0" />
    <rect x={-199} y={-25} width={14} height={22} fill="#F4F0E0" />
    <circle cx={-120} cy={-130} r={18} fill="#6A4424" />
    <circle cx={120} cy={40} r={26} fill={C.yellow} opacity={glow} filter="url(#brillo)" />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Helado x={380} y={980} />
    <Castor x={720} y={1260} s={0.85} />
    <Texto x={860} y={820} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tu helado viene de un castor?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.circula], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={CREMA} />
    </>
  );
};

// B. El rumor de internet: la vainilla sale del trasero de un castor + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.circula, T.castoreo], [1, 1.05])}>
      <g opacity={aparece(t, T.circula)}>
        <rect x={300} y={600} width={480} height={820} rx={50} fill="#1A1630" stroke="#5A5288" strokeWidth={8} />
        <rect x={330} y={650} width={420} height={60} rx={14} fill="#2A2448" />
        <Texto x={540} y={692} size={30} color={C.red}>
          ¡VIRAL!
        </Texto>
        <Helado x={440} y={860} s={0.55} op={aparece(t, T.vainilla)} />
        <Castor x={600} y={1150} s={0.55} op={aparece(t, T.trasero - 0.2)} />
        <Texto x={540} y={1360} size={30} color={C.white} op={aparece(t, T.trasero)}>
          «la vainilla sale del castor»
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.castoreo} texto="cuánto se usa de verdad: al final" />
    </Lienzo>
  );
};

// C. El castóreo existe: glándulas cerca de la cola; huele a vainilla y a cuero
export const Castoreo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.castoreo, T.perfumes], [1, 1.06])}>
        <Castor x={500} y={1050} s={1.15} glow={aparece(t, T.glandulas)} />
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.castoreo - 0.1)}>
          <Texto x={540} y={670} size={52} color={C.yellow}>
            castóreo
          </Texto>
        </Tarjeta>
        <Texto x={680} y={1250} size={30} color={C.yellow} op={aparece(t, T.glandulas)}>
          glándulas junto a la cola
        </Texto>
        <g opacity={aparece(t, T.huele)}>
          <Texto x={330} y={1430} size={36} color={CREMA}>
            vainilla
          </Texto>
          <Texto x={540} y={1430} size={36} color={C.white}>
            +
          </Texto>
          <Texto x={740} y={1430} size={36} color="#C08A5A">
            cuero
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.glandulas} x={638} y={1096} tam={70} color={C.yellow} />
    </>
  );
};

const Frasco: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly op?: number; readonly txt: string }> = ({ x, y, color, op = 1, txt }) => (
  <g opacity={op}>
    <rect x={x - 25} y={y - 190} width={50} height={40} rx={8} fill="#C8C4D8" />
    <rect x={x - 90} y={y - 150} width={180} height={220} rx={30} fill={color} opacity={0.85} />
    <rect x={x - 70} y={y - 90} width={140} height={60} rx={10} fill="#FFFFFF" opacity={0.9} />
    <Texto x={x} y={y - 50} size={24} color="#1A1630">
      {txt}
    </Texto>
  </g>
);

// D. Se usó en perfumes y, hace décadas, en algunos saborizantes
export const Usos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.perfumes, T.sacarlo], [1, 1.05])}>
      <Frasco x={330} y={1100} color="#C88AE8" txt="perfume" op={aparece(t, T.perfumes - 0.1)} />
      <Frasco x={750} y={1100} color="#E8C46A" txt="sabor" op={aparece(t, T.saborizantes - 0.1)} />
      <Texto x={750} y={1260} size={30} color={C.grey} op={aparece(t, T.saborizantes)}>
        hace décadas
      </Texto>
      <Castor x={560} y={760} s={0.45} />
    </Lienzo>
  );
};

// E. Sacarlo es dificilísimo: hay que atrapar castores y sale carísimo
export const Caro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.carisimo - 0.2, T.carisimo + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sacarlo, T.vainilla2], [1, 1.05])}>
        <Castor x={420} y={1000} s={0.8} op={aparece(t, T.sacarlo - 0.1)} />
        <g opacity={aparece(t, T.atrapar)}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1={200 + i * 80} y1={780} x2={200 + i * 80} y2={1180} stroke="#9A96B0" strokeWidth={10} />
          ))}
          <rect x={180} y={770} width={520} height={20} fill="#9A96B0" />
          <rect x={180} y={1170} width={520} height={20} fill="#9A96B0" />
        </g>
        <g opacity={aparece(t, T.carisimo - 0.1)}>
          <Texto x={840} y={1200 - 300 * sube} size={110} color={C.yellow}>
            $$$
          </Texto>
        </g>
        <Texto x={540} y={1380} size={40} color={C.white} op={aparece(t, T.carisimo)}>
          dificilísimo y carísimo
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.carisimo} x={840} y={1000} n={16} semilla="cs" velocidad={260} gravedad={300} vida={0.9} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// F. La vainilla viene de una orquídea o, casi siempre, de vainillina de laboratorio
export const Vainilla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.vainilla2, T.cuanto], [1, 1.05])}>
      <Helado x={540} y={760} s={0.5} />
      <g opacity={aparece(t, T.orquidea - 0.1)} transform="translate(300 1100)">
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={Math.cos((i / 5) * Math.PI * 2) * 55} cy={Math.sin((i / 5) * Math.PI * 2) * 55} rx={50} ry={28} fill="#F4EEC8" transform={`rotate(${(i / 5) * 360} ${Math.cos((i / 5) * Math.PI * 2) * 55} ${Math.sin((i / 5) * Math.PI * 2) * 55})`} />
        ))}
        <circle cx={0} cy={0} r={24} fill="#E8C060" />
        <path d="M 40 110 Q 90 160 60 260" stroke="#3A2414" strokeWidth={16} fill="none" strokeLinecap="round" />
        <Texto x={0} y={330} size={32} color={CREMA}>
          orquídea
        </Texto>
      </g>
      <g opacity={aparece(t, T.laboratorio - 0.1)} transform="translate(780 1100)">
        <path d="M -30 -120 L -30 -40 L -110 120 Q -120 150 -90 150 L 90 150 Q 120 150 110 120 L 30 -40 L 30 -120 Z" fill="#2A2448" stroke="#C8C4D8" strokeWidth={6} />
        <path d="M -80 80 L 80 80 L 105 135 Q 110 145 95 145 L -95 145 Q -110 145 -105 135 Z" fill={CREMA} opacity={0.9} />
        <Texto x={0} y={230} size={32} color={C.cyan}>
          vainillina
        </Texto>
        <Texto x={0} y={330} size={30} color={C.yellow} op={aparece(t, T.barata)}>
          ¡mucho más barata!
        </Texto>
      </g>
    </Lienzo>
  );
};

// G. ¿Cuánto castóreo se usa? En todo EE. UU., apenas unos cientos de kilos al año
export const Cuanto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanto, T.tu], [1, 1.06])}>
        <Castor x={540} y={1300} s={0.6} />
        <Cifra x={540} y={850} texto="cientos de kg" sub="al año, en todo EE. UU." op={aparece(t, T.kilos - 0.6)} w={760} />
        <Texto x={540} y={630} size={40} color={C.white} op={aparece(t, T.cuanto)}>
          ¿cuánto castóreo se usa?
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.kilos} x={540} y={800} tam={90} color={C.yellow} />
    </>
  );
};

// H. Cierre: tu helado casi seguro no viene de un castor (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tu, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
      <Cruz x={720} y={1180} s={50} op={interpolate(t, [T.tu + 1.2, T.tu + 1.5], [0, 0.8], clamp)} />
    </Lienzo>
  );
};
