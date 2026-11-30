import narracion from "../../guion/papel42/narracion.json";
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
  Crece,
  Duplica,
  Gancho,
  Record,
  T,
} from "./Escenas";

export const DURACION_PAPEL42_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Papel42: React.FC = () => (
  <Short
    carpeta="papel42"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pudieras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pudieras, hasta: T.hoja, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Duplica", desde: T.hoja, hasta: T.dobleces, render: (t0) => <Duplica t0={t0} /> },
      { nombre: "Crece", desde: T.dobleces, hasta: T.gasta, render: (t0) => <Crece t0={t0} /> },
      { nombre: "Record", desde: T.gasta, hasta: T.porEso, render: (t0) => <Record t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Crecimiento exponencial", T.doblez, T.gasta, C.yellow],
    ]}
    tics={[0.6, T.espacio, T.estudiante]}
  />
);
