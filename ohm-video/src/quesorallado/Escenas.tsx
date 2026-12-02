import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/quesorallado/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin marcas.
export const T = {
  madera: 1.10, // madera
  etiqueta: 2.26, // etiqueta
  celulosa: 2.84, // celulosa
  final: 3.98, // final
  peligroso: 5.00, // peligroso
  rallas: 6.06, // rallas
  grumos: 8.60, // grumos
  evitarlo: 9.56, // evitarlo
  antiaglomerante: 11.58, // antiaglomerante
  hebra: 14.48, // hebra
  humedad: 15.50, // humedad
  usados: 16.74, // usados
  celulosa2: 17.50, // celulosa
  plantas: 18.96, // plantas
  madera2: 20.18, // madera
  algodon: 20.88, // algodón
  misma: 21.88, // misma
  verduras: 23.14, // verduras
  digiere: 24.66, // digiere
  permite: 27.00, // permite
  peligrosa: 29.16, // peligrosa
  puro: 31.56, // puro
  casa: 32.84, // casa
  tu2: 33.46, // Tu
  fin: 35.62, // FIN
};

const QUESO = "#F6D24A";

// Hebras de queso; junta = 0 sueltas .. 1 grumo; polvo = 0..1
const Hebras: React.FC<{ readonly x: number; readonly y: number; readonly junta?: number; readonly polvo?: number; readonly n?: number; readonly s?: number }> = ({ x, y, junta = 0, polvo = 0, n = 26, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {new Array(n).fill(0).map((_, i) => {
      const sx = (random(`hx${i}`) - 0.5) * 520;
      const sy = (random(`hy${i}`) - 0.5) * 240;
      const px = sx * (1 - 0.7 * junta);
      const py = sy * (1 - 0.7 * junta);
      const r = random(`hr${i}`) * 180;
      return (
        <g key={i} transform={`translate(${px} ${py}) rotate(${r})`}>
          <rect x={-46} y={-7} width={92} height={14} rx={7} fill={QUESO} />
          <rect x={-46} y={-7} width={92} height={14} rx={7} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="3 5" opacity={polvo} />
        </g>
      );
    })}
  </g>
);

const Bolsa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -140 -200 L 140 -200 L 160 200 L -160 200 Z" fill="#3A6AA8" />
    <rect x={-140} y={-220} width={280} height={30} rx={8} fill="#2A4A88" />
    <ellipse cx={0} cy={20} rx={100} ry={70} fill="#E9F2FF" opacity={0.4} />
    <Hebras x={0} y={20} s={0.3} n={14} />
    <rect x={-110} y={120} width={220} height={50} rx={10} fill="#F2F4F8" />
    <text x={0} y={155} textAnchor="middle" fontSize={26} fontWeight={800} fill="#2A3448" fontFamily="sans-serif">
      QUESO RALLADO
    </text>
  </g>
);

const Tronco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#8A5A30" />
    <ellipse cx={150} cy={0} rx={40} ry={60} fill="#D8A870" />
    {[20, 34, 48].map((r) => (
      <ellipse key={r} cx={150} cy={0} rx={r * 0.6} ry={r} fill="none" stroke="#A8784A" strokeWidth={4} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Bolsa x={330} y={1040} s={1.1} />
    <Tronco x={760} y={1080} s={0.9} />
    <Texto x={560} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <Particulas t={t % 1.6} d={0} x={760} y={1000} n={10} semilla={`m${Math.floor(t / 1.6)}`} angulo={-90} apertura={80} velocidad={120} gravedad={200} vida={1.2} duracion={1.2} tam={5} colores={["#D8A870"]} brillo={false} />
  </>
);

// A. Gancho: ¿tu queso rallado lleva madera?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.etiqueta], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={QUESO} />
    </>
  );
};

// B. En la etiqueta dice celulosa + bucle abierto (si es peligroso)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.etiqueta, T.rallas], [1, 1.06])}>
        <Bolsa x={540} y={1060} s={1.4} />
        <Tarjeta x={190} y={760} w={700} h={110} op={aparece(t, T.celulosa - 0.2)}>
          <Texto x={540} y={830} size={40} color={C.white}>
            ingredientes: queso, celulosa
          </Texto>
        </Tarjeta>
        <BucleAbierto t={t} d={T.final} hasta={T.rallas} texto="si es peligroso: al final" />
      </Lienzo>
    </>
  );
};

