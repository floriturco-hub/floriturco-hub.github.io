import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pilotoscomida/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Capitán y copiloto comen platos distintos (y a veces a horas distintas) para que una intoxicación no los deje fuera a los dos.
export const T = {
  cabina: 2.47, // cabina
  nunca: 4.66, // nunca
  final: 6.33, // final
  cualquiera: 9.02, // Cualquiera
  malos: 12.98, // malos
  comida: 14.18, // comida
  vomitos: 15.64, // vómitos
  plato: 18.95, // plato
  juntos: 20.47, // juntos
  horas: 22.69, // horas
  comido: 25.96, // comido
  yp: 26.76, // ¿Y
  capitan: 27.86, // capitán
  distintos: 29.67, // distintos
  eso: 32.18, // eso
  fin: 33.89, // FIN
};

const CABINA = "#2A3448";

const Piloto: React.FC<{ readonly x: number; readonly y: number; readonly malo?: number; readonly gorra?: string }> = ({ x, y, malo = 0, gorra = "#1A2440" }) => (
  <g transform={`translate(${x} ${y}) rotate(${malo * 12})`}>
    <path d="M -110 230 Q -110 60 0 60 Q 110 60 110 230 Z" fill="#F0F0F4" />
    <rect x={-30} y={60} width={60} height={40} fill="#1A2440" />
    <circle cx={0} cy={0} r={70} fill="#E8B898" />
    <circle cx={0} cy={0} r={70} fill="#7ACA5A" opacity={malo * 0.6} />
    <path d="M -76 -26 Q 0 -110 76 -26 Z" fill={gorra} />
    <rect x={-80} y={-34} width={160} height={14} fill="#000" />
    <circle cx={-24} cy={6} r={7} fill="#2A2A2A" />
    <circle cx={24} cy={6} r={7} fill="#2A2A2A" />
  </g>
);

const Plato: React.FC<{ readonly x: number; readonly y: number; readonly comida: string; readonly s?: number }> = ({ x, y, comida, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={110} ry={40} fill="#F0F0F0" stroke="#C8C8C8" strokeWidth={4} />
    <ellipse cy={-10} rx={60} ry={22} fill={comida} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CABINA} />
    <path d="M -60 560 L 1140 560 L 1000 820 L 80 820 Z" fill="#5A8AC8" />
    <Piloto x={300} y={1080 + 2 * Math.sin(t * 2)} />
    <Piloto x={780} y={1080 + 2 * Math.sin(t * 2 + 1)} gorra="#3A4A6A" />
    <Plato x={300} y={1400} comida="#E8A040" s={0.8} />
    <Plato x={780} y={1400} comida="#A0C850" s={0.8} />
    <Texto x={540} y={1000} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los pilotos comen distinto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cabina], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Dos pilotos que casi nunca comen lo mismo + bucle abierto (la regla de las aerolíneas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cabina, T.cualquiera], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <BucleAbierto t={t} d={T.final} hasta={T.cualquiera} texto="la regla que siguen muchas aerolíneas: al final" />
    </Lienzo>
  );
};

// C. Cualquiera puede llevar el avión solo, si no se ponen malos a la vez; una comida en mal estado da vómitos en horas
export const Riesgo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const malo = interpolate(t, [T.juntos - 0.6, T.juntos + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cualquiera, T.horas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CABINA} />
        <Piloto x={300} y={1000} malo={interpolate(t, [T.vomitos, T.vomitos + 0.8], [0, 1], clamp)} />
        <Piloto x={780} y={1000} malo={malo} gorra="#3A4A6A" />
        <g opacity={aparece(t, T.cualquiera) * (1 - aparece(t, T.comida))}>
          <Visto x={300} y={700} s={60} />
          <Visto x={780} y={700} s={60} />
          <Texto x={540} y={1400} size={38} color={C.white}>
            cualquiera puede volar solo
          </Texto>
        </g>
        <g opacity={aparece(t, T.plato)}>
          <Plato x={300} y={1340} comida="#8A9A40" s={0.8} />
          <Plato x={780} y={1340} comida="#8A9A40" s={0.8} />
          <Texto x={540} y={1460} size={36} color={C.white}>
            el mismo plato
          </Texto>
        </g>
        <Tarjeta x={190} y={620} w={700} h={100} op={aparece(t, T.juntos)}>
          <Texto x={540} y={686} size={42} color="#FF8A7A">
            ¡caen los dos!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.juntos} x={540} y={1000} tam={80} color="#7ACA5A" />
    </>
  );
};

// D. A veces comen a horas diferentes: si uno se encuentra mal, el otro aún no ha comido
export const Horas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.horas, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CABINA} />
      <Reloj x={300} y={760} r={90} frac={0.25} color={C.yellow} op={aparece(t, T.horas)} />
      <Reloj x={780} y={760} r={90} frac={0.5} color={C.cyan} op={aparece(t, T.horas)} />
      <Piloto x={300} y={1100} malo={aparece(t, T.horas + 1.2)} />
      <Piloto x={780} y={1100} gorra="#3A4A6A" />
      <Plato x={300} y={1420} comida="#E8A040" s={0.7} />
      <Texto x={780} y={1440} size={34} color={C.white} op={aparece(t, T.comido)}>
        aún no ha comido
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y la regla? Capitán y copiloto comen platos distintos, preparados por separado
export const Regla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CABINA} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y la regla?
        </Texto>
        <g opacity={aparece(t, T.capitan)}>
          <Texto x={300} y={820} size={36} color={C.white}>
            capitán
          </Texto>
          <Plato x={300} y={1000} comida="#E8A040" s={1.2} />
          <Texto x={780} y={820} size={36} color={C.white}>
            copiloto
          </Texto>
          <Plato x={780} y={1000} comida="#A0C850" s={1.2} />
        </g>
        <Tarjeta x={190} y={1260} w={700} h={110} op={aparece(t, T.distintos)}>
          <Texto x={540} y={1330} size={42} color={C.yellow}>
            platos distintos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.distintos} x={540} y={1000} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso los pilotos comen distinto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
