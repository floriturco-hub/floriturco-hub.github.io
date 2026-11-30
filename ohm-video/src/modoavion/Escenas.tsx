import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/modoavion/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  despegar: 2.16, // despegar
  celular: 3.54, // celular
  verdad: 5.34, // verdad
  tirar: 6.52, // tirar
  final: 7.84, // final
  zumbido: 8.60, // zumbido
  accidente: 10.98, // accidente
  senal: 14.14, // se
  potencia: 16.38, // potencia
  antenas: 17.46, // antenas
  lejos: 19.30, // lejos
  auriculares: 21.54, // auric
  cabina: 22.26, // cabina
  zumbido2: 24.06, // zumbido
  parlante: 25.14, // parlante
  cientos: 27.26, // cientos
  molestia: 31.18, // molestia
  aire: 32.90, // aire
  antenas2: 34.58, // antenas
  satura: 35.30, // satura
  porEso: 36.72, // por
  fin: 38.12, // FIN
};

const AVION = "#DDE2EA";

const Avion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -230 0 Q -230 -34 -180 -34 L 170 -34 Q 240 -30 250 0 Q 240 30 170 34 L -180 34 Q -230 34 -230 0 Z" fill={AVION} />
    <path d="M -20 -30 L -110 -170 L -60 -170 L 70 -30 Z" fill="#B8C0CC" />
    <path d="M -20 30 L -110 170 L -60 170 L 70 30 Z" fill="#B8C0CC" />
    <path d="M -200 -30 L -240 -110 L -205 -110 L -150 -30 Z" fill="#B8C0CC" />
    {[-120, -80, -40, 0, 40, 80, 120].map((xx) => (
      <circle key={xx} cx={xx} cy={-8} r={7} fill="#5A6E90" />
    ))}
  </g>
);

// Celular con interruptor de modo avión (on 0..1)
const Celular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly on?: number }> = ({ x, y, s = 1, on = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-210} width={220} height={420} rx={30} fill="#1A1A24" stroke="#5A6070" strokeWidth={8} />
    <rect x={-92} y={-180} width={184} height={360} rx={14} fill="#26304A" />
    <g transform="translate(-30 -100) scale(0.18)">
      <path d="M -230 0 Q -230 -34 -180 -34 L 170 -34 Q 240 -30 250 0 Q 240 30 170 34 L -180 34 Q -230 34 -230 0 Z M -20 -30 L -110 -170 L -60 -170 L 70 -30 Z M -20 30 L -110 170 L -60 170 L 70 30 Z" fill={on > 0.5 ? C.orange : "#8C88A8"} />
    </g>
    <rect x={10} y={-120} width={70} height={40} rx={20} fill={on > 0.5 ? C.orange : "#5A6070"} />
    <circle cx={30 + 30 * on} cy={-100} r={16} fill="#FFFFFF" />
  </g>
);

const Ondas: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly fuerza: number; readonly col?: string }> = ({ x, y, t, fuerza, col = C.cyan }) =>
  fuerza > 0 ? (
    <g>
      {[0, 1, 2, 3].map((k) => {
        const u = (t * 0.8 + k / 4) % 1;
        return <circle key={k} cx={x} cy={y} r={40 + u * 220 * fuerza} fill="none" stroke={col} strokeWidth={6} opacity={(1 - u) * 0.8} />;
      })}
    </g>
  ) : null;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Avion x={540} y={760} s={1.2} r={-8} />
    <Celular x={540} y={1250} s={1} on={Math.sin(t * 1.5) > 0 ? 1 : 0} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué te piden modo avión?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.despegar], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Antes de despegar, modo avión. ¿De verdad un teléfono puede tirar un avión? + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.despegar, T.accidente], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.despegar, T.accidente], [1, 1.04])}>
      <rect x={60} y={1080} width={960} height={40} fill="#3A3E4A" />
      {new Array(8).fill(0).map((_, k) => (
        <rect key={k} x={80 + k * 120} y={1096} width={60} height={8} fill="#E8E6F0" />
      ))}
      <Avion x={260 + 420 * sube} y={1040 - 380 * sube * sube} s={0.8} r={-14 * sube} />
      <g opacity={aparece(t, T.celular)}>
        <Celular x={830} y={1390} s={0.6} on={aparece(t, T.celular + 0.6)} />
      </g>
      <Texto x={420} y={1380} size={36} color={C.orange} op={aparece(t, T.tirar)}>
        ¿un celular tira un avión?
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          el zumbido de los pilotos: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.accidente], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

const Antena: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#8C92A4" strokeWidth={8} fill="none">
    <path d="M -50 0 L 0 -200 L 50 0 M -35 -60 L 35 -60 M -20 -120 L 20 -120" />
    <circle cx={0} cy={-210} r={10} fill={C.red} stroke="none" />
  </g>
);

