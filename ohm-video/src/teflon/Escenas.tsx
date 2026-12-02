import { interpolate, random } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/teflon/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). PTFE: Roy Plunkett (DuPont), 6 de abril de 1938; adhesión por granallado + imprimación + sinterizado.
export const T = {
  teflon: 0.73, // teflón
  nada: 1.93, // nada
  huevo: 3.49, // huevo
  pegamento: 4.14, // pegamento
  sarten: 6.47, // sartén
  final: 7.49, // final
  cadenas: 11.20, // cadenas
  fluor: 13.24, // flúor
  atraen: 14.54, // atraen
  resbala: 16.84, // resbala
  raspan: 18.80, // raspan
  arena: 20.36, // arena
  rugosa: 21.27, // rugosa
  base: 23.20, // base
  metal: 24.44, // metal
  encima: 25.09, // encima
  hornearla: 26.80, // hornearla
  cuatrocientos: 27.49, // cuatrocientos
  ancla: 29.53, // ancla
  accidente2: 31.49, // accidente
  quimico: 34.26, // químico
  neveras: 35.49, // neveras
  polvo: 36.73, // polvo
  tanque: 38.47, // tanque
  asi: 39.20, // Así
  fin: 40.66, // FIN
};

const NEGRO = "#2A2A34";
const VERDE = "#5AD88A";

const Sarten: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={200} y={-25} width={320} height={50} rx={25} fill="#3A2A20" />
    <ellipse cx={0} cy={0} rx={260} ry={90} fill="#8C8898" />
    <ellipse cx={0} cy={-8} rx={230} ry={72} fill={NEGRO} />
    <path d="M -150 -40 Q -60 -70 40 -55" stroke="#FFFFFF" strokeWidth={8} opacity={0.25} fill="none" />
  </g>
);

const Huevo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 Q -100 -50 -40 -55 Q 10 -80 60 -45 Q 110 -20 80 20 Q 40 50 -20 40 Q -80 40 -90 0 Z" fill="#FFFFFF" />
    <circle cx={0} cy={-8} r={30} fill={C.yellow} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sarten x={460} y={1050} s={1.15} />
    <Huevo x={420 + 40 * Math.sin(t * 2)} y={1030} />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo se pega el teflón?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nada], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. No se le pega nada, ni huevo ni pegamento: ¿cómo se queda en la sartén? + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desliza = interpolate(t, [T.huevo, T.huevo + 1], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.nada, T.cadenas], [1, 1.05])}>
      <Sarten x={460} y={1100} />
      <Huevo x={380 + 240 * desliza} y={1080} />
      <g opacity={aparece(t, T.pegamento)}>
        <rect x={720} y={720} width={110} height={180} rx={20} fill="#F0ECE0" />
        <rect x={750} y={680} width={50} height={50} rx={8} fill={C.orange} />
        <path d={`M 775 900 Q 760 ${960 + 40 * Math.sin(t * 3)} 790 1040`} stroke="#F0ECE0" strokeWidth={14} fill="none" strokeLinecap="round" />
      </g>
      <Texto x={540} y={1340} size={38} color={C.white} op={aparece(t, T.sarten)}>
        ¿y cómo se queda en la sartén?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.cadenas} texto="cómo se descubrió por accidente: al final" />
    </Lienzo>
  );
};

// C. Cadenas de carbono cubiertas de flúor, que casi no atraen otras moléculas: todo resbala
export const Molecula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rebote = (t - T.resbala) % 1.2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cadenas, T.raspan], [1, 1.05])}>
        {new Array(7).fill(0).map((_, i) => {
          const x = 200 + i * 113;
          return (
            <g key={i}>
              <line x1={x} y1={1000} x2={x + 113} y2={1000} stroke="#5A5A6A" strokeWidth={12} opacity={i < 6 ? aparece(t, T.cadenas) : 0} />
              <circle cx={x} cy={1000} r={36} fill={NEGRO} stroke="#8C8898" strokeWidth={4} opacity={aparece(t, T.cadenas)} />
              {[-1, 1].map((k) => (
                <circle key={k} cx={x} cy={1000 + k * 76} r={30} fill={VERDE} opacity={aparece(t, T.fluor + i * 0.05)} />
              ))}
            </g>
          );
        })}
        <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.cadenas)}>
          cadena de carbono
        </Texto>
        <Texto x={540} y={1200} size={36} color={VERDE} op={aparece(t, T.fluor)}>
          cubierta de átomos de flúor
        </Texto>
        <circle cx={540 + 200 * Math.max(0, rebote)} cy={850 - 200 * Math.abs(Math.sin(Math.max(0, rebote) * 2.6))} r={30} fill={C.orange} opacity={aparece(t, T.atraen)} />
        <Texto x={540} y={1360} size={40} color={C.yellow} op={aparece(t, T.resbala)}>
          por eso todo resbala
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.fluor} x={540} y={924} tam={60} color={VERDE} />
    </>
  );
};

