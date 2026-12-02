import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/chicle/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  anos: 1.38, // años
  nino: 3.34, // niño
  final: 4.08, // final
  verdad: 5.76, // verdad
  base: 6.60, // base
  goma: 7.68, // goma
  digerir: 9.16, // digerir
  cierto: 10.18, // cierto
  intestino: 11.14, // intestino
  guarda: 12.08, // guarda
  musculos: 12.92, // músculos
  empujan: 14.32, // empujan
  semillas: 18.22, // semillas
  sale: 20.16, // sale
  demas: 21.56, // demás
  raros: 23.20, // raros
  muchisimos: 24.50, // muchísimos
  bola: 27.26, // bola
  tapa: 27.70, // tapa
  cuanto: 28.58, // Cuánto
  dias: 30.74, // días
  comida: 31.94, // comida
  tragar2: 32.60, // Tragar
  fin: 34.54, // FIN
};

const ROSA = "#F28AB8";

const Chicle: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -20 Q -50 -40 -20 -40 Q 0 -50 20 -38 Q 50 -40 44 -10 Q 52 20 24 32 Q 0 44 -24 32 Q -52 20 -40 -20 Z" fill={ROSA} />
    <path d="M -20 -20 Q 0 -30 16 -18" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);

const Calendario: React.FC<{ readonly x: number; readonly y: number; readonly texto: string; readonly s?: number; readonly color?: string }> = ({ x, y, texto, s = 1, color = C.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-120} width={260} height={250} rx={20} fill="#F2F4F8" />
    <rect x={-130} y={-120} width={260} height={60} rx={20} fill={color} />
    <rect x={-80} y={-140} width={14} height={40} rx={7} fill="#5A6070" />
    <rect x={66} y={-140} width={14} height={40} rx={7} fill="#5A6070" />
    <text x={0} y={56} textAnchor="middle" fontSize={60} fontWeight={800} fill="#2A3448" fontFamily="sans-serif">
      {texto}
    </text>
  </g>
);

// Tubo intestinal con contenido que avanza (k = desplazamiento)
const Tubo: React.FC<{ readonly t: number; readonly bola?: number }> = ({ t, bola = 0 }) => {
  const camino = "M 120 820 C 400 760 700 900 960 840 C 1100 800 1000 1000 840 1000 C 600 1000 400 960 240 1060 C 100 1150 220 1280 460 1260 C 700 1240 860 1300 960 1380";
  return (
    <g>
      <path d={camino} fill="none" stroke="#C86A7A" strokeWidth={110} strokeLinecap="round" />
      <path d={camino} fill="none" stroke="#F2A0A8" strokeWidth={80} strokeLinecap="round" />
      <path d={camino} fill="none" stroke="#D87A8A" strokeWidth={80} strokeDasharray="30 70" strokeDashoffset={-t * 120} strokeLinecap="round" opacity={0.5} />
      {bola > 0 ? <circle cx={600} cy={990} r={50 * bola} fill={ROSA} stroke="#C85A8A" strokeWidth={6} /> : null}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const b = 0.5 + 0.5 * Math.sin(t * 2);
  return (
    <>
      <Persona x={360} y={1300} s={1.3} color={C.purpleLight} />
      <circle cx={430} cy={1100} r={30 + 50 * b} fill={ROSA} opacity={0.9} />
      <Calendario x={790} y={1000} texto="7 años" s={1} />
      <Texto x={790} y={760} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿tragar chicle dura siete años?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nino], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. Te lo dijeron de niño + bucle abierto (cuánto tarda de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nino, T.base], [1, 1.05])}>
        <Persona x={540} y={1280} s={0.9} color="#8A80C8" />
        <Chicle x={540} y={900} s={2} />
        <Texto x={540} y={1400} size={40} color={C.white} op={aparece(t, T.nino)}>
          «¡no te lo tragues!»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.base} texto="cuánto tarda de verdad: al final" />
      </Lienzo>
    </>
  );
};

