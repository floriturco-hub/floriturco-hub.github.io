import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/zanahoria/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  dijeron: 2.04, // dijeron
  oscuridad: 3.96, // oscuridad
  consejo: 5.06, // consejo
  guerra: 6.26, // guerra
  final: 7.06, // final
  funciona: 8.18, // funciona
  aviones: 9.98, // aviones
  inglaterra: 12.12, // ingl
  noche: 12.78, // noche
  britanicos: 13.90, // brit
  derribarlos: 15.12, // derrib
  secreto: 17.26, // secreto
  radar: 18.18, // radar
  cabia: 19.44, // cab
  enemigo: 21.14, // enemigo
  historia: 22.88, // historia
  ocultarlo: 24.28, // ocult
  pilotos: 26.16, // pilotos
  comian: 26.60, // com
  verdad: 28.56, // verdad
  vitamina: 29.70, // vitamina
  poca: 32.14, // poca
  comes: 33.54, // comes
  nocturna: 35.62, // nocturna
  porEso: 36.40, // por
  fin: 38.56, // FIN
};

const NARANJA = "#F07A2A";
const HOJA = "#3AA048";

const Zanahoria: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -40 -150 Q 0 -170 40 -150 L 8 170 Q 0 185 -8 170 Z" fill={NARANJA} />
    {[-90, -30, 30, 90].map((yy) => (
      <path key={yy} d={`M ${-30 + Math.abs(yy) / 12} ${yy} l 18 4`} stroke="#B8521A" strokeWidth={5} />
    ))}
    <path d="M -10 -150 Q -60 -230 -40 -260 M 0 -150 Q 0 -240 10 -270 M 10 -150 Q 60 -220 50 -255" stroke={HOJA} strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
);

const Ojo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly brillo?: number }> = ({ x, y, s = 1, brillo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 Q 0 -110 150 0 Q 0 110 -150 0 Z" fill="#F4F4F4" />
    <circle cx={0} cy={0} r={60} fill="#3A8AD8" />
    <circle cx={0} cy={0} r={28} fill="#0A0A10" />
    <circle cx={-16} cy={-18} r={10} fill="#FFFFFF" />
    {brillo > 0 ? <circle cx={0} cy={0} r={150} fill="none" stroke={C.yellow} strokeWidth={6} opacity={brillo * 0.6} /> : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Zanahoria x={330} y={1080} s={1.4} r={-20 + 4 * Math.sin(t * 2)} />
    <Ojo x={720} y={980} s={1} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la zanahoria mejora la vista?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dijeron], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te dijeron que comieras zanahoria para ver en la oscuridad; ese consejo nació en una guerra + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const osc = aparece(t, T.oscuridad);
  return (
    <Lienzo zoom={interpolate(t, [T.dijeron, T.aviones], [1, 1.04])}>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040C" opacity={0.6 * osc} />
      <Zanahoria x={300} y={1080} s={1.1} r={-20} />
      <Ojo x={720} y={1000} brillo={osc} />
      <Texto x={540} y={1440} size={40} color={C.orange} op={aparece(t, T.guerra)}>
        un consejo nacido en una guerra
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          ¿de verdad funciona?: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.aviones], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

const AvionSil: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly col?: string }> = ({ x, y, s = 1, r = 0, col = "#5A6070" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -120 0 L 110 -10 L 130 0 L 110 10 Z M -10 -6 L -60 -110 L -30 -110 L 40 -6 Z M -10 6 L -60 110 L -30 110 L 40 6 Z M -110 -4 L -135 -50 L -115 -50 L -85 -4 Z" fill={col} />
  </g>
);

// C. En 1940, aviones alemanes bombardeaban Inglaterra de noche; los británicos empezaron a derribarlos a oscuras
export const Guerra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.derribarlos, T.derribarlos + 1.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aviones, T.secreto], [1, 1.04])}>
        <rect x={0} y={0} width={1080} height={1920} fill="#05040C" opacity={0.5} />
        {[0, 1].map((k) => (
          <path key={k} d={`M ${300 + k * 480} 1400 L ${200 + k * 480 + 200 * Math.sin(t * 0.8 + k)} 700`} stroke="#F4F0C0" strokeWidth={30} opacity={0.12} />
        ))}
        <path d="M 0 1400 L 80 1400 L 80 1300 L 160 1300 L 160 1360 L 240 1360 L 240 1250 L 320 1250 L 320 1400 L 420 1400 L 420 1320 L 520 1320 L 520 1220 L 560 1220 L 560 1400 L 680 1400 L 680 1300 L 780 1300 L 780 1380 L 880 1380 L 880 1280 L 980 1280 L 980 1400 L 1080 1400 L 1080 1500 L 0 1500 Z" fill="#1A1A2A" />
        <AvionSil x={300 + 60 * Math.sin(t)} y={820} s={1} />
        <AvionSil x={700} y={760 + 600 * cae * cae} s={1} r={40 * cae} />
        {cae > 0 ? <circle cx={700 - 30} cy={760 + 600 * cae * cae - 40} r={30 + 40 * cae} fill="#8C88A8" opacity={0.4 * (1 - cae)} /> : null}
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.aviones)}>
          1940: bombardeos de noche
        </Texto>
        <Texto x={540} y={1060} size={36} color={C.orange} op={aparece(t, T.derribarlos)}>
          derribados en plena oscuridad
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.derribarlos} color={C.orange} />
    </>
  );
};

