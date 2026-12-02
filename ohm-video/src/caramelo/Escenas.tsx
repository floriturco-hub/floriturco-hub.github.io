import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, Rayo } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caramelo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Caramelo genérico de gaulteria, sin marcas.
export const T = {
  chispas: 1.22, // chispas
  muerde: 2.34, // Muerde
  oscuras: 3.90, // oscuras
  azules: 5.42, // azules
  final: 6.38, // final
  casa: 8.06, // casa
  llama: 8.92, // llama
  triboluminiscencia: 9.18, // triboluminiscencia
  romper: 11.68, // romper
  partirse: 14.12, // partirse
  cargas: 16.22, // cargas
  grieta: 18.16, // grieta
  descargas: 19.66, // descargas
  rayos: 20.54, // rayos
  nitrogeno: 22.38, // nitrógeno
  ultravioleta: 23.44, // ultravioleta
  aceite: 24.56, // aceite
  invisible: 27.12, // invisible
  azul: 28.26, // azul
  como2: 29.26, // Cómo
  apaga: 30.82, // Apaga
  ojos: 32.46, // ojos
  espejo: 34.70, // espejo
  abierta: 35.76, // abierta
  eso: 36.66, // eso
  fin: 38.40, // FIN
};

const AZUL = "#6AB8FF";

