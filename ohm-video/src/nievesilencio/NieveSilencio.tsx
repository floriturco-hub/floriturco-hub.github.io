import narracion from "../../guion/nievesilencio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Contrario,
  Espuma,
  Gancho,
  Huecos,
  T,
} from "./Escenas";

export const DURACION_NIEVESILENCIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NieveSilencio: React.FC = () => (
  <Short
    carpeta="nievesilencio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nevada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nevada, hasta: T.aire, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Huecos", desde: T.aire, hasta: T.espuma, render: (t0) => <Huecos t0={t0} /> },
      { nombre: "Espuma", desde: T.espuma, hasta: T.yp, render: (t0) => <Espuma t0={t0} /> },
      { nombre: "Contrario", desde: T.yp, hasta: T.eso, render: (t0) => <Contrario t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Casi todo aire: el sonido se pierde", T.rebota, T.yp, C.cyan],
      ["Compactada: el sonido rebota", T.lisa, T.eso, C.yellow],
    ]}
    tics={[0.6, T.ecos, T.lejos]}
  />
);
