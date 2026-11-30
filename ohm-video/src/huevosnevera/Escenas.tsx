import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huevosnevera/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  estados: 2.50, // estados
  nevera: 4.30, // nevera
  espana: 5.12, // esp
  estante: 7.42, // estante
  final: 8.40, // final
  lavas: 10.46, // lavas
  poner: 11.44, // poner
  cuticula: 14.64, // cut
  poros: 15.88, // poros
  bacterias: 17.00, // bact
  salmonela: 19.20, // salm
  jabon: 20.92, // jab
  suciedad: 22.24, // suc
  entrar: 24.98, // entrar
  frios: 26.94, // fr
  europa2: 27.92, // europa
  prohibido: 28.62, // prohib
  escudo: 30.62, // escudo
  casa: 32.28, // casa
  proteccion: 34.46, // protec
  porEso: 35.38, // por
  fin: 37.46, // FIN
};

const CASCARA = "#F2E6D0";
const CUTICULA = "#F0C040";
const BACT = "#5AD08A";

const Huevo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 -60 C 40 -60 50 10 46 26 C 42 50 22 62 0 62 C -22 62 -42 50 -46 26 C -50 10 -40 -60 0 -60 Z" fill={CASCARA} />
  </g>
);

const Nevera: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly frio?: number }> = ({ x, y, s = 1, frio = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-280} width={300} height={560} rx={24} fill="#DDE6F0" />
    <rect x={-130} y={-260} width={260} height={520} rx={14} fill="#2A3A5A" />
    {[-120, 20, 160].map((yy) => (
      <rect key={yy} x={-130} y={yy} width={260} height={8} fill="#8AA0C0" />
    ))}
    {[-90, -30, 30, 90].map((xx) => (
      <Huevo key={xx} x={xx} y={-10} s={0.45} />
    ))}
    {frio > 0
      ? [0, 1, 2].map((k) => (
          <g key={k} transform={`translate(${-80 + k * 80} ${-200})`} opacity={frio * 0.7}>
            <path d="M -14 0 L 14 0 M 0 -14 L 0 14 M -10 -10 L 10 10 M 10 -10 L -10 10" stroke="#BFE6FF" strokeWidth={4} />
          </g>
        ))
      : null}
  </g>
);

const Estante: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={60} width={340} height={20} fill="#8A5A3A" />
    <rect x={-140} y={10} width={280} height={50} rx={8} fill="#C8B08A" />
    {[-105, -35, 35, 105].map((xx) => (
      <Huevo key={xx} x={xx} y={-10} s={0.45} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Nevera x={300} y={1050} s={0.9} />
    <Estante x={790} y={1150} />
    <Huevo x={790} y={880} s={1.4} r={8 * Math.sin(t * 2)} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué Europa no refrigera huevos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.estados], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. EE. UU.: en la nevera; España o México: en un estante + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.estados, T.poner], [1, 1.04])}>
      <g opacity={aparece(t, T.estados)}>
        <Nevera x={300} y={1050} s={0.85} frio={aparece(t, T.nevera)} />
        <Texto x={300} y={1370} size={34} color={C.cyan}>
          EE. UU.: nevera
        </Texto>
      </g>
      <g opacity={aparece(t, T.espana)}>
        <Estante x={790} y={1100} />
        <Texto x={790} y={1370} size={34} color={CUTICULA}>
          España, México: estante
        </Texto>
      </g>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          ¿qué pasa si lo lavas?: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.poner], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

// Huevo grande en corte con poros, cutícula (0..1) y bacterias que rebotan o entran (dentro 0..1)
const HuevoGrande: React.FC<{ readonly t: number; readonly cut: number; readonly bact: number; readonly dentro?: number }> = ({ t, cut, bact, dentro = 0 }) => (
  <g transform="translate(540 1030)">
    <path d="M 0 -330 C 220 -330 275 55 253 143 C 231 275 121 341 0 341 C -121 341 -231 275 -253 143 C -275 55 -220 -330 0 -330 Z" fill={CASCARA} />
    <path d="M 0 -300 C 195 -300 245 50 225 130 C 205 250 108 310 0 310 C -108 310 -205 250 -225 130 C -245 50 -195 -300 0 -300 Z" fill="#FFF8EA" />
    {new Array(14).fill(0).map((_, k) => {
      const a = (k / 14) * Math.PI * 2;
      return <circle key={k} cx={Math.cos(a) * 248} cy={10 + Math.sin(a) * 318} r={7} fill="#B8A890" />;
    })}
    <path d="M 0 -345 C 232 -345 290 58 268 148 C 245 287 128 356 0 356 C -128 356 -245 287 -268 148 C -290 58 -232 -345 0 -345 Z" fill="none" stroke={CUTICULA} strokeWidth={12} opacity={cut} strokeDasharray={cut < 1 ? "30 12" : "0"} />
    {bact > 0
      ? new Array(6).fill(0).map((_, k) => {
          const a = (k / 6) * Math.PI * 2 + 0.4;
          const r0 = 420 - (dentro > 0 ? 300 * dentro : 50 * Math.abs(Math.sin(t * 3 + k)));
          return <rect key={k} x={Math.cos(a) * r0 - 22} y={10 + Math.sin(a) * r0 * 1.15 - 9} width={44} height={18} rx={9} fill={BACT} opacity={bact} transform={`rotate(${k * 40} ${Math.cos(a) * r0} ${10 + Math.sin(a) * r0 * 1.15})`} />;
        })
      : null}
  </g>
);