// C. Al rallar, los pedacitos se pegan y forman grumos
export const Grumos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rallas, T.evitarlo], [1, 1.05])}>
        <Hebras x={540} y={1050} junta={interpolate(t, [T.rallas + 0.5, T.grumos + 0.6], [0, 1], clamp)} />
        <Texto x={540} y={640} size={44} color={C.white} op={aparece(t, T.rallas)}>
          los pedacitos se pegan
        </Texto>
        <Texto x={540} y={1360} size={44} color={C.red} op={aparece(t, T.grumos)}>
          ...y forman grumos
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Un antiaglomerante: polvo fino que recubre cada hebra y absorbe la humedad
export const Polvo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.evitarlo, T.usados], [1, 1.05])}>
        <Hebras x={540} y={1060} junta={1 - aparece(t, T.hebra)} polvo={aparece(t, T.hebra)} />
        <Tarjeta x={190} y={580} w={700} h={110} op={aparece(t, T.antiaglomerante - 0.2)}>
          <Texto x={540} y={650} size={46} color={C.yellow}>
            antiaglomerante
          </Texto>
        </Tarjeta>
        <Particulas t={t} d={T.antiaglomerante} x={540} y={760} n={60} semilla="pol" angulo={90} apertura={90} velocidad={200} gravedad={300} vida={1.2} duracion={1.2} tam={4} colores={["#FFFFFF"]} brillo={false} />
        <Texto x={540} y={1360} size={40} color={C.cyan} op={aparece(t, T.humedad)}>
          absorbe la humedad
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La celulosa: fibra de las plantas, de la madera o del algodón
export const Celulosa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.usados, T.misma], [1, 1.05])}>
        <Tarjeta x={290} y={580} w={500} h={110} op={aparece(t, T.celulosa2 - 0.2)}>
          <Texto x={540} y={650} size={52} color={C.yellow}>
            celulosa
          </Texto>
        </Tarjeta>
        <Texto x={540} y={760} size={38} color={C.white} op={aparece(t, T.plantas)}>
          la fibra de las plantas
        </Texto>
        {/* cadena de glucosas */}
        <g opacity={aparece(t, T.plantas)}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <polygon points={`${200 + i * 130},860 ${240 + i * 130},840 ${280 + i * 130},860 ${280 + i * 130},900 ${240 + i * 130},920 ${200 + i * 130},900`} fill="none" stroke="#3DBE6A" strokeWidth={6} />
              {i < 5 ? <line x1={280 + i * 130} y1={880} x2={330 + i * 130} y2={880} stroke="#3DBE6A" strokeWidth={6} /> : null}
            </g>
          ))}
        </g>
        <g opacity={aparece(t, T.madera2)}>
          <Tronco x={300} y={1150} s={0.8} />
          <Texto x={300} y={1280} size={34} color={C.white}>
            madera
          </Texto>
        </g>
        <g opacity={aparece(t, T.algodon)}>
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={740 + (i % 2) * 70} cy={1110 + Math.floor(i / 2) * 60} r={48} fill="#F8F8F2" />
          ))}
          <Texto x={780} y={1280} size={34} color={C.white}>
            algodón
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. Es la misma sustancia de las verduras: no se digiere, se elimina como fibra; se permite en poca cantidad
export const Fibra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.misma, T.peligrosa], [1, 1.05])}>
        <g opacity={aparece(t, T.verduras)}>
          <path d="M 220 1000 Q 240 860 300 820 Q 360 860 380 1000 Z" fill="#3DBE6A" />
          <rect x={280} y={1000} width={40} height={60} fill="#C8E8A0" />
          <circle cx={540} cy={950} r={80} fill="#5AAE4A" />
          <circle cx={500} cy={920} r={40} fill="#6ACE5A" />
          <path d="M 760 1060 L 820 860 L 880 1060 Z" fill="#E88A3A" />
        </g>
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.misma)}>
          la misma sustancia que en las verduras
        </Texto>
        <Texto x={540} y={1200} size={40} color={C.cyan} op={aparece(t, T.digiere)}>
          no se digiere: sale como fibra
        </Texto>
        <Tarjeta x={190} y={1270} w={700} h={100} op={aparece(t, T.permite)}>
          <Texto x={540} y={1335} size={38} color={C.yellow}>
            permitida en cantidades pequeñas
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// G. ¿Es peligrosa? No. Si quieres queso puro, rállalo en casa
export const Respuesta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peligrosa, T.tu2], [1, 1.05])}>
        <Texto x={540} y={760} size={120} color="#3DDC84" op={aparece(t, T.peligrosa + 0.6)}>
          NO
        </Texto>
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.peligrosa)}>
          ¿es peligrosa?
        </Texto>
        <g opacity={aparece(t, T.puro)}>
          {/* rallador */}
          <path d="M 420 1300 L 480 900 L 600 900 L 660 1300 Z" fill="#C8CED8" />
          {new Array(12).fill(0).map((_, i) => (
            <circle key={i} cx={470 + (i % 4) * 40} cy={980 + Math.floor(i / 4) * 90} r={8} fill="#5A6070" />
          ))}
          <rect x={500} y={840} width={80} height={60} rx={20} fill="#2A2F3A" />
          <path d="M 680 1000 L 860 1000 L 860 1120 L 720 1120 Z" fill={QUESO} />
          <Hebras x={540} y={1380} s={0.4} n={14} />
          <Visto x={820} y={880} s={50} op={aparece(t, T.casa)} />
          <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.casa)}>
            rállalo tú en casa
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.peligrosa + 0.6} x={680} y={700} tam={90} color="#3DDC84" />
    </>
  );
};

// H. Cierre: tu queso rallado sí lleva un poco de madera (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tu2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Flecha x1={620} y1={1080} x2={480} y2={1060} color={C.yellow} op={aparece(t, T.tu2 + 0.6)} />
      </Lienzo>
      <Onda t={t} d={T.tu2 + 0.6} x={330} y={1040} r={220} color={C.yellow} />
    </>
  );
};