// C. Ningún accidente demostrado. Pero un teléfono que busca señal sube su potencia: las antenas están lejos
export const Senal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pot = interpolate(t, [T.potencia, T.potencia + 1], [0.4, 1.6], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.accidente, T.auriculares], [1, 1.04])}>
        <g opacity={aparece(t, T.accidente) * (1 - aparece(t, T.senal))}>
          <Texto x={540} y={900} size={56} color="#5AD08A">
            0 accidentes demostrados
          </Texto>
        </g>
        <g opacity={aparece(t, T.senal)}>
          <Avion x={540} y={840} s={0.8} />
          <Ondas x={560} y={840} t={t} fuerza={pot} col={C.orange} />
          {[180, 540, 900].map((x) => (
            <Antena key={x} x={x} y={1450} s={0.9} />
          ))}
          <path d="M 540 900 L 540 1230" stroke={C.grey} strokeWidth={4} strokeDasharray="14 12" opacity={aparece(t, T.lejos)} />
          <Texto x={780} y={1100} size={34} color={C.white} op={aparece(t, T.lejos)}>
            antenas lejos
          </Texto>
          <Texto x={540} y={560} size={38} color={C.orange} op={aparece(t, T.potencia)}>
            busca señal: sube la potencia
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.potencia} color={C.orange} />
    </>
  );
};

const Auricular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 40 Q -150 -150 0 -150 Q 150 -150 150 40" stroke="#3A3E4A" strokeWidth={30} fill="none" />
    <rect x={-190} y={10} width={80} height={130} rx={30} fill="#2A2E3A" />
    <rect x={110} y={10} width={80} height={130} rx={30} fill="#2A2E3A" />
    <path d="M -110 110 Q -40 170 20 160" stroke="#3A3E4A" strokeWidth={10} fill="none" />
  </g>
);

const Zumbido: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op: number }> = ({ x, y, t, op }) => (
  <path
    d={new Array(14).fill(0).map((_, k) => `${k ? "L" : "M"} ${x + k * 22} ${y + (k % 2 ? -1 : 1) * (18 + 8 * Math.sin(t * 20 + k))}`).join(" ")}
    stroke={C.cyan}
    strokeWidth={6}
    fill="none"
    opacity={op}
  />
);

// D. La señal se cuela en los auriculares de la cabina: los pilotos oyen un zumbido, como el de un parlante
export const Cabina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const par = aparece(t, T.parlante);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.auriculares, T.cientos], [1, 1.04])}>
        <g opacity={1 - par}>
          <Auricular x={540} y={980} s={1.4} />
          <Zumbido x={260} y={760} t={t} op={aparece(t, T.zumbido2)} />
          <Zumbido x={520} y={700} t={t + 1} op={aparece(t, T.zumbido2)} />
          <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.auriculares)}>
            auriculares de la cabina
          </Texto>
          <Texto x={540} y={1420} size={42} color={C.cyan} op={aparece(t, T.zumbido2)}>
            bzz-bzz-bzz
          </Texto>
        </g>
        <g opacity={par}>
          <rect x={300} y={820} width={220} height={360} rx={30} fill="#2A2E3A" />
          <circle cx={410} cy={940} r={70} fill="#1A1A24" stroke="#5A6070" strokeWidth={8} />
          <circle cx={410} cy={1090} r={40} fill="#1A1A24" stroke="#5A6070" strokeWidth={6} />
          <Celular x={720} y={1000} s={0.6} />
          <Zumbido x={520} y={860} t={t} op={par} />
          <Texto x={540} y={1420} size={36} color={C.cyan}>
            como un parlante junto al celular
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.zumbido2} color={C.cyan} />
    </>
  );
};

// E. Cientos de teléfonos al despegar y aterrizar; desde el aire tu celular salta entre muchas antenas y satura la red
export const Red: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const aire = aparece(t, T.aire);
  const salta = Math.floor(t * 3) % 5;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cientos, T.porEso], [1, 1.04])}>
        <g opacity={1 - aire}>
          {new Array(24).fill(0).map((_, k) => (
            <g key={k} opacity={aparece(t, T.cientos + k * 0.05)}>
              <Celular x={210 + (k % 6) * 132} y={760 + Math.floor(k / 6) * 190} s={0.32} />
            </g>
          ))}
          <Texto x={540} y={1500} size={38} color={C.orange} op={aparece(t, T.molestia)}>
            cientos a la vez: nadie quiere eso
          </Texto>
        </g>
        <g opacity={aire}>
          <Avion x={540} y={680} s={0.7} />
          {new Array(5).fill(0).map((_, k) => {
            const x = 140 + k * 200;
            return (
              <g key={k}>
                <Antena x={x} y={1400} s={0.8} />
                <line x1={540} y1={710} x2={x} y2={1240} stroke={k === salta ? C.yellow : "#5A6070"} strokeWidth={k === salta ? 8 : 3} opacity={aparece(t, T.antenas2)} />
              </g>
            );
          })}
          <Texto x={540} y={1500} size={38} color={C.yellow} op={aparece(t, T.satura)}>
            salta de antena en antena: satura la red
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.satura} color={C.yellow} />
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
