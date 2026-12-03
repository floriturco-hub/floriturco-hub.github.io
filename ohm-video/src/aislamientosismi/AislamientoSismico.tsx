import narracion from "../../guion/aislamientosismi/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Barco,
  Bloques,
  Bucle,
  Cierre,
  Gancho,
  Plomo,
  T,
} from "./Escenas";

export const DURACION_AISLAMIENTOSISMICO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AislamientoSismico: React.FC = () => (
  <Short
    carpeta="aislamientosismi"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.terremoto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.terremoto, hasta: T.cimientos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Bloques", desde: T.cimientos, hasta: T.mueve, render: (t0) => <Bloques t0={t0} /> },
      { nombre: "Barco", desde: T.mueve, hasta: T.yp, render: (t0) => <Barco t0={t0} /> },
      { nombre: "Plomo", desde: T.yp, hasta: T.eso, render: (t0) => <Plomo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Goma y acero en los cimientos", T.goma, T.mueve, C.yellow],
      ["El edificio se mueve despacio", T.despacio, T.yp, C.cyan],
    ]}
    tics={[0.6, T.bloques, T.calor]}
  />
);
