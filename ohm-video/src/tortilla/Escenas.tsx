import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tortilla/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  cal: 1.12, // cal
  mexico: 2.06, // México
  cuece: 3.30, // cuece
  final: 5.30, // final
  enfermedad: 6.16, // enfermedad
  europa: 7.02, // Europa
  ese: 8.60, // Ese
  nixtamalizacion: 9.66, // nixtamalización
  miles: 11.24, // miles
  la: 12.48, // La
  ablanda: 12.94, // ablanda
  cascara: 13.50, // cáscara
  masa: 15.22, // masa
  libera: 17.08, // libera
  niacina: 17.52, // niacina
  atrapada: 19.92, // atrapada
  cuando: 20.78, // Cuando
  llego: 21.36, // llegó
  sin: 22.64, // sin
  regiones: 23.74, // regiones
  italia: 24.50, // Italia
  espana: 25.12, // España
  estados: 26.16, // Estados
  solo: 28.26, // solo
  pelagra: 29.88, // pelagra
  piel: 30.68, // piel
  diarrea: 31.58, // diarrea
  confusion: 32.20, // confusión
  durante: 33.46, // Durante
  siglos: 33.82, // siglos
  eso: 35.84, // eso
  fin: 37.24, // FIN
};

const MAIZ = "#F2C230";

const Tortillas: React.FC<{ readonly x: number; readonly y: number; readonly n?: number }> = ({ x, y, n = 6 }) => (
  <g>
    {new Array(n).fill(0).map((_, i) => (
      <g key={i}>
        <ellipse cx={x} cy={y - i * 16} rx={230} ry={62} fill={i === n - 1 ? "#F0D9A0" : "#E2C383"} stroke="#B8955A" strokeWidth={3} />
        {i === n - 1
          ? new Array(9).fill(0).map((__, j) => (
              <circle key={j} cx={x - 150 + random(`tc${j}`) * 300} cy={y - i * 16 - 30 + random(`td${j}`) * 50} r={8 + random(`tr${j}`) * 8} fill="#C9A060" opacity={0.6} />
            ))
          : null}
      </g>
    ))}
  </g>
);

const BolsaCal: React.FC<{ readonly x: number; readonly y: number; readonly op?: number }> = ({ x, y, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <path d="M -90 -150 L 90 -150 L 110 120 L -110 120 Z" fill="#EDEFF3" stroke="#AEB4C0" strokeWidth={4} />
    <path d="M -90 -150 Q 0 -180 90 -150" fill="none" stroke="#AEB4C0" strokeWidth={4} />
    <Texto x={0} y={0} size={64} color="#4A5060">
      CAL
    </Texto>
  </g>
);

// Olla con maíz y cal hirviendo
const Olla: React.FC<{ readonly t: number; readonly cal?: number }> = ({ t, cal = 1 }) => (
  <g>
    <Particulas t={t % 1.6} d={0} x={540} y={900} n={18} semilla={`v${Math.floor(t / 1.6)}`} angulo={-90} apertura={50} velocidad={160} gravedad={-40} vida={1.5} duracion={1.4} tam={14} colores={["#FFFFFF"]} brillo={false} />
    <ellipse cx={540} cy={940} rx={330} ry={70} fill="#3A3F4C" />
    <ellipse cx={540} cy={948} rx={300} ry={56} fill={cal > 0.5 ? "#E8DCB8" : "#D9C27A"} />
    {new Array(26).fill(0).map((_, i) => (
      <ellipse key={i} cx={290 + random(`gx${i}`) * 500} cy={930 + random(`gy${i}`) * 36 + Math.sin(t * 5 + i) * 4} rx={16} ry={11} fill={MAIZ} />
    ))}
    <path d="M 210 940 L 240 1300 Q 540 1360 840 1300 L 870 940" fill="#4A5060" />
    <path d="M 210 940 L 240 1300 Q 540 1360 840 1300 L 870 940" fill="none" stroke="#2A2F3A" strokeWidth={6} />
    <rect x={160} y={980} width={60} height={26} rx={12} fill="#2A2F3A" />
    <rect x={860} y={980} width={60} height={26} rx={12} fill="#2A2F3A" />
    {/* fuego */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M ${380 + i * 80} 1400 q -26 -50 0 ${-80 - 20 * Math.sin(t * 9 + i)} q 26 30 0 ${80 + 20 * Math.sin(t * 9 + i)} Z`} fill={i % 2 ? "#FF9A2A" : "#FF5A3A"} opacity={0.9} filter="url(#brillo)" />
    ))}
  </g>
);

// Grano de maíz con cáscara (pericarpio) y niacina dentro de una jaula
const Grano: React.FC<{ readonly t: number; readonly cascara: number; readonly jaula: number; readonly masa: number }> = ({ t, cascara, jaula, masa }) => (
  <g transform="translate(540 1030)">
    <path d="M 0 -300 C 210 -300 250 -40 180 160 C 120 300 -120 300 -180 160 C -250 -40 -210 -300 0 -300 Z" fill={MAIZ} />
    <path d="M -60 -220 C -20 -250 60 -250 100 -200" stroke="#FFF2B0" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} />
    {/* cáscara que se despega */}
    <path
      d="M 0 -318 C 226 -318 268 -40 196 166 C 130 318 -130 318 -196 166 C -268 -40 -226 -318 0 -318 Z"
      fill="none"
      stroke="#C98A1A"
      strokeWidth={14}
      opacity={cascara}
      transform={`translate(${(1 - cascara) * 60} ${(1 - cascara) * -40}) rotate(${(1 - cascara) * 8})`}
    />
    {/* niacina */}
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i / 5) * Math.PI * 2 + t * 0.6;
      const lib = 1 - jaula;
      const r = 40 + lib * 260;
      return (
        <g key={i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r})`} filter="url(#brillo)">
          <circle r={30} fill="#5FC8FF" />
          <Texto x={0} y={10} size={26} color="#0B1A3A">
            B3
          </Texto>
        </g>
      );
    })}
    <g opacity={jaula}>
      {[-80, -40, 0, 40, 80].map((x) => (
        <line key={x} x1={x} y1={-90} x2={x} y2={90} stroke="#7A5A20" strokeWidth={8} strokeLinecap="round" />
      ))}
      <rect x={-96} y={-96} width={192} height={192} rx={20} fill="none" stroke="#7A5A20" strokeWidth={8} />
    </g>
    <g opacity={masa}>
      <ellipse cx={0} cy={330} rx={240} ry={40} fill="#E8D6A0" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tortillas x={430} y={1260} />
    <BolsaCal x={810} y={1160} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <Particulas t={t % 2} d={0} x={810} y={1010} n={20} semilla={`c${Math.floor(t / 2)}`} velocidad={120} gravedad={60} vida={1.6} duracion={1.8} tam={4} colores={["#FFFFFF", "#E8ECF2"]} brillo={false} />
  </>
);

