import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lunadia/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// La Luna de día: órbita de ~29,5 días, sale ~50 min más tarde cada día, así que está sobre el horizonte de día buena parte del mes; brilla más que el cielo azul. Cuarto creciente por la tarde, menguante por la mañana; la llena, opuesta al Sol, solo de noche.
export const T = {
  muchos: 1.89, // muchos
  mitad: 4.87, // mitad
  final: 7.42, // final
  tarda: 11.27, // tarda
  veintinueve: 11.86, // veintinueve
  cincuenta: 15.71, // cincuenta
  horizonte: 19.75, // horizonte
  refleja: 22.18, // refleja
  brilla: 23.78, // brilla
  creciente: 27.71, // creciente
  menguante: 29.78, // menguante
  yp: 31.42, // ¿Y
  lado: 33.56, // lado
  pone: 35.60, // pone
  amanecer: 36.73, // amanecer
  eso: 37.60, // eso
  fin: 39.13, // FIN
};

const FONDO = "#2A4A6A";
const P: Pieza[] = [
  { e: "🌙", x: 540, y: 1000, s: 260 },
  { e: "☀️", x: 820, y: 1240, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.muchos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.muchos, T.tarda], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌃", x: 340, y: 1060, s: 200, d: T.muchos },
        { e: "❌", x: 340, y: 1060, s: 240, d: T.mitad },
        { e: "🏙️", x: 740, y: 1060, s: 200, d: T.mitad+0.4 },
        { e: "🌙", x: 740, y: 880, s: 110, d: T.mitad+0.8, mov: "flota" },
      ]}
      bucle={{ d: T.final, hasta: T.tarda, texto: "por qué la luna llena nunca la ves de día: al final" }}
    />
  );
};

export const Orbita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tarda, T.refleja], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tarda, "tarda unos 29 días en dar la vuelta"], [T.cincuenta, "sale cada día unos 50 minutos más tarde"], [T.horizonte, "casi todo el mes está en el cielo de día"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1060, s: 200, d: T.tarda, mov: "gira" },
        { e: "🌙", x: 800, y: 900, s: 100, d: T.tarda+0.3, mov: "flota" },
        { e: "+50 min", x: 540, y: 1300, s: 90, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "onda", d: T.horizonte, x: 540, y: 1060, color: C.cyan }]}
    />
  );
};

export const Brillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.refleja, T.creciente], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.refleja, "refleja tanta luz del Sol"], [T.brilla, "que brilla más que el azul del cielo"]]}
      piezas={[
        { e: "☀️", x: 300, y: 980, s: 160, d: T.refleja, mov: "gira" },
        { e: "🌙", x: 740, y: 1060, s: 200, d: T.refleja+0.6, mov: "late" },
      ]}
      fx={[{ k: "rayo", d: T.refleja+0.3, x: 300, y: 980, color: C.yellow }, { k: "destello", d: T.brilla, x: 740, y: 1060, color: C.white, r: 200 }]}
    />
  );
};

export const Fases: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.creciente, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.creciente, "cuarto creciente: por la tarde"], [T.menguante, "cuarto menguante: por la mañana"]]}
      piezas={[
        { e: "🌓", x: 340, y: 1040, s: 180, d: T.creciente, mov: "late" },
        { e: "🌇", x: 340, y: 1260, s: 110, d: T.creciente+0.4 },
        { e: "🌗", x: 740, y: 1040, s: 180, d: T.menguante, mov: "late" },
        { e: "🌅", x: 740, y: 1260, s: 110, d: T.menguante+0.4 },
      ]}
    />
  );
};

export const Llena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la luna llena?"], [T.lado, "está justo al otro lado del Sol"], [T.pone, "sale cuando el Sol se pone"], [T.amanecer, "y se esconde al amanecer"]]}
      piezas={[
        { e: "☀️", x: 220, y: 1060, s: 150, d: T.lado, mov: "gira" },
        { e: "🌍", x: 540, y: 1060, s: 150, d: T.lado+0.2 },
        { e: "🌕", x: 860, y: 1060, s: 150, d: T.lado+0.4, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.pone, x: 860, y: 1060, color: C.white }]}
      tarjeta={{ d: T.amanecer, texto: "🌕 solo la ves de noche" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