// C. La base es una goma que el estómago no puede digerir (eso es cierto)
export const Goma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.base, T.intestino], [1, 1.05])}>
        <path d="M 360 760 Q 300 900 380 1060 Q 480 1240 680 1180 Q 820 1120 780 960 Q 740 820 600 860 Q 480 900 460 760 Z" fill="#E88A9A" opacity={aparece(t, T.digerir - 0.4)} />
        <Chicle x={580} y={1020} s={1.5} />
        <Texto x={540} y={640} size={44} color={ROSA} op={aparece(t, T.goma)}>
          goma base
        </Texto>
        <Texto x={540} y={1340} size={40} color={C.white} op={aparece(t, T.digerir)}>
          el estómago no la digiere
        </Texto>
        <Visto x={540} y={1440} s={40} op={aparece(t, T.cierto)} />
      </Lienzo>
    </>
  );
};

// D. El intestino no la guarda: los músculos empujan todo, se digiera o no (como semillas o fibra)
export const Empuja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = ((t - T.intestino) * 0.12) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.intestino, T.sale], [1, 1.04])}>
        <Tubo t={t} />
        {[0, 0.12, 0.24, 0.36].map((d, i) => {
          const u = (p + d) % 1;
          const x = 140 + u * 820;
          const y = 830 + 520 * u;
          return i === 0 ? <Chicle key={i} x={x} y={y} s={0.6} /> : <ellipse key={i} cx={x} cy={y} rx={14} ry={10} fill={i === 1 ? "#E8D08A" : "#8AA05A"} opacity={aparece(t, T.semillas)} />;
        })}
        <Cruz x={860} y={660} s={50} op={aparece(t, T.guarda)} />
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.guarda)}>
          no la guarda
        </Texto>
        <Texto x={540} y={1470} size={36} color={C.cyan} op={aparece(t, T.empujan)}>
          los músculos lo empujan todo
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El chicle sale junto con todo lo demás
export const Sale: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.sale, T.raros], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sale, T.raros], [1, 1.05])}>
        <Tubo t={t} />
        <Chicle x={700 + 260 * p} y={1300 + 80 * p} s={0.7} />
        <Texto x={540} y={640} size={44} color="#3DDC84" op={aparece(t, T.sale)}>
          sale con todo lo demás
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Solo en casos muy raros, tragando muchísimos chicles seguidos, se forma una bola que tapa el intestino
export const Raros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.min(10, Math.floor(interpolate(t, [T.muchisimos - 0.2, T.bola], [0, 10.99], clamp)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raros, T.cuanto], [1, 1.05])}>
        <Tubo t={0} bola={aparece(t, T.bola)} />
        {new Array(n).fill(0).map((_, i) => (
          <Chicle key={i} x={200 + random(`cx${i}`) * 680} y={620 + random(`cy${i}`) * 100} s={0.5} />
        ))}
        <Texto x={540} y={600} size={36} color={C.grey} op={aparece(t, T.raros)}>
          solo en casos muy raros
        </Texto>
        <Texto x={540} y={1480} size={38} color={C.red} op={aparece(t, T.tapa)}>
          se forma una bola que tapa
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.tapa} x={600} y={990} r={160} color={C.red} />
    </>
  );
};

// G. ¿Cuánto tarda de verdad? Unos días, como cualquier comida
export const Dias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanto, T.tragar2], [1, 1.06])}>
        <Calendario x={300} y={1020} texto="7 años" s={0.8} />
        <Cruz x={300} y={1030} s={100} op={aparece(t, T.dias)} />
        <Calendario x={780} y={1020} texto="días" s={1.1} color="#3DDC84" />
        <Cifra x={540} y={720} texto="unos días" op={aparece(t, T.dias - 0.2)} color="#3DDC84" w={480} />
        <Texto x={540} y={1340} size={38} color={C.white} op={aparece(t, T.comida)}>
          como cualquier otra comida
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dias} x={900} y={900} tam={90} color="#3DDC84" />
      <Particulas t={t} d={T.dias} x={780} y={1000} n={30} semilla="di" velocidad={300} gravedad={400} vida={0.9} duracion={0.2} colores={["#3DDC84", "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: tragar chicle no dura siete años (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tragar2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={790} y={1000} s={110} op={aparece(t, T.tragar2 + 1)} />
    </Lienzo>
  );
};