// A. Gancho: ¿por qué la tortilla lleva cal?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mexico], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En México el maíz se cuece con cal + bucle abierto (la enfermedad de Europa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mexico, T.ese], [1, 1.05])}>
        <Olla t={t} cal={aparece(t, T.cuece + 0.3)} />
        <Texto x={540} y={640} size={44} color={C.white} op={aparece(t, T.mexico)}>
          maíz + cal
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.ese} texto="la enfermedad de Europa: al final" />
      </Lienzo>
    </>
  );
};

// C. Se llama nixtamalización y tiene miles de años
export const Nixta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ese, T.la], [1, 1.05])}>
        <Olla t={t} />
        <Tarjeta x={90} y={560} w={900} h={130} op={aparece(t, T.nixtamalizacion - 0.2)}>
          <Texto x={540} y={642} size={64} color={C.yellow}>
            nixtamalización
          </Texto>
        </Tarjeta>
        <Texto x={540} y={790} size={40} color={C.white} op={aparece(t, T.miles)}>
          miles de años
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.nixtamalizacion} x={900} y={580} tam={90} color="#FFE9A8" />
    </>
  );
};

// D. La cal ablanda la cáscara, une la masa y libera la niacina atrapada
export const Cal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cascara = interpolate(t, [T.ablanda, T.cascara + 0.8], [1, 0], clamp);
  const jaula = interpolate(t, [T.libera, T.libera + 0.6], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.la, T.cuando], [1, 1.05])}>
        <Grano t={t} cascara={cascara} jaula={jaula} masa={aparece(t, T.masa)} />
        <Texto x={540} y={600} size={40} color={C.white} op={interpolate(t, [T.ablanda - 0.1, T.ablanda + 0.3, T.masa - 0.45, T.masa - 0.15], [0, 1, 1, 0], clamp)}>
          ablanda la cáscara
        </Texto>
        <Texto x={540} y={600} size={40} color={C.white} op={interpolate(t, [T.masa - 0.1, T.masa + 0.3, T.libera - 0.45, T.libera - 0.15], [0, 1, 1, 0], clamp)}>
          la masa se une
        </Texto>
        <Texto x={540} y={600} size={44} color={C.cyan} op={aparece(t, T.libera)}>
          libera la niacina (vitamina B3)
        </Texto>
        <Texto x={540} y={1460} size={34} color={C.grey} op={aparece(t, T.atrapada)}>
          sin cal, se queda atrapada
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.libera} x={540} y={1030} r={340} color={C.cyan} />
    </>
  );
};

