import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/plantasgritan/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Khait et al. (Cell, 2023, Universidad de Tel Aviv): tomate y tabaco estresados (sequía o corte)
// emiten ~30-50 clics ultrasónicos por hora (20-100 kHz); un modelo de aprendizaje automático distingue el tipo de estrés.
// Polillas y ratones oyen en ese rango.
export const T = {
  cuando: 1.67, // Cuando
  final: 5.38, // final
  veintitres: 8.44, // veintitrés
  microfonos: 11.02, // micrófonos
  sanas: 14.36, // sanas
  agua: 17.09, // agua
  chasquidos: 20.29, // chasquidos
  ultrasonidos: 23.13, // ultrasonidos
  programa: 26.58, // programa
  herida: 30.04, // herida
  yp: 32.00, // ¿Y
  polillas: 34.62, // polillas
  ratones: 35.49, // ratones
  eso: 36.62, // eso
  fin: 39.42, // FIN
};

const FONDO = "#18241C";

// Planta en maceta; `seca` 0..1 marchita las hojas
const Planta: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly seca?: number }> = ({ x, y, s = 1, seca = 0 }) => {
  const hoja = seca > 0.5 ? "#A8A04A" : "#4AB050";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -70 0 L 70 0 L 55 110 L -55 110 Z" fill="#B8603A" />
      <path d={`M 0 0 Q ${10 + 30 * seca} -120 ${30 * seca} -220`} stroke="#3A8A3A" strokeWidth={10} fill="none" />
      {[-1, 1, -1, 1].map((l, i) => (
        <ellipse key={i} cx={l * 50 + 20 * seca} cy={-60 - i * 45 + 25 * seca} rx={48} ry={20} fill={hoja} transform={`rotate(${l * (-25 + 50 * seca)} ${l * 50} ${-60 - i * 45})`} />
      ))}
    </g>
  );
};

// Ondas sonoras saliendo de (x, y)
const Clics: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly color?: string; readonly op?: number }> = ({ t, x, y, color = C.cyan, op = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const k = (t * 1.5 + i / 3) % 1;
      return <path key={i} d={`M ${x + 40 + 90 * k} ${y - 50 - 40 * k} A ${60 + 90 * k} ${60 + 90 * k} 0 0 1 ${x + 40 + 90 * k} ${y + 50 + 40 * k}`} stroke={color} strokeWidth={6} fill="none" opacity={1 - k} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Planta x={440} y={1140} s={1.5} seca={0.7} />
    <Clics t={t} x={520} y={1000} />
    <Texto x={840} y={800} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿las plantas gritan?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cuando], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Cuando tiene sed o la cortas, hace ruido + bucle abierto (quién podría estar escuchándola)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const corte = T.cuando + 1.7;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuando, T.veintitres], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Planta x={300} y={1160} s={1.2} seca={aparece(t, T.cuando + 0.6)} />
        <Planta x={780} y={1160} s={1.2} />
        <Emoji x={860} y={950} s={100} op={aparece(t, corte - 0.4)} rot={interpolate(t, [corte, corte + 0.4], [0, -30], clamp)}>
          ✂️
        </Emoji>
        <Clics t={t} x={330} y={1000} op={aparece(t, T.cuando + 2.3)} />
        <Clics t={t} x={800} y={1000} op={aparece(t, T.cuando + 2.3)} />
        <BucleAbierto t={t} d={T.final} hasta={T.veintitres} texto="quién podría escucharla: al final" />
      </Lienzo>
      <Destello t={t} d={corte} x={780} y={1000} tam={100} color={C.white} />
    </>
  );
};

// C. 2023, Israel: micrófonos junto a tomate y tabaco; las sanas casi no sonaban, las secas o cortadas: decenas de chasquidos por hora
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const estres = t >= T.agua;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.veintitres, T.ultrasonidos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Planta x={320} y={1140} s={1.1} seca={estres ? 0.8 : 0} />
        <Planta x={760} y={1140} s={1.1} />
        {[320, 760].map((x) => (
          <g key={x} opacity={aparece(t, T.microfonos)}>
            <rect x={x + 110} y={940} width={24} height={70} rx={12} fill="#2A2A2A" />
            <line x1={x + 122} y1={1010} x2={x + 122} y2={1250} stroke="#2A2A2A" strokeWidth={6} />
          </g>
        ))}
        {estres && <Clics t={t * 1.6} x={350} y={980} color={C.yellow} />}
        {t >= T.chasquidos && (
          <Texto x={320} y={820} size={56} color={C.yellow}>
            {`${Math.min(40, Math.round((t - T.chasquidos) * 25))} clics/h`}
          </Texto>
        )}
        {t >= T.sanas && (
          <Texto x={760} y={820} size={48} color={C.grey}>
            silencio
          </Texto>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.veintitres)}>
          {t < T.microfonos ? "2023, científicos de Israel" : t < T.sanas ? "micrófonos junto a tomates" : t < T.agua ? "las sanas casi no suenan" : t < T.chasquidos ? "sin agua o con el tallo cortado..." : "...decenas de chasquidos por hora"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.agua} x={350} y={980} color={C.yellow} />
    </>
  );
};

// D. No los oyes: ultrasonidos, demasiado agudos. Un programa distingue si tenía sed o estaba herida solo por el sonido
export const Ultrasonido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ultrasonidos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.programa ? (
          <g>
            <path d={Array.from({ length: 120 }, (_, i) => `${i === 0 ? "M" : "L"} ${120 + i * 7} ${1060 + 70 * Math.sin(i * 1.6 + t * 20)}`).join(" ")} stroke={C.cyan} strokeWidth={5} fill="none" />
            <Emoji x={540} y={1300} s={110} op={aparece(t, T.ultrasonidos + 0.8)}>
              🙉
            </Emoji>
          </g>
        ) : (
          <g>
            <rect x={300} y={880} width={480} height={300} rx={20} fill="#1A1A2A" stroke={C.grey} strokeWidth={6} />
            <Texto x={540} y={1000} size={80} color={C.white}>
              💻
            </Texto>
            <Texto x={540} y={1120} size={46} color={C.yellow} op={aparece(t, T.programa + 1.5)}>
              {t < T.herida ? "🌵 sed" : "✂️ herida"}
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ultrasonidos)}>
          {t < T.programa ? "ultrasonidos: tú no los oyes" : "un programa adivina qué le pasa"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.programa} x={540} y={1030} r={300} color={C.cyan} />
    </>
  );
};

// E. ¿Y quién la escucha? Algunos insectos, como las polillas, y los ratones pueden oír esos sonidos
export const Oyentes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Planta x={300} y={1160} s={1.2} seca={0.7} />
        <Clics t={t} x={330} y={1000} />
        <Emoji x={780 + 20 * Math.sin(t * 5)} y={920 + 15 * Math.cos(t * 7)} s={130} op={aparece(t, T.polillas - 0.4)}>
          🦋
        </Emoji>
        <Emoji x={780} y={1200} s={130} op={aparece(t, T.ratones - 0.2)}>
          🐭
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.polillas ? "¿y quién la escucha?" : t < T.ratones ? "polillas..." : "...y ratones"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.ratones + 0.6)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            👂 oyen el grito
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.polillas} x={780} y={920} tam={110} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso las plantas gritan (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
