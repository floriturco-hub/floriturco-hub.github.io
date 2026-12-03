import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/botonescamisa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). No hay prueba documental: teorías populares (criadas que vestían a mujeres ricas, desenvainar
// con la diestra desde la cadera izquierda, montar a caballo, amamantar). Se presentan como teorías.
export const T = {
  camisas: 2.04, // camisas
  hombre: 4.95, // hombre
  final: 6.69, // final
  prueba: 9.31, // prueba
  conocida: 11.35, // conocida
  solas: 14.76, // solas
  criadas: 16.22, // criadas
  diestra: 20.29, // diestra
  costumbre: 23.16, // costumbre
  yp: 25.82, // ¿Y
  desenvainaban: 27.93, // desenvainaban
  cadera: 29.67, // cadera
  enganchaba: 31.86, // enganchaba
  eso: 33.82, // eso
  fin: 36.00, // FIN
};

const FONDO = "#262A34";

// Camisa vista de frente; `lado` 1 = botones a la derecha del que la lleva (hombre, solapa izquierda encima), -1 = mujer
const Camisa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly lado: number; readonly color: string; readonly op?: number }> = ({ x, y, s = 1, lado, color, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -150 -200 L -60 -240 L 0 -200 L 60 -240 L 150 -200 L 220 -80 L 160 -40 L 140 -110 L 140 220 L -140 220 L -140 -110 L -160 -40 L -220 -80 Z" fill={color} />
    <path d="M -60 -240 L 0 -160 L 60 -240" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.6} />
    <line x1={lado * 12} y1={-170} x2={lado * 12} y2={220} stroke="#00000033" strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={lado * 28} cy={-130 + i * 75} r={11} fill="#F0E8D0" stroke="#8A7A6A" strokeWidth={3} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Camisa x={300} y={1120} s={0.95} lado={1} color="#3A6AB0" />
    <Camisa x={780} y={1120} s={0.95} lado={-1} color="#C04A7A" />
    <Texto x={540} y={790} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿botones del lado contrario?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.camisas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mujer: botones a la izquierda; hombre: a la derecha + bucle abierto (la teoría de las espadas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.camisas, T.prueba], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Camisa x={300} y={1080} s={0.9} lado={-1} color="#C04A7A" op={aparece(t, T.camisas)} />
        <Camisa x={780} y={1080} s={0.9} lado={1} color="#3A6AB0" op={aparece(t, T.hombre)} />
        <Texto x={300} y={1380} size={40} color={C.white} op={aparece(t, T.camisas + 1.4)}>
          ⬅ izquierda
        </Texto>
        <Texto x={780} y={1380} size={40} color={C.white} op={aparece(t, T.hombre + 0.5)}>
          derecha ➡
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.prueba} texto="la teoría de las espadas: al final" />
      </Lienzo>
      <Destello t={t} d={T.hombre} x={780} y={1000} tam={110} color={C.cyan} />
    </>
  );
};

// C. No hay prueba, solo teorías. La más conocida: las mujeres ricas no se vestían solas; las vestían criadas frente a ellas
export const Criadas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.prueba, T.diestra], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.conocida ? (
          <Emoji x={540} y={1060} s={220}>
            🤷
          </Emoji>
        ) : (
          <g>
            <Emoji x={340} y={1060} s={230} op={aparece(t, T.conocida + 0.6)}>
              👸
            </Emoji>
            <Emoji x={760} y={1080} s={200} op={aparece(t, T.criadas)}>
              🧑‍🍳
            </Emoji>
            {t >= T.criadas && <path d="M 640 1080 Q 560 1020 470 1080" stroke={C.yellow} strokeWidth={6} fill="none" strokeDasharray="12 8" />}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.prueba)}>
          {t < T.conocida ? "no hay prueba, solo teorías" : t < T.solas ? "las mujeres ricas..." : t < T.criadas ? "...no se vestían solas" : "las vestían criadas frente a ellas"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.criadas} x={760} y={1080} r={220} color={C.yellow} />
    </>
  );
};

// D. Botones al otro lado: más fácil para una criada diestra. La costumbre se quedó aunque ya no tenga sentido
export const Costumbre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diestra, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Camisa x={540} y={1100} s={1.1} lado={-1} color="#C04A7A" />
        {t < T.costumbre ? (
          <g>
            <Emoji x={interpolate(t, [T.diestra, T.diestra + 1.5], [880, 600], clamp)} y={1000} s={130}>
              🫱
            </Emoji>
            <Texto x={860} y={1320} size={40} color={C.yellow} op={aparece(t, T.diestra)}>
              mano derecha
            </Texto>
          </g>
        ) : (
          <Emoji x={860} y={880} s={110}>
            🔁
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.diestra)}>
          {t < T.costumbre ? "a una criada diestra le era más fácil" : "y la costumbre se quedó"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.diestra + 1.5} x={600} y={1000} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y las espadas? Los hombres diestros desenvainaban desde la cadera izquierda; así la mano no se enganchaba con la chaqueta
export const Espadas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const saca = interpolate(t, [T.enganchaba - 0.5, T.enganchaba + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={540} y={1200} s={1.6} color="#3A6AB0" />
        <g transform={`rotate(${-60 * saca} 470 1180)`} opacity={aparece(t, T.cadera - 0.6)}>
          <line x1={470} y1={1180} x2={interpolate(saca, [0, 1], [300, 260])} y2={interpolate(saca, [0, 1], [1360, 900])} stroke="#C8C8D0" strokeWidth={14} strokeLinecap="round" />
          <rect x={455} y={1165} width={30} height={30} fill="#B08A3A" />
        </g>
        <circle cx={470} cy={1180} r={50} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.cadera) * (1 - saca)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.desenvainaban ? "¿y las espadas?" : t < T.cadera ? "desenvainaban con la derecha" : t < T.enganchaba ? "desde la cadera izquierda" : "sin engancharse con la chaqueta"}
        </Texto>
        <Tarjeta x={240} y={1410} w={600} h={90} op={aparece(t, T.enganchaba)}>
          <Texto x={540} y={1468} size={40} color={C.yellow}>
            ⚔️ solo una teoría
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.enganchaba + 0.8} x={300} y={1000} color={C.white} />
    </>
  );
};

// F. Cierre: por eso sus botones van del lado contrario (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
