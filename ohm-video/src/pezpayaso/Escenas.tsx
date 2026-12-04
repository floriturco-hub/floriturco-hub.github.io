import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pezpayaso/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Pez payaso: hermafroditas protándricos; todos nacen machos; en cada anémona domina la hembra (la mayor) con un macho reproductor; si ella muere, el macho se vuelve hembra en semanas y el mayor de los demás asciende.
export const T = {
  peces: 2.25, // peces
  anemona: 4.36, // anémona
  machos: 6.04, // machos
  final: 6.98, // final
  pareja: 12.00, // pareja
  hembra: 12.85, // hembra
  reproductor: 14.84, // reproductor
  demas: 16.00, // demás
  turno: 18.11, // turno
  muere: 19.34, // muere
  transforma: 21.02, // transforma
  crece: 23.09, // crece
  ocupa: 27.34, // ocupa
  yp: 28.58, // ¿Y
  mama: 29.89, // mamá
  papa: 32.80, // papá
  eso: 34.76, // eso
  fin: 36.66, // FIN
};

const FONDO = "#10283A";
const P: Pieza[] = [
  { e: "🐠", x: 540, y: 1060, s: 320 },
  { e: "🪸", x: 820, y: 1220, s: 150 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peces], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peces, T.pareja], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪸", x: 540, y: 1180, s: 260, d: T.anemona },
        { e: "🐠", x: 380, y: 980, s: 120, d: T.peces, mov: "flota" },
        { e: "🐠", x: 560, y: 940, s: 100, d: T.peces+0.3, mov: "flota" },
        { e: "🐠", x: 720, y: 1000, s: 90, d: T.peces+0.6, mov: "flota" },
        { e: "♂️", x: 540, y: 1380, s: 100, d: T.machos, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.pareja, texto: "por qué una película famosa sería muy distinta: al final" }}
    />
  );
};

export const Jerarquia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pareja, T.muere], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pareja, "en cada anémona manda una pareja"], [T.hembra, "la hembra, la más grande"], [T.reproductor, "y un macho reproductor"], [T.demas, "los demás esperan su turno"]]}
      piezas={[
        { e: "🐠", x: 540, y: 940, s: 200, d: T.hembra, mov: "late" },
        { e: "♀️", x: 720, y: 880, s: 80, d: T.hembra },
        { e: "🐠", x: 540, y: 1110, s: 140, d: T.reproductor },
        { e: "🐠", x: 340, y: 1260, s: 80, d: T.demas },
        { e: "🐠", x: 540, y: 1280, s: 70, d: T.demas+0.2 },
        { e: "🐠", x: 740, y: 1260, s: 60, d: T.demas+0.4 },
      ]}
      fx={[{ k: "destello", d: T.hembra, x: 540, y: 940, color: C.yellow }]}
    />
  );
};

export const Cambio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.muere, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.muere}
      titulos={[[T.muere, "si la hembra muere..."], [T.transforma, "el macho se transforma en hembra"], [T.crece, "crece y su cuerpo cambia por dentro"], [T.ocupa, "y el macho más grande ocupa su lugar"]]}
      piezas={[
        { e: "🐠", x: 540, y: 1040, s: 140, d: T.transforma, mov: "crece" },
        { e: "♂️", x: 760, y: 900, s: 90, d: T.transforma, h: T.crece },
        { e: "♀️", x: 760, y: 900, s: 90, d: T.crece, mov: "late" },
        { e: "🐠", x: 540, y: 1300, s: 110, d: T.ocupa, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.muere, x: 540, y: 1040, color: C.red }, { k: "destello", d: T.crece, x: 540, y: 1040, color: C.orange, r: 200 }]}
    />
  );
};

export const Pelicula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la película?"], [T.mama, "si la mamá desaparece..."], [T.papa, "...el papá se convertiría en hembra"]]}
      piezas={[
        { e: "🎬", x: 540, y: 980, s: 200, d: T.yp+0.3 },
        { e: "🐠", x: 540, y: 1220, s: 150, d: T.papa, mov: "late" },
        { e: "♀️", x: 740, y: 1160, s: 90, d: T.papa+0.5 },
      ]}
      fx={[{ k: "destello", d: T.papa+0.5, x: 740, y: 1160, color: C.purpleLight }]}
      tarjeta={{ d: T.papa+1.2, texto: "🐠 en la vida real, el papá sería mamá" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
