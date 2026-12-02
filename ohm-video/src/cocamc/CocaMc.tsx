import narracion from "../../guion/cocamc/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  Fama,
  Frio,
  Gancho,
  Jarabe,
  Mezcla,
  Popote,
  T,
} from "./Escenas";

export const DURACION_COCAMC_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CocaMc: React.FC = () => (
  <Short
    carpeta="cocamc"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mcdonalds, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Fama", desde: T.mcdonalds, hasta: T.primero, render: (t0) => <Fama t0={t0} /> },
      { nombre: "Jarabe", desde: T.primero, hasta: T.segundo, render: (t0) => <Jarabe t0={t0} /> },
      { nombre: "Frio", desde: T.segundo, hasta: T.tercero, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Mezcla", desde: T.tercero, hasta: T.detalle, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Popote", desde: T.detalle, hasta: T.burbujas, render: (t0) => <Popote t0={t0} /> },
      { nombre: "Cierre", desde: T.burbujas, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Acero inoxidable", T.tanques, T.segundo, C.cyan],
      ["Popote más ancho", T.ancho, T.burbujas, C.yellow],
    ]}
    tics={[0.6, T.tanques, T.ancho]}
  />
);
