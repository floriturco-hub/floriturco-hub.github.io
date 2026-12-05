import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/maunakea/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  nivel: 2.73, // nivel
  cincuenta: 5.53, // cincuenta
  final: 6.98, // final
  base: 11.71, // base
  mauna: 13.24, // Mauna
  doscientos: 17.02, // doscientos
  profundidad: 22.25, // profundidad
  diez: 24.29, // diez
  telescopios: 27.56, // telescopios
  yp: 29.02, // ¿Y
  chimborazo: 30.76, // Chimborazo
  abultada: 33.24, // abultada
  estrellas: 36.73, // estrellas
  eso: 37.67, // eso
  fin: 39.71, // FIN
};

const FONDO = "#1A2228";
const P: Pieza[] = [
  { e: "🏔️", x: 540, y: 1060, s: 300 },
  { e: "🌋", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.nivel], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sobreelmar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nivel, T.base], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌊", x: 330, y: 1080, s: 170, d: T.nivel, mov: "late" },
        { e: "8.850 m", x: 750, y: 1080, s: 127, d: T.cincuenta, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.base, texto: "la más lejos del centro: al final" }}
    />
  );
};

export const E1Desdelabas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.base, T.diez], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.base, "desde su base"], [T.mauna, "el Mauna Kea"], [T.doscientos, "cuatro mil doscientos"], [T.profundidad, "seis mil metros de profundidad"]]}
      piezas={[
        { e: "⛰️", x: 330, y: 1000, s: 135, d: T.base, mov: "flota" },
        { e: "🌋", x: 750, y: 1000, s: 135, d: T.mauna, mov: "crece" },
        { e: "4.200 m", x: 330, y: 1290, s: 101, d: T.doscientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🌊", x: 750, y: 1290, s: 135, d: T.profundidad, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.profundidad, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Masdediezm: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diez, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.diez, "más de diez mil metros"], [T.telescopios, "grandes telescopios"]]}
      piezas={[
        { e: "10.000 m", x: 330, y: 1080, s: 127, d: T.diez, mov: "crece", txt: true, color: C.cyan },
        { e: "🔭", x: 750, y: 1080, s: 170, d: T.telescopios, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.telescopios, x: 750, y: 1080, color: C.cyan }, { k: "particulas", d: T.telescopios, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Chimborazo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lejos del centro?"], [T.chimborazo, "el Chimborazo"], [T.abultada, "la Tierra está abultada"], [T.estrellas, "más cercano a las estrellas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🏔️", x: 750, y: 1000, s: 135, d: T.chimborazo, mov: "late" },
        { e: "🌍", x: 330, y: 1290, s: 135, d: T.abultada },
        { e: "✨", x: 750, y: 1290, s: 135, d: T.estrellas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.estrellas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.estrellas+0.8, texto: "🏔️ depende de cómo midas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
