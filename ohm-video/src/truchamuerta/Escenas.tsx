import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/truchamuerta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Trucha muerta que avanza contracorriente en la calle de vórtices de Kármán tras un obstáculo
// (Beal, Liao et al.; Ig Nobel de Física 2024).
export const T = {
  cientificos: 2.80, // científicos
  trucha: 4.00, // trucha
  avanzo: 6.25, // avanzó
  final: 8.14, // final
  piedra: 11.71, // piedra
  remolinos: 13.42, // remolinos
  vivas: 17.45, // vivas
  empujen: 20.91, // empujen
  flacida: 22.76, // flácida
  ondular: 25.16, // ondular
  ig: 28.29, // Ig
  yp: 30.35, // ¿Y
  dobla: 32.84, // dobla
  avance: 36.73, // avance
  eso: 37.74, // eso
  fin: 40.15, // FIN
};

const AGUA = "#1E5A7A";

// Trucha de lado mirando a la izquierda (contra la corriente, que va a la derecha); `ond` ondulación
const Trucha: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly ond?: number; readonly muerta?: boolean; readonly s?: number }> = ({ x, y, t, ond = 0, muerta = false, s = 1 }) => {
  const w = (k: number) => ond * 26 * k * Math.sin(t * 6 - k * 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -150 ${w(0)} Q -80 ${-50 + w(0.3)} 20 ${-40 + w(0.5)} Q 110 ${-30 + w(0.8)} 150 ${w(1)} Q 110 ${30 + w(0.8)} 20 ${40 + w(0.5)} Q -80 ${50 + w(0.3)} -150 ${w(0)} Z`} fill="#8A9A6A" />
      <path d={`M 140 ${w(1)} L 200 ${-50 + w(1.2)} L 200 ${50 + w(1.2)} Z`} fill="#7A8A5A" />
      <path d={`M -120 ${10 + w(0.1)} Q 0 ${30 + w(0.5)} 120 ${10 + w(0.9)}`} fill="none" stroke="#D88A9A" strokeWidth={10} />
      {muerta ? (
        <g>
          <path d="M -125 -24 l 14 14 m 0 -14 l -14 14" stroke="#2A2A2A" strokeWidth={4} />
        </g>
      ) : (
        <circle cx={-118} cy={-17} r={9} fill="#1A1A1A" />
      )}
    </g>
  );
};

// Calle de remolinos detrás de una piedra en (x, y): corriente hacia la derecha
const Calle: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number }> = ({ x, y, t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 6 }, (_, i) => {
      const k = (t * 0.35 + i / 6) % 1;
      const lado = i % 2 ? 1 : -1;
      return (
        <g key={i} transform={`translate(${x + 80 + 700 * k} ${y + lado * 70}) rotate(${lado * t * 200})`} opacity={1 - k}>
          <path d="M 0 -40 A 40 40 0 1 1 -40 0" fill="none" stroke="#AEE0FF" strokeWidth={6} />
        </g>
      );
    })}
  </g>
);

const Piedra: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => <ellipse cx={x} cy={y} rx={70} ry={90} fill="#5A5A5A" />;

const Corriente: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {[680, 900, 1300, 1460].map((y, i) => (
      <path key={y} d={`M ${-60 + ((t * 260 + i * 170) % 900)} ${y} h 120`} stroke="#5A9ABA" strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
    <Corriente t={t} />
    <Trucha x={540} y={1060} t={t} ond={1} muerta s={1.6} />
    <Texto x={540} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un pez muerto nada contracorriente?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cientificos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#AEE0FF" />
    </>
  );
};

// B. Una trucha muerta en un río artificial avanzó contra la corriente + bucle abierto (cómo lo consigue)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cientificos, T.piedra], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
      <rect x={-60} y={760} width={1200} height={600} fill="none" stroke="#AEC8D8" strokeWidth={8} opacity={aparece(t, T.cientificos)} />
      <Corriente t={t} />
      <Trucha x={interpolate(t, [T.avanzo, T.final], [700, 460], clamp)} y={1060} t={t} ond={aparece(t, T.avanzo)} muerta s={1.2} />
      <Flecha x1={880} y1={1250} x2={1040} y2={1250} color="#AEE0FF" op={aparece(t, T.trucha)} />
      <Texto x={960} y={1320} size={30} color="#AEE0FF" op={aparece(t, T.trucha)}>
        corriente
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.piedra} texto="cómo lo consigue: al final" />
    </Lienzo>
  );
};

// C. Detrás de una piedra se forman remolinos alternos; las truchas vivas se dejan empujar por ellos
export const Remolinos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.piedra, T.flacida], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <Corriente t={t} />
        <Piedra x={200} y={1040} />
        <Calle x={200} y={1040} t={t} op={aparece(t, T.remolinos)} />
        <g opacity={aparece(t, T.vivas)}>
          <Trucha x={560} y={1040} t={t} ond={0.8} />
        </g>
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.remolinos)}>
          remolinos detrás de la piedra
        </Texto>
        <Tarjeta x={190} y={1360} w={700} h={100} op={aparece(t, T.empujen)}>
          <Texto x={540} y={1426} size={40} color={C.yellow}>
            se dejan empujar
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// D. La trucha muerta y flácida, tras un obstáculo, empezó a ondular como si nadara; Ig Nobel 2024
export const Muerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.flacida, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <Corriente t={t} />
        <Piedra x={200} y={1040} />
        <Calle x={200} y={1040} t={t} />
        <Trucha x={interpolate(t, [T.ondular, T.ig], [600, 520], clamp)} y={1040} t={t} ond={aparece(t, T.ondular)} muerta />
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.flacida)}>
          muerta y flácida
        </Texto>
        <Tarjeta x={240} y={1340} w={600} h={110} op={aparece(t, T.ig)}>
          <Texto x={540} y={1410} size={44} color={C.yellow}>
            Ig Nobel 2024
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.ig} x={540} y={1390} tam={80} color={C.yellow} />
    </>
  );
};

// E. ¿Y cómo? El cuerpo blando se dobla con cada remolino y convierte el empujón del agua en avance
export const Como: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <Calle x={60} y={1060} t={t} />
        <Trucha x={540} y={1060} t={t} ond={1.4 * aparece(t, T.dobla)} muerta s={1.5} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y cómo lo consigue?
        </Texto>
        <g opacity={aparece(t, T.avance)}>
          <Flecha x1={400} y1={1300} x2={180} y2={1300} color={C.yellow} grosor={10} />
          <Texto x={700} y={1320} size={40} color={C.yellow}>
            empujón → avance
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.dobla} x={540} y={1060} r={260} color="#AEE0FF" />
    </>
  );
};

// F. Cierre: por eso un pez muerto nada contracorriente (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