const Caramelo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly roto?: number }> = ({ x, y, s = 1, roto = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(${-20 * roto} ${10 * roto}) rotate(${-10 * roto})`}>
      <path d="M 0 -100 A 100 100 0 0 0 0 100 L 10 40 L -6 0 L 10 -40 Z" fill="#E9F2F2" />
    </g>
    <g transform={`translate(${20 * roto} ${-10 * roto}) rotate(${10 * roto})`}>
      <path d="M 0 -100 A 100 100 0 0 1 0 100 L 10 40 L -6 0 L 10 -40 Z" fill="#E9F2F2" />
    </g>
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} d="M 0 0 L 90 -20 L 90 20 Z" fill="#5FC8A0" opacity={0.6 * (1 - roto)} transform={`rotate(${a})`} />
    ))}
  </g>
);

// Chispas azules aleatorias alrededor de (x, y)
const Chispas: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number; readonly r?: number }> = ({ x, y, t, op = 1, r = 120 }) => (
  <g opacity={op} filter="url(#brillo)">
    {new Array(10).fill(0).map((_, i) => {
      const k = Math.floor(t * 8 + i * 3);
      const vis = random(`ch${k}${i}`) > 0.55;
      const a = random(`ca${k}${i}`) * Math.PI * 2;
      const d = random(`cd${k}${i}`) * r;
      return vis ? <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={6 + random(`cr${k}${i}`) * 10} fill={AZUL} /> : null;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#05030F" opacity={0.6} />
    <Caramelo x={540} y={1040} s={1.6} />
    <Chispas x={540} y={1040} t={t} r={200} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este caramelo hace chispas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.muerde], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZUL} />
    </>
  );
};

// B. Muérdelo a oscuras: destellos azules + bucle abierto (cómo comprobarlo en casa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mord = Math.abs(Math.sin((t - T.muerde) * 3));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.muerde, T.llama], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05030F" opacity={0.85 * aparece(t, T.oscuras)} />
        <g transform="translate(540 1040)">
          <path d={`M -220 ${-40 - 60 * mord} Q 0 ${-120 - 60 * mord} 220 ${-40 - 60 * mord}`} stroke="#E8707A" strokeWidth={44} fill="none" strokeLinecap="round" />
          <path d={`M -220 ${40 + 60 * mord} Q 0 ${120 + 60 * mord} 220 ${40 + 60 * mord}`} stroke="#E8707A" strokeWidth={44} fill="none" strokeLinecap="round" />
          <Caramelo x={0} y={0} s={0.9} roto={mord < 0.3 ? 1 : 0} />
        </g>
        <Chispas x={540} y={1040} t={t} op={aparece(t, T.azules)} r={180} />
        <BucleAbierto t={t} d={T.final} hasta={T.llama} texto="cómo comprobarlo en casa: al final" />
      </Lienzo>
    </>
  );
};

// C. Se llama triboluminiscencia: luz al romper o aplastar algunos cristales
export const Tribo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roto = interpolate(t, [T.romper - 0.2, T.romper + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llama, T.partirse], [1, 1.05])}>
        <Tarjeta x={90} y={580} w={900} h={120} op={aparece(t, T.triboluminiscencia - 0.3)}>
          <Texto x={540} y={660} size={52} color={AZUL}>
            triboluminiscencia
          </Texto>
        </Tarjeta>
        <Caramelo x={540} y={1060} s={1.6} roto={roto} />
        <Chispas x={540} y={1060} t={t} op={roto} r={80} />
        <Texto x={540} y={1400} size={36} color={C.white} op={aparece(t, T.romper)}>
          luz al romper cristales
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.romper} x={540} y={1060} tam={120} color={AZUL} />
    </>
  );
};

// D. Al partirse, se separan cargas a cada lado de la grieta; saltan rayos diminutos que hacen brillar el nitrógeno en UV
export const Cargas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.grieta - 0.3, T.grieta + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.partirse, T.aceite], [1, 1.04])}>
        <polygon points={`${240 - 60 * sep},760 ${520 - 60 * sep},760 ${500 - 60 * sep},1300 ${240 - 60 * sep},1300`} fill="#E9F2F2" opacity={0.85} />
        <polygon points={`${560 + 60 * sep},760 ${840 + 60 * sep},760 ${840 + 60 * sep},1300 ${540 + 60 * sep},1300`} fill="#E9F2F2" opacity={0.85} />
        <g opacity={aparece(t, T.cargas)}>
          {[820, 940, 1060, 1180].map((y) => (
            <g key={y}>
              <Texto x={470 - 60 * sep} y={y + 14} size={48} color={C.red}>
                +
              </Texto>
              <Texto x={610 + 60 * sep} y={y + 14} size={48} color={C.cyan}>
                −
              </Texto>
            </g>
          ))}
        </g>
        {[0, 1, 2].map((k) => (
          <Rayo key={k} t={t} d={T.descargas + k * 0.5} x1={480 - 60 * sep} y1={860 + k * 160} x2={600 + 60 * sep} y2={900 + k * 160} semilla={`cg${k}`} ramas={1} grosor={4} color="#C8A0FF" />
        ))}
        <Particulas t={t} d={T.nitrogeno} x={540} y={1030} n={30} semilla="uv" velocidad={160} gravedad={0} vida={1} duracion={1} tam={8} colores={["#A060FF", "#C8A0FF"]} />
        <Texto x={540} y={1420} size={36} color="#C8A0FF" op={aparece(t, T.ultravioleta)}>
          el nitrógeno brilla en ultravioleta
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El aceite de gaulteria convierte esa luz invisible en luz azul que sí ves
export const Gaulteria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aceite, T.como2], [1, 1.05])}>
        <Flecha x1={160} y1={1000} x2={430} y2={1000} color="#A060FF" grosor={10} op={aparece(t, T.invisible)} />
        <Texto x={290} y={940} size={30} color="#A060FF" op={aparece(t, T.invisible)}>
          UV invisible
        </Texto>
        <g opacity={aparece(t, T.aceite)} transform="translate(540 1000)">
          <circle r={90} fill="#5FC8A0" opacity={0.85} />
          <Texto x={0} y={12} size={30} color="#0E2A20">
            gaulteria
          </Texto>
        </g>
        <Flecha x1={650} y1={1000} x2={920} y2={1000} color={AZUL} grosor={10} op={aparece(t, T.azul)} />
        <Texto x={790} y={940} size={30} color={AZUL} op={aparece(t, T.azul)}>
          luz azul visible
        </Texto>
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.aceite)}>
          el aceite de gaulteria...
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.azul} x={920} y={1000} tam={100} color={AZUL} />
    </>
  );
};

// F. Comprobarlo: apaga la luz, deja que tus ojos se acostumbren y muerde frente a un espejo con la boca abierta
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.como2, T.eso], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05030F" opacity={0.85 * aparece(t, T.apaga)} />
        <g opacity={1 - aparece(t, T.espejo - 0.3)}>
          <rect x={510} y={1090} width={60} height={70} rx={10} fill="#8A90A4" />
          <circle cx={540} cy={1000} r={100} fill={t < T.apaga ? C.yellow : "#3A3A48"} filter={t < T.apaga ? "url(#brillo)" : undefined} />
        </g>
        <Texto x={540} y={640} size={48} color={C.yellow} op={aparece(t, T.como2) * (1 - aparece(t, T.apaga - 0.3))}>
          ¿cómo comprobarlo?
        </Texto>
        <Texto x={540} y={1470} size={36} color={C.white} op={aparece(t, T.ojos) * (1 - aparece(t, T.abierta - 0.3))}>
          deja que tus ojos se acostumbren
        </Texto>
        <g opacity={aparece(t, T.espejo - 0.3)}>
          <rect x={240} y={700} width={600} height={700} rx={30} fill="#8AA0C8" opacity={0.25} stroke="#C8CED8" strokeWidth={12} />
          <ellipse cx={540} cy={1040} rx={130} ry={90 * aparece(t, T.abierta)} fill="#2A1010" />
          <Chispas x={540} y={1040} t={t} op={aparece(t, T.abierta + 0.3)} r={100} />
        </g>
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.apaga)}>
          apaga la luz...
        </Texto>
        <Texto x={540} y={1470} size={36} color={AZUL} op={aparece(t, T.abierta)}>
          muerde frente a un espejo
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Cierre: por eso este caramelo hace chispas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Onda t={t} d={T.eso} x={540} y={1040} r={260} color={AZUL} />
    </>
  );
};
