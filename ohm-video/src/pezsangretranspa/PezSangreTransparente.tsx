import narracion from "../../guion/pezsangretranspa/narracion.json";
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
  Frio,
  Gancho,
  Hemo,
  Vive,
  T,
} from "./Escenas";

export const DURACION_PEZSANGRETRANSPA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PezSangreTransparente: React.FC = () => (
  <Short
    carpeta="pezsangretranspa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.oceano, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.oceano, hasta: T.hielo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hemo", desde: T.hielo, hasta: T.dos, render: (t0) => <Hemo t0={t0} /> },
      { nombre: "Frio", desde: T.dos, hasta: T.yc, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Vive", desde: T.yc, hasta: T.eso, render: (t0) => <Vive t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin hemoglobina", T.este, T.dos, C.cyan],
      ["El agua fría tiene más oxígeno", T.disuelve, T.ademas, C.yellow],
    ]}
    tics={[0.6, T.este, T.corazon]}
  />
);
