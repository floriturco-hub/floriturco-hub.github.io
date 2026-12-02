import narracion from "../../guion/venas/narracion.json";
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
  Compara,
  Gancho,
  Luz,
  Mito,
  Real,
  T,
} from "./Escenas";

export const DURACION_VENAS_AZULES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VenasAzules: React.FC = () => (
  <Short
    carpeta="venas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.muneca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.muneca, hasta: T.dice, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.dice, hasta: T.luz, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Luz", desde: T.luz, hasta: T.vuelve, render: (t0) => <Luz t0={t0} /> },
      { nombre: "Compara", desde: T.vuelve, hasta: T.real2, render: (t0) => <Compara t0={t0} /> },
      { nombre: "Real", desde: T.real2, hasta: T.eso, render: (t0) => <Real t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La sangre se traga la luz roja", T.traga, T.vuelve, C.red],
      ["La sangre siempre es roja", T.siempre, T.eso, C.red],
    ]}
    tics={[0.6, T.falso, T.brillante]}
  />
);
