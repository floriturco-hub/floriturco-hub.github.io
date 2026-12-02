import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mapstrafico/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Mapa genérico: sin logos ni interfaz de ninguna app.
export const T = {
  trafico: 1.12, // tráfico
  no: 1.90, // No
  camaras: 2.30, // cámaras
  final: 3.84, // final
  artista: 4.66, // artista
  atasco: 5.66, // atasco
  celulares: 7.58, // celulares
  la: 8.68, // La
  clave: 8.86, // clave
  tu: 9.56, // tú
  los: 10.28, // Los
  ubicacion: 11.18, // ubicación
  envian: 12.04, // envían
  anonima: 13.36, // anónima
  rapido: 15.34, // rápido
  si: 16.52, // Si
  avenida: 16.90, // avenida
  despacio: 18.52, // despacio
  rojo: 20.10, // rojo
  rapido2: 21.04, // rápido
  verde: 21.82, // verde
  ademas: 22.44, // Además
  compara: 23.06, // compara
  normalmente: 23.96, // normalmente
  hora: 25.66, // hora
  tardaras: 27.10, // tardarás
  en: 27.94, // En
  artista2: 29.06, // artista
  weckert: 29.82, // Weckert
  carrito: 32.36, // carrito
  despacio2: 33.32, // despacio
  berlin: 34.94, // Berlín
  y: 35.66, // Y
  marco: 35.98, // marcó
  atasco2: 36.64, // atasco
  rojo2: 37.12, // rojo
  fin: 37.44, // FIN
};

const VERDE = "#3DDC84";
const ROJO = "#FF4A4A";
const AV = 1040; // y de la avenida principal

// Mapa oscuro con calles; color de la avenida (de verde a rojo)
const Mapa: React.FC<{ readonly color?: string; readonly tramo?: number }> = ({ color = "#8A90A4", tramo = 1 }) => (
  <g>
    <rect x={40} y={560} width={1000} height={900} rx={40} fill="#1A2030" />
    {[700, 860, 1220, 1360].map((y) => (
      <line key={y} x1={40} y1={y} x2={1040} y2={y} stroke="#2E3648" strokeWidth={18} />
    ))}
    {[200, 380, 700, 880].map((x) => (
      <line key={x} x1={x} y1={560} x2={x} y2={1460} stroke="#2E3648" strokeWidth={18} />
    ))}
    <rect x={420} y={600} width={220} height={160} rx={16} fill="#1E3A2A" />
    <rect x={720} y={1100} width={140} height={90} rx={12} fill="#1E2A4A" />
    <line x1={40} y1={AV} x2={1040} y2={AV} stroke="#3A4258" strokeWidth={40} />
    <line x1={40} y1={AV} x2={40 + 1000 * tramo} y2={AV} stroke={color} strokeWidth={26} strokeLinecap="round" filter="url(#brillo)" />
  </g>
);

const Celular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pin?: boolean }> = ({ x, y, s = 1, pin = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-90} width={100} height={180} rx={18} fill="#2A2F3A" stroke="#8A90A4" strokeWidth={5} />
    <rect x={-40} y={-74} width={80} height={140} rx={8} fill="#3A6AA8" />
    {pin ? <path d="M 0 30 C -26 0 -26 -40 0 -40 C 26 -40 26 0 0 30 Z" fill={ROJO} /> : null}
    {pin ? <circle cx={0} cy={-14} r={9} fill="#FFFFFF" /> : null}
  </g>
);

