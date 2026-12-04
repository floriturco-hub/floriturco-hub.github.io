import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/burbujacolores/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Interferencia en película delgada: la luz se refleja en las dos caras de la pared de la burbuja; según el grosor, unos colores se refuerzan y otros se cancelan. El drenaje y la evaporación cambian el grosor; cuando la película es mucho más delgada que la longitud de onda, todos se cancelan y aparecen zonas negras justo antes de reventar.
export const T = {
  burbuja: 2.15, // burbuja
  transparente: 3.49, // transparente
  brilla: 4.40, // brilla
  arcoiris: 6.07, // arcoíris
  final: 7.13, // final
  justo: 8.80, // justo
  reventar: 9.46, // reventar
  pared: 10.54, // pared
  finisima: 11.93, // finísima
  rebota: 13.46, // rebota
  afuera: 14.33, // afuera
  adentro: 15.64, // adentro
  reflejos: 16.84, // reflejos
  juntan: 17.53, // juntan
  suman: 19.42, // suman
  cancelan: 21.42, // cancelan
  depende: 22.98, // depende
  grosor: 23.49, // grosor
  escurre: 26.00, // escurre
  evapora: 27.09, // evapora
  cambia: 28.33, // cambia
  mueven: 30.33, // mueven
  yp: 31.13, // ¿Y
  delgada: 33.78, // delgada
  aparecen: 36.29, // aparecen
  negras: 37.24, // negras
  eso: 38.18, // eso
  fin: 39.71, // FIN
};

const FONDO = "#1E1A2E";
const P: Pieza[] = [
  { e: "🫧", x: 540, y: 1060, s: 320 },
  { e: "🌈", x: 800, y: 860, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.burbuja], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.burbuja, T.pared], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧼", x: 340, y: 1060, s: 150, d: T.burbuja },
        { e: "🫧", x: 740, y: 1060, s: 220, d: T.brilla, mov: "flota" },
        { e: "🌈", x: 740, y: 1300, s: 120, d: T.arcoiris },
      ]}
      fx={[{ k: "destello", d: T.brilla, x: 740, y: 1060, color: C.white }]}
      bucle={{ d: T.final, hasta: T.pared, texto: "qué color tiene justo antes de reventar: al final" }}
    />
  );
};

export const Reflejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pared, T.reflejos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pared, "la pared de la burbuja es finísima"], [T.rebota, "la luz rebota en la cara de afuera"], [T.adentro, "y también en la de adentro"]]}
      piezas={[
        { e: "🔦", x: 300, y: 1000, s: 130, d: T.rebota, mov: "der" },
        { e: "〰️", x: 620, y: 1040, s: 160, d: T.pared },
        { e: "↩️", x: 800, y: 960, s: 100, d: T.afuera },
        { e: "↩️", x: 800, y: 1160, s: 100, d: T.adentro },
      ]}
      fx={[{ k: "rayo", d: T.rebota, x: 620, y: 1040, color: C.yellow }]}
    />
  );
};

export const Suman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.reflejos, T.depende], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.reflejos, "esos reflejos se juntan"], [T.suman, "algunos colores se suman y brillan"], [T.cancelan, "otros se cancelan"]]}
      piezas={[
        { e: "🔴", x: 340, y: 1060, s: 120, d: T.suman, mov: "late" },
        { e: "➕", x: 540, y: 1060, s: 90, d: T.suman+0.2 },
        { e: "🔴", x: 740, y: 1060, s: 120, d: T.suman+0.4, mov: "late" },
        { e: "🔵", x: 540, y: 1280, s: 120, d: T.cancelan },
        { e: "❌", x: 540, y: 1280, s: 140, d: T.cancelan+0.3 },
      ]}
      fx={[{ k: "destello", d: T.suman, x: 540, y: 1060, color: C.red }]}
    />
  );
};

export const Grosor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.depende, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.depende, "el color depende del grosor"], [T.escurre, "el agua escurre hacia abajo"], [T.evapora, "y se evapora"], [T.cambia, "el grosor cambia sin parar"], [T.mueven, "y los colores se mueven"]]}
      piezas={[
        { e: "📏", x: 340, y: 1000, s: 130, d: T.grosor },
        { e: "💧", x: 540, y: 1100, s: 110, d: T.escurre, mov: "cae" },
        { e: "💨", x: 740, y: 1000, s: 110, d: T.evapora, mov: "sube" },
        { e: "🌈", x: 540, y: 1320, s: 150, d: T.mueven, mov: "gira" },
      ]}
      fx={[{ k: "particulas", d: T.mueven, x: 540, y: 1320, color: C.purple }]}
    />
  );
};

export const Negro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y antes de reventar?"], [T.delgada, "la pared es tan delgada"], [T.aparecen, "que todo se cancela"], [T.negras, "y aparecen manchas negras"]]}
      piezas={[
        { e: "🫧", x: 540, y: 1080, s: 230, d: T.yp, mov: "flota" },
        { e: "⚫", x: 470, y: 1040, s: 80, d: T.negras, mov: "late" },
        { e: "⚫", x: 610, y: 1120, s: 60, d: T.negras+0.3, mov: "late" },
        { e: "💥", x: 540, y: 1080, s: 260, d: T.negras+1.2, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.negras+1.2, x: 540, y: 1080, color: C.white, r: 260 }]}
      tarjeta={{ d: T.negras+0.8, texto: "⚫ negro = a punto de reventar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
