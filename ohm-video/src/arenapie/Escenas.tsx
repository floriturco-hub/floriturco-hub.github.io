import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arenapie/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dilatancia de Reynolds: al pisar, los granos compactos se separan, los huecos crecen y chupan el agua.
export const T = {
  orilla: 2.11, // orilla
  pisarla: 4.73, // pisarla
  circulo: 6.91, // círculo
  final: 8.80, // final
  empuja: 11.86, // empuja
  contrario: 14.33, // contrario
  apretados: 17.09, // apretados
  pisas: 20.00, // pisas
  separan: 25.02, // separan
  yp: 26.21, // ¿Y
  huecos: 28.44, // huecos
  chupan: 31.24, // chupan
  levantas: 33.96, // levantas
  sube: 36.87, // sube
  eso: 38.15, // eso
  fin: 39.56, // FIN
};

const MOJADA = "#8A7450";
const SECA = "#E8D4A8";

// Huella con halo seco de intensidad `h`
const Huella: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly h: number; readonly pie?: number }> = ({ x, y, s = 1, h, pie = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={150} ry={230} fill={SECA} opacity={h} />
    <g opacity={pie}>
      <ellipse cy={40} rx={60} ry={110} fill="#6A5438" />
      {[-45, -20, 5, 28, 48].map((dx, i) => (
        <circle key={i} cx={dx} cy={-95 + Math.abs(dx) * 0.4} r={14 - i * 1.5} fill="#6A5438" />
      ))}
    </g>
  </g>
);

// Granos: `sep` 0 = apretados (hexagonal), 1 = separados; `agua` en los huecos
const Granos: React.FC<{ readonly sep: number; readonly agua: number }> = ({ sep, agua }) => (
  <g>
    <rect x={190} y={760} width={700} height={620} fill="#4A8AD8" opacity={agua * 0.6} />
    {Array.from({ length: 30 }, (_, i) => {
      const f = Math.floor(i / 6);
      const c = i % 6;
      const d = 100 + 26 * sep;
      return <circle key={i} cx={250 + c * d + (f % 2) * d * 0.5 - 13 * sep * 3} cy={820 + f * d * 0.87 * (1 + 0.08 * sep)} r={50} fill="#D8B878" stroke="#A88A50" strokeWidth={3} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={MOJADA} />
    <rect x={-60} y={560} width={1200} height={960} fill="#FFFFFF" opacity={0.08 + 0.04 * Math.sin(t * 3)} />
    <Huella x={540} y={1060} h={1} />
    <Texto x={860} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta arena se seca?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.orilla], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={SECA} />
    </>
  );
};

// B. En la orilla la arena mojada brilla; al pisar, círculo seco y claro + bucle abierto (el truco de los granos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.orilla, T.empuja], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MOJADA} />
        <path d={`M -60 ${640 + 10 * Math.sin(t * 2)} q 300 40 600 0 t 600 0 L 1140 560 L -60 560 Z`} fill="#4A8AD8" opacity={0.7} />
        <Huella x={540} y={1100} h={interpolate(t, [T.pisarla, T.circulo + 0.5], [0, 1], clamp)} pie={aparece(t, T.pisarla)} />
        <BucleAbierto t={t} d={T.final} hasta={T.empuja} texto="el truco de los granos: al final" />
      </Lienzo>
      <Onda t={t} d={T.circulo} x={540} y={1100} r={240} color={SECA} />
    </>
  );
};

// C. Parece que el pie empuja el agua afuera, pero es al revés
export const Reves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.empuja, T.apretados], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MOJADA} />
      <Huella x={540} y={1060} h={1} />
      <g opacity={aparece(t, T.empuja) * (1 - aparece(t, T.contrario))}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + 0.4;
          return <Flecha key={i} x1={540 + 170 * Math.cos(a)} y1={1060 + 240 * Math.sin(a)} x2={540 + 300 * Math.cos(a)} y2={1060 + 360 * Math.sin(a)} color="#4A8AD8" />;
        })}
      </g>
      <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.contrario)}>
        <Texto x={540} y={666} size={42} color={C.yellow}>
          ¡justo lo contrario!
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Los granos mojados están muy apretados; al pisar no pueden apretarse más: se montan y se separan
export const Separa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.apretados, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A2A18" />
        <Granos sep={interpolate(t, [T.pisas + 0.6, T.separan + 0.5], [0, 1], clamp)} agua={1} />
        <Flecha x1={540} y1={600} x2={540} y2={720} color={C.white} grosor={10} op={aparece(t, T.pisas)} />
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.apretados) * (1 - aparece(t, T.pisas))}>
          granos muy apretados
        </Texto>
        <Texto x={540} y={1460} size={40} color={C.yellow} op={aparece(t, T.separan)}>
          se separan un poco
        </Texto>
      </Lienzo>
    </>
  );
};

// E. ¿Y el truco? Aparecen huecos más grandes que chupan el agua de la superficie hacia abajo
export const Huecos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.levantas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A2A18" />
        <rect x={190} y={760} width={700} height={interpolate(t, [T.chupan, T.chupan + 1.2], [0, 140], clamp)} fill={SECA} opacity={0.6} />
        <Granos sep={1} agua={1 - 0.4 * aparece(t, T.chupan)} />
        <Texto x={540} y={660} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el truco?
        </Texto>
        <g opacity={aparece(t, T.chupan)}>
          {[340, 540, 740].map((x) => (
            <Flecha key={x} x1={x} y1={800} x2={x} y2={1100} color="#7AC0FF" grosor={8} />
          ))}
        </g>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.huecos)}>
          <Texto x={540} y={1446} size={40} color={C.white}>
            huecos que chupan el agua
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.chupan} x={540} y={800} tam={70} color="#7AC0FF" />
    </>
  );
};

// F. Al levantar el pie los granos se juntan y el agua sube otra vez
export const Vuelve: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.levantas, T.eso], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MOJADA} />
      <Huella x={540} y={1060} h={1 - aparece(t, T.sube)} pie={1 - aparece(t, T.levantas)} />
      <Texto x={540} y={1440} size={40} color={C.white} op={aparece(t, T.sube)}>
        el agua sube otra vez
      </Texto>
    </Lienzo>
  );
};

// G. Cierre: por eso esta arena se seca (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
