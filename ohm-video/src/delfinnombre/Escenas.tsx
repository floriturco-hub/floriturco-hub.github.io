import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/delfinnombre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Silbidos firma de los delfines nariz de botella: cada cría desarrolla el suyo; King y Janik (St Andrews, 2013): responden a la reproducción de su propio silbido y lo copian para llamarse; Bruck (2013): los recuerdan más de 20 años.
export const T = {
  cada: 1.82, // cada
  unico: 4.22, // único
  final: 6.18, // final
  cria: 11.20, // cría
  inventa: 11.49, // inventa
  firma: 15.64, // firma
  aprenden: 17.24, // aprenden
  n2013: 18.25, // 2013
  salvajes: 23.05, // salvajes
  suyo: 26.04, // suyo
  llamar: 26.98, // llamar
  imita: 28.36, // imita
  yp: 30.47, // ¿Y
  estudio: 32.15, // estudio
  veinte: 35.64, // veinte
  eso: 37.60, // eso
  fin: 39.34, // FIN
};

const FONDO = "#0E2440";
const P: Pieza[] = [
  { e: "🐬", x: 540, y: 1060, s: 320 },
  { e: "🎵", x: 820, y: 880, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cada], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cada, T.cria], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐬", x: 540, y: 1060, s: 260, d: T.cada, mov: "flota" },
        { e: "🎶", x: 800, y: 900, s: 130, d: T.unico, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.unico, x: 800, y: 900, color: C.cyan }]}
      bucle={{ d: T.final, hasta: T.cria, texto: "cuánto recuerdan el nombre de un amigo: al final" }}
    />
  );
};

export const Firma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cria, T.n2013], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cria, "cada cría inventa su propio silbido"], [T.firma, "lo usará toda la vida, como una firma"], [T.aprenden, "los demás delfines lo aprenden"]]}
      piezas={[
        { e: "🐬", x: 540, y: 1000, s: 140, d: T.cria, mov: "flota" },
        { e: "✍️", x: 780, y: 900, s: 120, d: T.firma, mov: "late" },
        { e: "🐬", x: 300, y: 1260, s: 110, d: T.aprenden },
        { e: "🐬", x: 540, y: 1280, s: 110, d: T.aprenden+0.2 },
        { e: "🐬", x: 780, y: 1260, s: 110, d: T.aprenden+0.4 },
      ]}
      fx={[{ k: "destello", d: T.firma, x: 780, y: 900, color: C.yellow }]}
    />
  );
};

export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n2013, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.n2013, "Escocia, 2013"], [T.salvajes, "pusieron silbidos grabados a delfines salvajes"], [T.suyo, "cada uno respondía solo al suyo"], [T.llamar, "y para llamar a otro, imitan su silbido"]]}
      piezas={[
        { e: "🔊", x: 320, y: 1000, s: 150, d: T.n2013, mov: "late" },
        { e: "🐬", x: 720, y: 1040, s: 200, d: T.salvajes, mov: "izq" },
        { e: "❗", x: 860, y: 880, s: 110, d: T.suyo },
        { e: "🐬", x: 540, y: 1280, s: 120, d: T.imita, mov: "flota" },
      ]}
      fx={[{ k: "onda", d: T.suyo, x: 720, y: 1040, color: C.purpleLight }]}
    />
  );
};

export const Memoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto lo recuerdan?"], [T.estudio, "reconocen el silbido de un compañero"], [T.veinte, "después de 20 años sin verlo"]]}
      piezas={[
        { e: "🧠", x: 540, y: 1000, s: 200, d: T.estudio, mov: "late" },
        { e: "20 años", x: 540, y: 1260, s: 110, d: T.veinte, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.veinte, x: 540, y: 1260, color: C.yellow, r: 200 }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