// Corte de la sartén: metal rugoso, capa base y teflón
const CorteSarten: React.FC<{ readonly t: number; readonly rug: number; readonly base: number; readonly tef: number; readonly fund: number }> = ({ rug, base, tef, fund }) => {
  const pts = new Array(19).fill(0).map((_, i) => `${140 + i * 44.4},${1180 - (i % 2 === 0 ? 0 : 36 * rug)}`);
  const sup = `M 140 1180 L ${pts.join(" L ")} L 940 1180`;
  return (
    <g>
      <path d={`${sup} L 940 1360 L 140 1360 Z`} fill="#9A96A8" />
      <path d={`${sup} L 940 ${1180 - 50} L 140 ${1180 - 50} Z`} fill={C.orange} opacity={base * 0.8} />
      <rect x={140} y={1180 - 50 - 50} width={800} height={50 + 30 * fund} fill={NEGRO} opacity={tef} />
    </g>
  );
};

// D. Raspan con arena para dejarla rugosa; capa base que se agarra al metal; encima, el teflón
export const Capas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rug = interpolate(t, [T.arena, T.rugosa + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raspan, T.hornearla], [1, 1.05])}>
        <CorteSarten t={t} rug={rug} base={aparece(t, T.base)} tef={aparece(t, T.encima)} fund={0} />
        <g opacity={aparece(t, T.arena) * (1 - aparece(t, T.base))}>
          {new Array(18).fill(0).map((_, i) => {
            const u = (t * 2 + random(`ar${i}`)) % 1;
            return <circle key={i} cx={300 + random(`ax${i}`) * 480 + u * 60} cy={700 + u * 460} r={9} fill="#E8D8A8" />;
          })}
        </g>
        <Texto x={540} y={720} size={38} color="#E8D8A8" op={aparece(t, T.arena) * (1 - aparece(t, T.base))}>
          chorro de arena: rugosa
        </Texto>
        <Texto x={540} y={900} size={36} color={C.orange} op={aparece(t, T.base)}>
          capa base: se agarra al metal
        </Texto>
        <Texto x={540} y={980} size={36} color={C.white} op={aparece(t, T.encima)}>
          encima, el teflón
        </Texto>
        <Texto x={540} y={1440} size={30} color={C.grey} op={aparece(t, T.metal)}>
          metal
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Al hornearla a unos 400 °C, se ablanda y se ancla en las rugosidades
export const Horno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fund = interpolate(t, [T.cuatrocientos, T.ancla + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hornearla, T.accidente2], [1, 1.05])}>
        <CorteSarten t={t} rug={1} base={1} tef={1} fund={fund} />
        <Cifra x={540} y={800} texto="400 °C" sub="horno" op={aparece(t, T.cuatrocientos - 0.2)} color={C.orange} w={420} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${220 + i * 160} ${1060 - ((t * 60 + i * 20) % 60)} q 20 -20 0 -40 q -20 -20 0 -40`} stroke={C.orange} strokeWidth={6} fill="none" opacity={aparece(t, T.hornearla) * 0.7} />
        ))}
        <Texto x={540} y={1440} size={36} color={C.yellow} op={aparece(t, T.ancla)}>
          se ancla en las rugosidades
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ancla} x={540} y={1150} tam={80} color={C.yellow} />
    </>
  );
};

// F. 1938: un químico buscaba un gas para neveras y halló un polvo blanco resbaloso en un tanque
export const Historia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.accidente2, T.asi], [1, 1.06])}>
        <Cifra x={540} y={720} texto="1938" op={aparece(t, T.accidente2 + 0.3)} w={360} />
        <Persona x={280} y={1250} s={1} op={aparece(t, T.quimico - 0.1)} />
        <g opacity={aparece(t, T.neveras - 0.1)} transform="translate(700 1060)">
          <rect x={-90} y={-200} width={180} height={400} rx={70} fill="#9A96B0" />
          <rect x={-30} y={-240} width={60} height={50} rx={10} fill="#6A6680" />
          <path d="M -60 120 Q 0 90 60 120 L 60 170 Q 0 190 -60 170 Z" fill="#FFFFFF" opacity={aparece(t, T.polvo)} />
        </g>
        <Texto x={700} y={1360} size={32} color={C.cyan} op={aparece(t, T.neveras)}>
          buscaba gas para neveras
        </Texto>
        <Texto x={540} y={1440} size={36} color="#FFFFFF" op={aparece(t, T.polvo)}>
          polvo blanco resbaloso
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.polvo} x={700} y={1180} n={18} semilla="tf" velocidad={200} gravedad={150} vida={0.9} duracion={0.3} colores={["#FFFFFF", VERDE]} />
    </>
  );
};

// G. Cierre: así se pega el teflón (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
