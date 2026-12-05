import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/billetechina/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  monedas: 3.71, // monedas
  cargar: 6.25, // cargar
  final: 7.34, // final
  china: 12.51, // China
  hierro: 16.66, // hierro
  papel: 19.23, // papel
  gobierno: 21.45, // gobierno
  polo: 24.00, // Polo
  asombro: 25.24, // asombró
  europa: 28.29, // Europa
  inflacion: 32.87, // inflación
  yp: 33.82, // ¿Y
  impreso: 36.95, // impreso
  decapitados: 38.36, // decapitados
  eso: 39.56, // eso
  fin: 41.74, // FIN
};

const FONDO = "#2A1A14";
const P: Pieza[] = [
  { e: "💴", x: 540, y: 1060, s: 300 },
  { e: "🇨🇳", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.monedas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Monedaspes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.monedas, T.china], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪙", x: 330, y: 1080, s: 170, d: T.monedas, mov: "late" },
        { e: "🎒", x: 750, y: 1080, s: 170, d: T.cargar },
      ]}
      bucle={{ d: T.final, hasta: T.china, texto: "qué le pasaba al falsificador: al final" }}
    />
  );
};

export const E1Papeldecam: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.china, T.polo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.china, "en China"], [T.hierro, "monedas de hierro"], [T.papel, "recibían un papel"], [T.gobierno, "el gobierno los imprimía"]]}
      piezas={[
        { e: "🇨🇳", x: 330, y: 1000, s: 135, d: T.china, mov: "flota" },
        { e: "⚙️", x: 750, y: 1000, s: 135, d: T.hierro, mov: "crece" },
        { e: "📜", x: 330, y: 1290, s: 135, d: T.papel, mov: "cae" },
        { e: "🏛️", x: 750, y: 1290, s: 135, d: T.gobierno, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.gobierno, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Marcopolo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.polo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.polo, "Marco Polo"], [T.asombro, "se asombró"], [T.europa, "en Europa"], [T.inflacion, "causó inflación"]]}
      piezas={[
        { e: "🧭", x: 330, y: 1000, s: 135, d: T.polo, mov: "izq" },
        { e: "😮", x: 750, y: 1000, s: 135, d: T.asombro, mov: "der" },
        { e: "🇪🇺", x: 330, y: 1290, s: 135, d: T.europa, mov: "gira" },
        { e: "📈", x: 750, y: 1290, s: 135, d: T.inflacion, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.inflacion, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.inflacion, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Decapitado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los falsificadores?"], [T.impreso, "avisaban impreso"], [T.decapitados, "serían decapitados"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🖨️", x: 750, y: 1000, s: 150, d: T.impreso, mov: "flota" },
        { e: "⚔️", x: 540, y: 1290, s: 150, d: T.decapitados, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.decapitados, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.decapitados+0.8, texto: "💴 dinero de papel" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