// Puntos (teléfonos) que avanzan por la avenida
const Puntos: React.FC<{ readonly t: number; readonly n: number; readonly vel: number; readonly color: string; readonly semilla: string; readonly op?: number }> = ({ t, n, vel, color, semilla, op = 1 }) => (
  <g opacity={op}>
    {new Array(n).fill(0).map((_, i) => {
      const x = 60 + ((random(`${semilla}${i}`) * 960 + t * vel) % 960);
      const y = AV + (random(`${semilla}y${i}`) - 0.5) * 22;
      return <circle key={i} cx={x} cy={y} r={7} fill={color} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mapa color={ROJO} />
    <Puntos t={t} n={30} vel={20} color="#FFFFFF" semilla="ini" />
    <Texto x={540} y={940} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sabe el mapa que hay tráfico?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.no], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. No tiene cámaras en cada calle + bucle abierto (el atasco falso con 99 celulares)
export const Camaras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.no, T.la], [1, 1.05])}>
        <Mapa />
        <g transform="translate(540 1000)" opacity={aparece(t, T.camaras) * (1 - aparece(t, T.artista - 0.3))}>
          <rect x={-120} y={-70} width={240} height={140} rx={20} fill="#2A2F3A" />
          <circle cx={-120} cy={0} r={50} fill="#5FC8FF" />
          <Cruz x={0} y={0} s={130} op={aparece(t, T.camaras + 0.5)} />
        </g>
        <g opacity={aparece(t, T.artista)}>
          {/* carrito con muchos celulares */}
          <rect x={340} y={1100} width={400} height={160} rx={16} fill="#C83A3A" />
          {new Array(12).fill(0).map((_, i) => (
            <rect key={i} x={360 + (i % 6) * 62} y={1080 - Math.floor(i / 6) * 40} width={50} height={80} rx={8} fill="#2A2F3A" stroke="#8A90A4" strokeWidth={3} />
          ))}
          <circle cx={400} cy={1290} r={30} fill="#1A1A1A" />
          <circle cx={680} cy={1290} r={30} fill="#1A1A1A" />
          <line x1={740} y1={1120} x2={830} y2={1040} stroke="#C8CED8" strokeWidth={10} strokeLinecap="round" />
          <Texto x={540} y={900} size={52} color={C.yellow} op={aparece(t, T.celulares - 0.4)}>
            99 celulares
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.la} texto="el atasco falso: al final" />
      </Lienzo>
    </>
  );
};

// C. La clave eres tú
export const Clave: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.la, T.los], [1, 1.08])}>
        <Persona x={420} y={1250} s={1.4} color={C.purpleLight} />
        <Celular x={640} y={1000} s={1.3} />
        <Texto x={540} y={640} size={72} color={C.yellow} op={aparece(t, T.clave)}>
          la clave eres tú
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tu} x={640} y={900} tam={110} color={C.yellow} />
    </>
  );
};

// D. Los celulares con ubicación activada envían, de forma anónima, dónde están y qué tan rápido van
export const Envio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.los, T.si], [1, 1.04])}>
        {/* servidor / nube */}
        <g transform="translate(540 700)" opacity={aparece(t, T.envian - 0.2)}>
          <ellipse cx={0} cy={0} rx={190} ry={90} fill="#C8D2E4" />
          <circle cx={-80} cy={-50} r={70} fill="#C8D2E4" />
          <circle cx={60} cy={-70} r={90} fill="#C8D2E4" />
          <Texto x={0} y={30} size={34} color="#2A3448">
            servidores
          </Texto>
        </g>
        {[180, 400, 680, 900].map((x, i) => (
          <g key={x} opacity={aparece(t, T.ubicacion + i * 0.15)}>
            <Celular x={x} y={1250} s={0.9} />
            {t > T.envian
              ? [0, 1, 2].map((k) => {
                  const u = ((t - T.envian) * 0.9 + k / 3 + i * 0.2) % 1;
                  const px = x + (540 - x) * u;
                  const py = 1150 - (1150 - 790) * u;
                  return <circle key={k} cx={px} cy={py} r={9} fill={C.cyan} opacity={1 - u * 0.5} filter="url(#brillo)" />;
                })
              : null}
          </g>
        ))}
        <Tarjeta x={190} y={1390} w={700} h={100} op={aparece(t, T.anonima)}>
          <Texto x={540} y={1455} size={34} color={C.white}>
            anónimo: posición + velocidad
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// E. Si cientos van despacio, la avenida se pinta de rojo; si van rápido, de verde
export const Colores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rapido = t > T.rapido2 - 0.2;
  const color = t < T.rojo - 0.2 ? "#8A90A4" : rapido ? VERDE : ROJO;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.si, T.ademas], [1, 1.04])}>
        <Mapa color={color} />
        <Puntos t={t} n={rapido ? 14 : 44} vel={rapido ? 260 : 18} color="#FFFFFF" semilla={rapido ? "r" : "l"} op={aparece(t, T.avenida)} />
        <Texto x={540} y={940} size={44} color={rapido ? VERDE : ROJO} op={aparece(t, T.despacio)}>
          {rapido ? "van rápido → verde" : "van despacio → rojo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.rojo} x={540} y={AV} r={300} color={ROJO} />
      <Onda t={t} d={T.verde} x={540} y={AV} r={300} color={VERDE} />
    </>
  );
};