// C. La gallina lo cubre con la cutícula, que tapa los poros y frena a las bacterias
export const Cuticula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.poner, T.salmonela], [1, 1.04])}>
        <HuevoGrande t={t} cut={interpolate(t, [T.cuticula, T.cuticula + 0.8], [0, 1], clamp)} bact={aparece(t, T.bacterias)} />
        <Texto x={540} y={600} size={42} color={CUTICULA} op={aparece(t, T.cuticula)}>
          la cutícula: una capa invisible
        </Texto>
        <Texto x={540} y={1480} size={34} color={C.white} op={aparece(t, T.poros)}>
          tapa los poros y frena a las bacterias
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.cuticula} color={CUTICULA} />
    </>
  );
};

// D. EE. UU. los lava con agua y jabón: quita la suciedad y la cutícula; la bacteria entra. Por eso, frío
export const Lavado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sin = interpolate(t, [T.suciedad, T.suciedad + 1], [1, 0], clamp);
  const frio = aparece(t, T.frios);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salmonela, T.europa2], [1, 1.04])}>
        <g opacity={1 - frio}>
          <HuevoGrande t={t} cut={sin} bact={aparece(t, T.entrar)} dentro={interpolate(t, [T.entrar, T.entrar + 1], [0, 1], clamp)} />
          {aparece(t, T.jabon) > 0
            ? new Array(10).fill(0).map((_, k) => {
                const u = (t * 0.7 + k / 10) % 1;
                return <circle key={k} cx={300 + ((k * 53) % 480)} cy={620 + u * 300} r={10 + (k % 3) * 6} fill="#BFE6FF" opacity={0.7 * aparece(t, T.jabon) * (1 - u)} />;
              })
            : null}
          <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.salmonela)}>
            EE. UU.: los lavan
          </Texto>
          <Texto x={540} y={1480} size={36} color={BACT} op={aparece(t, T.entrar)}>
            sin cutícula, la bacteria entra
          </Texto>
        </g>
        <g opacity={frio}>
          <Nevera x={540} y={1050} s={1.1} />
          <Texto x={540} y={1480} size={40} color={C.cyan}>
            por eso: siempre fríos
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.entrar} color={BACT} />
    </>
  );
};

// E. En Europa está prohibido lavarlos: conservan su escudo. Si lavas en casa uno sin refrigerar, le quitas la protección
export const Europa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const casa = aparece(t, T.casa);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.europa2, T.porEso], [1, 1.04])}>
        <HuevoGrande t={t} cut={interpolate(t, [T.casa + 0.3, T.proteccion + 0.5], [1, 0], clamp)} bact={aparece(t, T.escudo) * (1 - casa)} />
        <g opacity={1 - casa}>
          <g opacity={aparece(t, T.prohibido)} transform="translate(860 700)">
            <path d="M 0 -50 C 30 -10 40 10 40 26 C 40 50 22 64 0 64 C -22 64 -40 50 -40 26 C -40 10 -30 -10 0 -50 Z" fill="#5AB8F0" />
            <circle cx={0} cy={10} r={72} fill="none" stroke={C.red} strokeWidth={10} />
            <line x1={-50} y1={-40} x2={50} y2={60} stroke={C.red} strokeWidth={10} />
          </g>
          <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.europa2)}>
            Europa: prohibido lavarlos
          </Texto>
        </g>
        <g opacity={casa}>
          <rect x={500} y={560} width={80} height={60} rx={10} fill="#A8AEBC" />
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={540} cy={640 + ((t * 300 + k * 40) % 120)} r={10} fill="#5AB8F0" />
          ))}
          <Texto x={540} y={1480} size={36} color={C.orange} op={aparece(t, T.proteccion)}>
            lavarlo en casa le quita la protección
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.prohibido} color={C.red} />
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
