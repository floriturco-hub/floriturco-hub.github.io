import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nubesblancas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Dispersión de Mie: las gotitas de las nubes son mucho mayores que la longitud de onda y dispersan todos los colores por igual, por eso se ven blancas. Las nubes gruesas no dejan pasar la luz y su base se ve gris. Un cúmulo mediano (~1 km³, ~0,5 g/m³) contiene unas 500 toneladas de agua.
export const T = {
  cielo: 2.18, // cielo
  azul: 2.80, // azul
  llover: 5.46, // llover
  grises: 6.33, // grises
  final: 7.34, // final
  pesa: 8.51, // pesa
  hechas: 10.54, // hechas
  gotitas: 10.91, // gotitas
  grandes: 12.80, // grandes
  moleculas: 13.46, // moléculas
  dispersan: 15.13, // dispersan
  todos: 17.24, // todos
  igual: 18.25, // igual
  juntos: 19.93, // juntos
  gruesa: 22.47, // gruesa
  atraviesa: 23.89, // atraviesa
  abajo: 25.09, // abajo
  sombra: 25.89, // sombra
  yp: 27.52, // ¿Y
  mediana: 29.13, // mediana
  quinientas: 30.47, // quinientas
  flota: 32.04, // flota
  diminutas: 33.38, // diminutas
  eso: 34.58, // eso
  fin: 36.15, // FIN
};

const FONDO = "#16243A";
const P: Pieza[] = [
  { e: "☁️", x: 540, y: 1060, s: 340 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cielo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cielo, T.hechas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔵", x: 340, y: 920, s: 120, d: T.azul },
        { e: "☁️", x: 540, y: 1100, s: 220, d: T.azul+0.6, mov: "flota" },
        { e: "🌧️", x: 760, y: 1320, s: 140, d: T.llover },
        { e: "⚫", x: 760, y: 1320, s: 60, d: T.grises, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.hechas, texto: "cuánto pesa una nube: al final" }}
    />
  );
};

export const Gotas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hechas, T.todos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hechas, "están hechas de gotitas de agua"], [T.grandes, "mucho más grandes que las moléculas del aire"], [T.dispersan, "no dispersan solo el azul"]]}
      piezas={[
        { e: "💧", x: 340, y: 1060, s: 180, d: T.gotitas, mov: "late" },
        { e: "•", x: 740, y: 1060, s: 60, d: T.moleculas, txt: true, color: C.white },
        { e: "🔵", x: 540, y: 1300, s: 110, d: T.dispersan },
        { e: "❌", x: 540, y: 1300, s: 130, d: T.dispersan+0.3 },
      ]}
    />
  );
};

export const Blanco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.todos, T.gruesa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.todos, "dispersan todos los colores"], [T.igual, "por igual"], [T.juntos, "y todos juntos se ven blancos"]]}
      piezas={[
        { e: "🔴", x: 340, y: 1000, s: 100, d: T.todos },
        { e: "🟢", x: 540, y: 1000, s: 100, d: T.todos+0.2 },
        { e: "🔵", x: 740, y: 1000, s: 100, d: T.todos+0.4 },
        { e: "⬇️", x: 540, y: 1140, s: 90, d: T.juntos-0.3, mov: "cae" },
        { e: "⚪", x: 540, y: 1300, s: 160, d: T.juntos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.juntos, x: 540, y: 1300, color: C.white, r: 220 }]}
    />
  );
};

export const Gris: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gruesa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gruesa, "si la nube es gruesa"], [T.atraviesa, "la luz no la atraviesa"], [T.abajo, "la parte de abajo"], [T.sombra, "queda en sombra: gris"]]}
      piezas={[
        { e: "☀️", x: 540, y: 880, s: 130, d: T.gruesa },
        { e: "☁️", x: 540, y: 1080, s: 260, d: T.gruesa+0.3 },
        { e: "🌫️", x: 540, y: 1300, s: 150, d: T.sombra, mov: "late" },
      ]}
    />
  );
};

export const Peso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto pesa?"], [T.mediana, "una nube mediana"], [T.quinientas, "unas 500 toneladas"], [T.flota, "flota porque sus gotas"], [T.diminutas, "son diminutas"]]}
      piezas={[
        { e: "☁️", x: 540, y: 980, s: 230, d: T.mediana, mov: "flota" },
        { e: "500 t", x: 540, y: 1200, s: 110, d: T.quinientas, mov: "crece", txt: true, color: C.yellow },
        { e: "🐘", x: 760, y: 1340, s: 110, d: T.quinientas+0.5 },
        { e: "💧", x: 330, y: 1340, s: 60, d: T.diminutas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.quinientas, x: 540, y: 1200, color: C.yellow }]}
      tarjeta={{ d: T.diminutas+0.8, texto: "🐘 como unos 80 elefantes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
