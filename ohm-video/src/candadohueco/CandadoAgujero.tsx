import narracion from "../../guion/candadohueco/narracion.json";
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
  Desague,
  Gancho,
  Hielo,
  Lluvia,
  Oxida,
  T,
} from "./Escenas";

export const DURACION_CANDADO_AGUJERO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CandadoAgujero: React.FC = () => (
  <Short
    carpeta="candadohueco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.candados, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.candados, hasta: T.intemperie, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lluvia", desde: T.intemperie, hasta: T.entra, render: (t0) => <Lluvia t0={t0} /> },
      { nombre: "Oxida", desde: T.entra, hasta: T.desague, render: (t0) => <Oxida t0={t0} /> },
      { nombre: "Desague", desde: T.desague, hasta: T.invierno2, render: (t0) => <Desague t0={t0} /> },
      { nombre: "Hielo", desde: T.invierno2, hasta: T.eso, render: (t0) => <Hielo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Es un desagüe", T.escurra, T.invierno2, C.cyan],
      ["El hielo se expande y lo rompe", T.romper, T.eso, C.red],
    ]}
    tics={[0.6, T.desague, T.romper]}
  />
);