// D. Su secreto: un radar tan pequeño que cabía en el avión y encontraba al enemigo sin verlo
export const Radar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const barrido = (t * 2) % (Math.PI * 2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.secreto, T.historia], [1, 1.04])}>
        <g transform="translate(540 1000)">
          <circle cx={0} cy={0} r={320} fill="#0A2A1A" stroke="#5AD08A" strokeWidth={6} />
          {[110, 220].map((r) => (
            <circle key={r} cx={0} cy={0} r={r} fill="none" stroke="#5AD08A" strokeWidth={3} opacity={0.5} />
          ))}
          <line x1={0} y1={0} x2={320 * Math.cos(barrido)} y2={320 * Math.sin(barrido)} stroke="#8AF0B0" strokeWidth={8} />
          <circle cx={150} cy={-180} r={16} fill="#8AF0B0" opacity={aparece(t, T.enemigo) * (0.5 + 0.5 * Math.cos(barrido + 0.9))} />
        </g>
        <Texto x={540} y={600} size={44} color="#5AD08A" op={aparece(t, T.radar)}>
          el secreto: un radar
        </Texto>
        <Texto x={540} y={1420} size={34} color={C.white} op={aparece(t, T.cabia)}>
          cabía en el avión
        </Texto>
        <Texto x={540} y={1475} size={34} color={C.yellow} op={aparece(t, T.enemigo)}>
          encontraba al enemigo sin verlo
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.radar} color="#5AD08A" />
    </>
  );
};

// E. Para ocultarlo, Reino Unido dijo que sus pilotos comían mucha zanahoria
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.historia, T.verdad], [1, 1.04])}>
        <rect x={200} y={640} width={680} height={820} rx={20} fill="#E8DCC0" />
        <rect x={240} y={680} width={600} height={90} fill="#B83A2A" opacity={aparece(t, T.ocultarlo)} />
        <Texto x={540} y={740} size={40} color="#F4F0E0" op={aparece(t, T.ocultarlo)}>
          VERSIÓN OFICIAL
        </Texto>
        <g opacity={aparece(t, T.pilotos)}>
          <circle cx={540} cy={930} r={90} fill="#E8B48A" />
          <path d="M 450 900 Q 540 790 630 900 L 630 920 L 450 920 Z" fill="#6A4A2A" />
          <rect x={470} y={890} width={60} height={30} rx={10} fill="#3A3A44" opacity={0.8} />
          <rect x={550} y={890} width={60} height={30} rx={10} fill="#3A3A44" opacity={0.8} />
          <path d="M 400 1180 Q 540 1040 680 1180 L 680 1260 L 400 1260 Z" fill="#4A5A3A" />
        </g>
        <Zanahoria x={700} y={1060} s={0.55} r={30 + 10 * Math.sin(t * 4)} />
        <Texto x={540} y={1360} size={36} color="#3A2A1A" op={aparece(t, T.comian)}>
          «comen mucha zanahoria»
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.ocultarlo} color={C.orange} />
    </>
  );
};

// F. Algo de verdad: sin vitamina A cuesta ver con poca luz. Pero si comes bien, más no da visión nocturna
export const Verdad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const no = aparece(t, T.comes);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verdad, T.porEso], [1, 1.04])}>
        <Zanahoria x={240} y={1000} s={0.9} r={-15} />
        <g opacity={aparece(t, T.vitamina)}>
          <path d="M 380 980 L 560 980" stroke={C.yellow} strokeWidth={8} />
          <path d="M 540 960 l 24 20 l -24 20" stroke={C.yellow} strokeWidth={8} fill="none" />
          <Texto x={470} y={940} size={34} color={C.yellow}>
            vitamina A
          </Texto>
        </g>
        <Ojo x={790} y={980} s={0.9} brillo={aparece(t, T.poca) * (1 - no)} />
        <Texto x={540} y={620} size={36} color={C.white} op={aparece(t, T.poca) * (1 - no)}>
          sin ella cuesta ver con poca luz
        </Texto>
        <g opacity={no}>
          <circle cx={790} cy={980} r={170} fill="none" stroke={C.red} strokeWidth={12} />
          <line x1={670} y1={860} x2={910} y2={1100} stroke={C.red} strokeWidth={12} />
          <Texto x={540} y={620} size={36} color={C.orange}>
            comer de más no da visión nocturna
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.comes} color={C.red} />
    </>
  );
};

// G. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
