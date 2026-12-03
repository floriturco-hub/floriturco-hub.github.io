import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pueblosblancos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pueblos blancos (Andalucía, Grecia): la cal refleja el sol y además es antibacteriana.
export const T = {
  espana: 2.87, // España
  grecia: 4.00, // Grecia
  casas: 5.38, // casas
  blanco: 6.51, // blanco
  final: 7.64, // final
  belleza: 10.91, // belleza
  paredes: 12.00, // paredes
  cal: 13.38, // cal
  refleja: 14.58, // refleja
  sol: 16.29, // sol
  oscuro: 18.36, // oscuro
  calienta: 18.91, // calienta
  dentro: 20.84, // dentro
  rebota: 22.58, // rebota
  fresco: 23.93, // fresco
  cuarenta: 26.98, // cuarenta
  ademas: 28.29, // Además
  mata: 29.31, // mata
  epidemias: 31.56, // epidemias
  cuanto: 32.58, // ¿Cuánto
  techo: 33.82, // techo
  veinte: 35.42, // veinte
  eso: 38.04, // eso
  fin: 39.71, // FIN
};

const CIELO = "#3A8AD8";
const BLANCO = "#F6F6F2";

// Pueblo en ladera con casas que se van pintando de blanco (`pinta` 0-1)
const Pueblo: React.FC<{ readonly pinta: number }> = ({ pinta }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <path d="M -60 1520 L -60 1000 Q 540 760 1140 1000 L 1140 1520 Z" fill="#C8A060" />
    {Array.from({ length: 14 }, (_, i) => {
      const col = i % 5;
      const fila = Math.floor(i / 5);
      const x = 80 + col * 200 + (fila % 2) * 90;
      const y = 1020 + fila * 150 - (col === 2 ? 40 : 0);
      const pintada = i / 14 < pinta;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={0} y={0} width={150} height={110} fill={pintada ? BLANCO : "#B88A5A"} />
          <rect x={55} y={50} width={40} height={60} fill="#2A5AA8" />
          <rect x={15} y={25} width={28} height={28} fill="#2A5AA8" />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <Pueblo pinta={1} />
    <circle cx={880} cy={720} r={80} fill={C.yellow} filter="url(#brillo)" />
    <Texto x={540} y={880} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué estos pueblos son blancos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.espana], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Sur de España e islas de Grecia: casas pintadas de blanco + bucle abierto (cuántos grados ahorra)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.espana, T.belleza], [1, 1.05])}>
      <Pueblo pinta={interpolate(t, [T.casas, T.blanco + 0.5], [0, 1], clamp)} />
      <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.espana)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          {t > T.grecia ? "España y Grecia" : "sur de España"}
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.belleza} texto="cuántos grados ahorra la cal: al final" />
    </Lienzo>
  );
};

// C. No es solo belleza: paredes con cal; el blanco refleja la luz del sol en vez de absorberla
export const Refleja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.belleza, T.oscuro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={340} y={950} width={400} height={500} fill={BLANCO} />
        <Texto x={540} y={1220} size={44} color="#5A6A7A" op={aparece(t, T.cal)}>
          cal
        </Texto>
        <circle cx={880} cy={700} r={80} fill={C.yellow} filter="url(#brillo)" />
        <g opacity={aparece(t, T.refleja)}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Flecha x1={820 - i * 40} y1={760 + i * 20} x2={560 - i * 60} y2={960} color={C.yellow} op={1} />
              <Flecha x1={560 - i * 60} y1={960} x2={240 - i * 60} y2={700 + i * 30} color={C.yellow} op={0.8} />
            </g>
          ))}
        </g>
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.belleza) * (1 - aparece(t, T.refleja))}>
          no es solo belleza
        </Texto>
        <Texto x={540} y={650} size={42} color={C.yellow} op={aparece(t, T.refleja)}>
          el blanco refleja la luz
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.refleja} x={540} y={960} tam={90} color={C.yellow} />
    </>
  );
};

const Casa: React.FC<{ readonly x: number; readonly color: string; readonly calor: number; readonly t: number; readonly rebota: number }> = ({ x, color, calor, t, rebota }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-150} y={1000} width={300} height={360} fill={color} />
    <rect x={-120} y={1100} width={240} height={230} fill={`rgba(255,${120 - calor * 90},${60 - calor * 50},${0.15 + calor * 0.5})`} />
    {[0, 1, 2].map((i) => {
      const y = 1300 - ((t * 120 + i * 60) % 180);
      return <path key={i} d={`M ${-60 + i * 60} ${y} q 10 -20 0 -40`} stroke="#FF6A3A" strokeWidth={6} fill="none" opacity={calor} />;
    })}
    <g opacity={rebota}>
      <Flecha x1={0} y1={990} x2={-90} y2={780} color={C.yellow} op={1} />
    </g>
  </g>
);

// D. Un color oscuro se calienta y pasa el calor adentro; uno blanco rebota la luz y se mantiene fresco (veranos de 40 °C)
export const Compara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.oscuro, T.ademas], [1, 1.05])}>
      <Casa x={290} color="#3A3A44" calor={aparece(t, T.calienta) * (0.6 + 0.4 * aparece(t, T.dentro))} t={t} rebota={0} />
      <Casa x={790} color={BLANCO} calor={0} t={t} rebota={aparece(t, T.rebota)} />
      <Texto x={290} y={940} size={40} color="#FF6A3A" op={aparece(t, T.calienta)}>
        se calienta
      </Texto>
      <Texto x={790} y={940} size={40} color={C.cyan} op={aparece(t, T.fresco)}>
        fresco
      </Texto>
      <g opacity={aparece(t, T.cuarenta)}>
        <Cifra x={540} y={700} texto="+40 °C" sub="en verano" color="#FF6A3A" />
      </g>
    </Lienzo>
  );
};

// E. Además, la cal mata bacterias; en Grecia se usó contra epidemias
export const Cal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.cuanto], [1, 1.05])}>
        <rect x={190} y={760} width={700} height={560} fill={BLANCO} rx={10} />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} opacity={1 - aparece(t, T.mata)} transform={`translate(${280 + (i % 4) * 170} ${880 + Math.floor(i / 4) * 240})`}>
            <rect x={-36} y={-14} width={72} height={28} rx={14} fill="#6ACA4A" />
          </g>
        ))}
        <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.mata)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            la cal mata bacterias
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1420} size={38} color={C.white} op={aparece(t, T.epidemias)}>
          contra epidemias en Grecia
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.mata} x={540} y={1040} n={24} color="#6ACA4A" semilla="cal" />
    </>
  );
};

// F. ¿Cuánto ahorra? Un techo blanco puede estar hasta 20 °C más fresco que uno oscuro
export const Techo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanto, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.techo)}>
          <rect x={120} y={1000} width={360} height={60} fill="#3A3A44" />
          <rect x={600} y={1000} width={360} height={60} fill={BLANCO} />
          <Texto x={300} y={1140} size={48} color="#FF6A3A">
            70 °C
          </Texto>
          <Texto x={780} y={1140} size={48} color={C.cyan}>
            50 °C
          </Texto>
          <Rayos x={540} y={720} t={t} n={12} largo={80} color={C.yellow} id="sol" />
          <circle cx={540} cy={720} r={70} fill={C.yellow} filter="url(#brillo)" />
        </g>
        <g opacity={aparece(t, T.veinte)}>
          <Cifra x={540} y={1360} texto="hasta 20 °C" sub="más fresco" color={C.cyan} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.veinte} x={540} y={1330} r={300} color={C.cyan} />
    </>
  );
};

// G. Cierre: por eso estos pueblos son blancos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
