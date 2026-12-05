import narracion from "../../guion/piramidesobreros/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elmito,
  E1Lastumbas,
  E2Pagados,
  E3Panycervez,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PIRAMIDESOBREROS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiramidesObreros: React.FC = () => (
  <Short
    carpeta="piramidesobreros"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elmito", desde: T.peliculas, hasta: T.noventa, render: (t0) => <E0Elmito t0={t0} /> },
      { nombre: "E1Lastumbas", desde: T.noventa, hasta: T.pagados, render: (t0) => <E1Lastumbas t0={t0} /> },
      { nombre: "E2Pagados", desde: T.pagados, hasta: T.yp, render: (t0) => <E2Pagados t0={t0} /> },
      { nombre: "E3Panycervez", desde: T.yp, hasta: T.eso, render: (t0) => <E3Panycervez t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el mito", T.peliculas, T.noventa, C.purpleLight],
      ["las tumbas", T.noventa, T.pagados, C.yellow],
      ["pagados", T.pagados, T.yp, C.cyan],
      ["pan y cerveza", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.latigo, T.honores, T.grafitis, T.carne]}
  />
);
