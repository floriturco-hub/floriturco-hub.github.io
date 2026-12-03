import narracion from "../../guion/lemmings/narracion.json";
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
  Disney,
  Gancho,
  Poblacion,
  Rio,
  T,
} from "./Escenas";

export const DURACION_LEMMINGS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Lemmings: React.FC = () => (
  <Short
    carpeta="lemmings"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.acantilados, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.acantilados, hasta: T.roedores, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Poblacion", desde: T.roedores, hasta: T.rios, render: (t0) => <Poblacion t0={t0} /> },
      { nombre: "Rio", desde: T.rios, hasta: T.yp, render: (t0) => <Rio t0={t0} /> },
      { nombre: "Disney", desde: T.yp, hasta: T.eso, render: (t0) => <Disney t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Población disparada", T.poblacion, T.rios, C.orange],
      ["El documental", T.disney, T.eso, C.red],
    ]}
    tics={[0.6, T.comida, T.cineastas]}
  />
);