// F. Compara con lo normal en esa calle a esa hora para calcular cuánto tardarás
export const Historial: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.compara, T.hora + 0.4], [0, 1], clamp);
  const curva = new Array(25).fill(0).map((_, i) => {
    const h = i;
    const v = 0.25 + 0.5 * Math.exp(-((h - 8) ** 2) / 4) + 0.6 * Math.exp(-((h - 18) ** 2) / 5);
    return `${140 + i * 33},${1240 - v * 380}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.en], [1, 1.04])}>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.compara)}>
          lo normal en esa calle a esa hora
        </Texto>
        <line x1={140} y1={1240} x2={940} y2={1240} stroke={C.grey} strokeWidth={4} />
        <polyline points={curva.slice(0, Math.max(2, Math.round(25 * p))).join(" ")} fill="none" stroke={C.orange} strokeWidth={8} strokeLinecap="round" filter="url(#brillo)" />
        {[0, 6, 12, 18, 24].map((h) => (
          <Texto key={h} x={140 + h * 33} y={1290} size={28} color={C.grey}>
            {`${h} h`}
          </Texto>
        ))}
        <line x1={140 + 18 * 33} y1={760} x2={140 + 18 * 33} y2={1240} stroke={C.yellow} strokeWidth={4} strokeDasharray="10 10" opacity={aparece(t, T.hora)} />
        <g opacity={aparece(t, T.tardaras - 0.4)}>
          <Reloj x={300} y={830} r={80} frac={0.4} color={C.cyan} />
          <Texto x={560} y={850} size={56} color={C.cyan}>
            25 min
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// G. En 2020 Simon Weckert llevó 99 celulares en un carrito, despacio, por una calle vacía de Berlín
export const Weckert: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.carrito, T.y + 1.5], [140, 700], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.y], [1, 1.04])}>
        {/* calle vacía */}
        <rect x={-60} y={1100} width={1200} height={300} fill="#3A3F4C" />
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={-40 + i * 160} y={1240} width={90} height={14} fill="#E9EEF5" opacity={0.7} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={-20 + i * 230} y={760 - (i % 2) * 80} width={190} height={340 + (i % 2) * 80} fill="#2A2440" />
        ))}
        <Cifra x={540} y={640} texto="2020" sub="Simon Weckert, artista" op={aparece(t, T.en)} color={C.yellow} w={560} />
        <g opacity={aparece(t, T.carrito - 0.3)}>
          <g transform={`translate(${x} 0)`}>
            <rect x={-130} y={1150} width={260} height={110} rx={14} fill="#C83A3A" />
            {new Array(8).fill(0).map((_, i) => (
              <rect key={i} x={-120 + (i % 4) * 62} y={1110 - Math.floor(i / 4) * 34} width={50} height={70} rx={8} fill="#2A2F3A" stroke="#8A90A4" strokeWidth={3} />
            ))}
            <circle cx={-90} cy={1280} r={24} fill="#1A1A1A" />
            <circle cx={90} cy={1280} r={24} fill="#1A1A1A" />
            <Persona x={-210} y={1290} s={0.8} color={C.purpleLight} />
          </g>
        </g>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.berlin)}>
          calle vacía de Berlín
        </Texto>
      </Lienzo>
    </>
  );
};

// H. Y el mapa marcó un atasco en rojo
export const Atasco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tramo = interpolate(t, [T.marco, T.rojo2 + 0.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.fin + 0.5], [1, 1.1])}>
        <Mapa color={ROJO} tramo={tramo} />
        <Puntos t={t} n={1} vel={10} color="#FFFFFF" semilla="w" />
        <Texto x={540} y={940} size={56} color={ROJO} op={aparece(t, T.atasco2 - 0.2)}>
          ¡atasco!
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.rojo2} color={ROJO} />
    </>
  );
};
