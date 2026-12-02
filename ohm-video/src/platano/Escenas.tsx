import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/platano/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin marcas.
export const T = {
  platano: 0.76, // plátano
  dulces: 1.72, // dulces
  final: 4.36, // final
  desaparecido: 5.46, // desaparecido
  sabor: 7.86, // sabor
  acetato: 9.96, // acetato
  real: 13.18, // real
  pero: 13.88, // Pero
  variedad: 15.62, // variedad
  mundo: 18.98, // mundo
  dulce: 21.38, // dulce
  aroma: 22.38, // aroma
  anos: 24.04, // años
  hongo: 25.12, // hongo
  plantaciones: 27.34, // plantaciones
  productores: 28.42, // productores
  hoy: 31.24, // hoy
  eso: 31.90, // eso
  abuelos: 33.86, // abuelos
  fin: 35.26, // FIN
};

const AMARILLO = "#F6D24A";

// Plátano curvo; grueso = más ancho (Gros Michel)
const Platano: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly grueso?: number; readonly color?: string }> = ({ x, y, s = 1, r = 0, grueso = 1, color = AMARILLO }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M -170 -40 Q 0 ${50 * grueso} 170 -40 Q 0 ${170 + 50 * grueso} -170 -40 Z`} fill={color} stroke="#C8A030" strokeWidth={4} />
    <path d="M -170 -40 l -22 -10 l 6 -16 l 24 12 Z" fill="#6A5020" />
    <path d="M 170 -40 l 10 -6 l 4 10 Z" fill="#3A2A10" />
    <path d={`M -120 0 Q 0 ${80 * grueso} 120 0`} stroke="#FFF2A0" strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);

// Caramelo envuelto
const Caramelo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -80 0 L -130 -40 L -130 40 Z" fill={AMARILLO} opacity={0.85} />
    <path d="M 80 0 L 130 -40 L 130 40 Z" fill={AMARILLO} opacity={0.85} />
    <ellipse cx={0} cy={0} rx={84} ry={50} fill={AMARILLO} />
    <path d="M -50 -20 Q 0 -40 50 -20" stroke="#FFF6C8" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Caramelo x={330} y={1000 + 10 * Math.sin(t * 2)} s={1.5} r={-10} />
    <Platano x={760} y={1000} s={1.1} r={-20} />
    <Texto x={545} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no sabe a plátano?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dulces], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AMARILLO} />
    </>
  );
};

// B. Los dulces de plátano saben distinto + bucle abierto (el plátano desaparecido)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dulces, T.sabor], [1, 1.05])}>
        {new Array(7).fill(0).map((_, i) => (
          <Caramelo key={i} x={160 + (i % 4) * 250 + (i > 3 ? 125 : 0)} y={900 + Math.floor(i / 4) * 200} s={0.9} r={random(`cr${i}`) * 60 - 30} />
        ))}
        <g opacity={aparece(t, T.desaparecido)}>
          <Platano x={540} y={1340} s={0.9} grueso={1.4} color="#E8C860" />
          <Texto x={540} y={1250} size={100} color={C.yellow}>
            ?
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.sabor} texto="el plátano desaparecido: al final" />
      </Lienzo>
    </>
  );
};

// C. El sabor artificial se basa en el acetato de isoamilo, que también tiene el plátano real
export const Molecula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const atomos = [
    [0, 0, "#8A90A4"], [80, -46, "#8A90A4"], [160, 0, "#8A90A4"], [240, -46, "#E8414F"], [240, -136, "#E8414F"], [320, 0, "#8A90A4"],
    [-80, -46, "#8A90A4"], [-160, 0, "#8A90A4"], [-240, -46, "#8A90A4"], [-160, 90, "#8A90A4"],
  ] as const;
  const enlaces = [[0, 1], [1, 2], [2, 3], [3, 5], [3, 4], [0, 6], [6, 7], [7, 8], [7, 9]];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sabor, T.pero], [1, 1.05])}>
        <g transform={`translate(540 880) rotate(${Math.sin(t) * 6})`} opacity={aparece(t, T.acetato - 0.3)}>
          {enlaces.map(([a, b], i) => (
            <line key={i} x1={atomos[a][0]} y1={atomos[a][1]} x2={atomos[b][0]} y2={atomos[b][1]} stroke="#C8CED8" strokeWidth={12} />
          ))}
          {atomos.map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r={30} fill={c} filter="url(#brillo)" />
          ))}
        </g>
        <Texto x={540} y={640} size={48} color={AMARILLO} op={aparece(t, T.acetato)}>
          acetato de isoamilo
        </Texto>
        <g opacity={aparece(t, T.real)}>
          <Caramelo x={300} y={1240} s={0.9} />
          <Platano x={780} y={1240} s={0.8} r={-10} />
          <Texto x={540} y={1250} size={60} color={C.white}>
            =
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.acetato} x={860} y={820} tam={90} color={AMARILLO} />
    </>
  );
};

// D. Se dice que se parece más al Gros Michel: el de casi todo el mundo, más dulce y aromático
export const GrosMichel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.anos], [1, 1.05])}>
        <g opacity={aparece(t, T.pero) * (1 - aparece(t, T.variedad - 0.3))}>
          <Caramelo x={540} y={1000} s={1.4} />
          <Texto x={540} y={780} size={44} color={C.white}>
            se parece más a...
          </Texto>
        </g>
        <g opacity={aparece(t, T.variedad - 0.3)}>
          <Platano x={540} y={980} s={1.5} r={-12} grueso={1.5} color="#F2C840" />
          <Tarjeta x={240} y={560} w={600} h={130}>
            <Texto x={540} y={642} size={60} color={AMARILLO}>
              Gros Michel
            </Texto>
          </Tarjeta>
        </g>
        <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.mundo)}>
          el de casi todo el mundo, hasta 1950
        </Texto>
        <Texto x={330} y={1300} size={40} color="#FF8AC0" op={aparece(t, T.dulce)}>
          + dulce
        </Texto>
        <Texto x={760} y={1300} size={40} color={C.cyan} op={aparece(t, T.aroma)}>
          + aroma
        </Texto>
        <Particulas t={t} d={T.aroma} x={540} y={960} n={30} semilla="aro" angulo={-90} apertura={120} velocidad={200} gravedad={-40} vida={1.2} duracion={0.8} colores={[AMARILLO, "#FFFFFF"]} />
      </Lienzo>
    </>
  );
};

// E. En los años cincuenta, el mal de Panamá arrasó las plantaciones y cambiaron al Cavendish
export const Hongo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const seca = interpolate(t, [T.plantaciones - 0.4, T.plantaciones + 0.8], [0, 1], clamp);
  const cambio = aparece(t, T.productores);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.anos, T.eso], [1, 1.05])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#3A2A1A" />
        <g opacity={1 - cambio}>
          {[180, 420, 660, 900].map((x, i) => (
            <g key={x} transform={`translate(${x} 1300) rotate(${seca * (i % 2 ? 14 : -14)})`}>
              <rect x={-14} y={-360} width={28} height={360} fill="#6A8A3A" />
              {[-60, -20, 20, 60].map((a) => (
                <path key={a} d="M 0 -360 q 90 -40 150 30" stroke={seca > 0.5 ? "#8A7A3A" : "#3DBE6A"} strokeWidth={26} fill="none" strokeLinecap="round" transform={`rotate(${a + seca * 40} 0 -360)`} />
              ))}
            </g>
          ))}
          <Particulas t={t} d={T.hongo} x={540} y={1200} n={60} semilla="hon" angulo={-90} apertura={180} velocidad={260} gravedad={20} vida={1.6} duracion={1.4} tam={6} colores={["#C8B060", "#8A7A3A"]} brillo={false} />
          <Texto x={540} y={620} size={48} color="#C8B060" op={aparece(t, T.hongo)}>
            mal de Panamá (un hongo)
          </Texto>
        </g>
        <g opacity={cambio}>
          <Platano x={300} y={980} s={0.9} grueso={1.5} color="#B8A060" />
          <Cruz x={300} y={980} s={80} />
          <Texto x={300} y={1150} size={34} color={C.grey}>
            Gros Michel
          </Texto>
          <Platano x={780} y={980} s={0.9} grueso={0.9} />
          <Texto x={780} y={1150} size={34} color={AMARILLO}>
            Cavendish
          </Texto>
          <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.hoy)}>
            el que comemos hoy
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.productores} x={780} y={980} r={220} color={AMARILLO} />
    </>
  );
};

// F. Cierre: esos dulces saben al plátano de tus abuelos, no al tuyo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Texto x={540} y={1340} size={40} color={C.white} op={aparece(t, T.abuelos)}>
        el plátano de tus abuelos
      </Texto>
    </Lienzo>
  );
};
