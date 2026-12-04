import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pulpotinta/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// La tinta de los cefalópodos es melanina con moco. Puede formar una nube que tapa la visión o un "pseudomorfo", una mancha densa de tamaño parecido al animal que sirve de señuelo. Contiene tirosinasa y otros compuestos que irritan y alteran el olfato de depredadores. La tinta de calamar y sepia se usa en cocina.
export const T = {
  cuando: 1.96, // Cuando
  asusta: 2.33, // asusta
  nube: 3.46, // nube
  desaparece: 4.25, // desaparece
  final: 5.46, // final
  humanos: 6.69, // humanos
  melanina: 9.02, // melanina
  pigmento: 10.18, // pigmento
  piel: 11.56, // piel
  moco: 12.73, // moco
  tapa: 14.76, // tapa
  depredador: 15.56, // depredador
  escapa: 17.02, // escapa
  otras: 17.75, // Otras
  mancha: 19.02, // mancha
  tamano: 20.07, // tamaño
  ataca: 22.04, // ataca
  doble: 22.76, // doble
  huye: 24.22, // huye
  ademas: 25.75, // Además
  irritar: 27.05, // irritar
  olfato: 28.76, // olfato
  yp: 30.25, // ¿Y
  calamar: 32.15, // calamar
  sepia: 32.80, // sepia
  pasta: 34.36, // pasta
  eso: 35.78, // eso
  fin: 37.31, // FIN
};

const FONDO = "#141A2A";
const P: Pieza[] = [
  { e: "🐙", x: 540, y: 1060, s: 300 },
  { e: "⚫", x: 800, y: 880, s: 120, mov: "crece" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cuando], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuando, T.melanina], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐙", x: 540, y: 1060, s: 220, d: T.cuando },
        { e: "😱", x: 760, y: 880, s: 110, d: T.asusta, mov: "late" },
        { e: "⚫", x: 540, y: 1060, s: 300, d: T.nube, mov: "crece" },
      ]}
      bucle={{ d: T.final, hasta: T.melanina, texto: "qué hacemos los humanos con esa tinta: al final" }}
    />
  );
};

export const Melanina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.melanina, T.tapa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.melanina, "la tinta es melanina"], [T.pigmento, "el pigmento que oscurece nuestra piel"], [T.moco, "mezclada con moco"]]}
      piezas={[
        { e: "🧪", x: 340, y: 1060, s: 150, d: T.melanina },
        { e: "✋", x: 740, y: 1060, s: 140, d: T.piel },
        { e: "🫧", x: 540, y: 1300, s: 110, d: T.moco, mov: "flota" },
      ]}
    />
  );
};

export const Doble: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tapa, T.ademas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tapa, "a veces tapa la vista del depredador"], [T.escapa, "mientras el pulpo escapa"], [T.otras, "otras veces suelta una mancha espesa"], [T.tamano, "del tamaño de su cuerpo"], [T.ataca, "el depredador ataca a ese doble falso"], [T.huye, "y el pulpo huye cambiando de color"]]}
      piezas={[
        { e: "🦈", x: 300, y: 1000, s: 150, d: T.depredador, mov: "der" },
        { e: "🐙", x: 760, y: 1000, s: 130, d: T.escapa, mov: "der" },
        { e: "⚫", x: 540, y: 1240, s: 160, d: T.mancha },
        { e: "🎭", x: 540, y: 1240, s: 120, d: T.doble, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.ataca, x: 540, y: 1240, color: C.red }]}
    />
  );
};

export const Irrita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ademas, "además, la tinta puede irritar los ojos"], [T.olfato, "y confundir el olfato de sus enemigos"]]}
      piezas={[
        { e: "👁️", x: 340, y: 1060, s: 150, d: T.irritar, mov: "late" },
        { e: "👃", x: 740, y: 1060, s: 150, d: T.olfato },
        { e: "❓", x: 740, y: 880, s: 100, d: T.olfato+0.3 },
      ]}
    />
  );
};

export const Cocina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los humanos?"], [T.calamar, "usamos la tinta de calamar"], [T.sepia, "y de sepia"], [T.pasta, "para teñir de negro pasta y arroz"]]}
      piezas={[
        { e: "🦑", x: 340, y: 1060, s: 160, d: T.calamar },
        { e: "🍝", x: 740, y: 1000, s: 150, d: T.pasta, mov: "crece" },
        { e: "🍚", x: 740, y: 1240, s: 130, d: T.pasta+0.4 },
      ]}
      fx={[{ k: "destello", d: T.pasta, x: 740, y: 1000, color: C.purpleLight }]}
      tarjeta={{ d: T.pasta+1.0, texto: "🍝 la tinta también da sabor a mar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