// E. Cuando el maíz llegó a Europa, se adoptó sin la cal
export const Europa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.cuando, T.sin], [0, 1], clamp);
  const bx = 220 + 640 * p;
  const by = 1000 - 260 * Math.sin(p * Math.PI);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuando, T.regiones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={900} rx={30} fill="#163A6A" />
        <path d="M -60 640 Q 120 700 200 900 Q 260 1100 160 1400 L -60 1400 Z" fill="#3B6E2E" />
        <path d="M 1140 620 Q 900 680 880 820 Q 840 980 960 1100 Q 1040 1200 1140 1180 Z" fill="#3B6E2E" />
        <Texto x={110} y={1000} size={34} color={C.white}>
          México
        </Texto>
        <Texto x={1000} y={900} size={34} color={C.white}>
          Europa
        </Texto>
        <path d={`M 220 1000 Q 540 480 860 1000`} fill="none" stroke={C.yellow} strokeWidth={5} strokeDasharray="14 12" opacity={0.7} />
        <g transform={`translate(${bx} ${by})`}>
          <ellipse cx={0} cy={0} rx={44} ry={30} fill={MAIZ} />
          <path d="M -44 0 Q -60 -40 -30 -50 M 44 0 Q 60 -40 30 -50" stroke="#6FA840" strokeWidth={10} fill="none" />
        </g>
        <g opacity={aparece(t, T.sin)}>
          <BolsaCal x={760} y={1290} op={1} />
          <Cruz x={760} y={1290} s={90} />
        </g>
        <Texto x={540} y={640} size={40} color={C.red} op={aparece(t, T.sin)}>
          ...pero sin la cal
        </Texto>
      </Lienzo>
    </>
  );
};

const Sintoma: React.FC<{ readonly y: number; readonly op: number; readonly texto: string; readonly icono: React.ReactNode }> = ({ y, op, texto, icono }) => (
  <g opacity={op}>
    <Tarjeta x={160} y={y - 60} w={760} h={110} />
    <g transform={`translate(250 ${y - 5})`}>{icono}</g>
    <Texto x={340} y={y + 10} size={44} color={C.white} anchor="start">
      {texto}
    </Texto>
  </g>
);

// F. En zonas pobres comían casi solo maíz: apareció la pelagra (piel, diarrea, confusión)
export const Pelagra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sintomas = aparece(t, T.pelagra);
  const antes = 1 - aparece(t, T.pelagra - 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.regiones, T.durante], [1, 1.05])}>
        <g opacity={antes}>
          {[300, 540, 780].map((x, i) => (
            <Persona key={x} x={x} y={1250} s={0.85} color="#5A5478" op={aparece(t, [T.italia, T.espana, T.estados][i]) * (1 - aparece(t, T.solo - 0.4))} />
          ))}
          {[
            ["Italia", T.italia],
            ["España", T.espana],
            ["sur de EE. UU.", T.estados],
          ].map(([n, d], i) => (
            <Texto key={i} x={540} y={640 + i * 80} size={48} color={C.yellow} op={aparece(t, d as number)}>
              {n as string}
            </Texto>
          ))}
          {/* plato con solo maíz */}
          <g opacity={aparece(t, T.solo - 0.4)}>
            <ellipse cx={540} cy={1180} rx={280} ry={90} fill="#E9EEF5" />
            <ellipse cx={540} cy={1170} rx={210} ry={60} fill="#F2D277" />
            {new Array(14).fill(0).map((_, i) => (
              <ellipse key={i} cx={380 + random(`pm${i}`) * 320} cy={1150 + random(`pn${i}`) * 40} rx={14} ry={10} fill={MAIZ} />
            ))}
            <Texto x={540} y={1340} size={38} color={C.white}>
              casi solo maíz
            </Texto>
          </g>
        </g>
        <g opacity={sintomas}>
          <Texto x={540} y={640} size={80} color={C.red}>
            PELAGRA
          </Texto>
          <Sintoma
            y={830}
            op={aparece(t, T.piel)}
            texto="piel dañada"
            icono={
              <g>
                <circle r={40} fill="#E8B48E" />
                <circle cx={-12} cy={-8} r={10} fill="#C0392B" />
                <circle cx={14} cy={10} r={13} fill="#C0392B" />
              </g>
            }
          />
          <Sintoma
            y={990}
            op={aparece(t, T.diarrea)}
            texto="diarrea"
            icono={<path d="M -20 -40 Q 40 -40 34 6 Q 30 44 -10 40 Q -40 36 -30 6 Q -26 -10 -20 -40 Z" fill="#E87A7A" />}
          />
          <Sintoma
            y={1150}
            op={aparece(t, T.confusion)}
            texto="confusión mental"
            icono={<path d="M 0 0 m -6 0 a 6 6 0 1 1 12 0 a 14 14 0 1 1 -28 0 a 22 22 0 1 1 44 0 a 30 30 0 1 1 -60 0" fill="none" stroke="#C080FF" strokeWidth={6} />}
          />
        </g>
      </Lienzo>
    </>
  );
};

// G. Durante siglos nadie supo por qué
export const Siglos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.durante, T.eso], [1, 1.05])}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Texto key={i} x={200 + (i % 3) * 340} y={820 + Math.floor(i / 3) * 360 + 14 * Math.sin(t * 3 + i)} size={140} color={C.purpleLight} op={aparece(t, T.durante + i * 0.15) * 0.8}>
            ?
          </Texto>
        ))}
        <Cifra x={540} y={1100} texto="siglos" sub="sin saber la causa" op={aparece(t, T.siglos)} color={C.white} w={460} />
      </Lienzo>
    </>
  );
};

// H. Cierre: por eso la tortilla lleva cal (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
