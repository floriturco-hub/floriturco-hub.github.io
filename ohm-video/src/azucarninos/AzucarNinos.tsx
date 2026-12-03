import narracion from "../../guion/azucarninos/narracion.json";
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
  Estudios,
  Fiesta,
  Gancho,
  Padres,
  T,
} from "./Escenas";

export const DURACION_AZUCARNINOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AzucarNinos: React.FC = () => (
  <Short
    carpeta="azucarninos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fiesta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.fiesta, hasta: T.estudios, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Estudios", desde: T.estudios, hasta: T.euforicos, render: (t0) => <Estudios t0={t0} /> },
      { nombre: "Fiesta", desde: T.euforicos, hasta: T.yp, render: (t0) => <Fiesta t0={t0} /> },
      { nombre: "Padres", desde: T.yp, hasta: T.eso, render: (t0) => <Padres t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Estudios a ciegas", T.estudios, T.euforicos, C.cyan],
      ["Efecto en los padres", T.padres, T.eso, C.purple],
    ]}
    tics={[0.6, T.diferencia, T.vieron]}
  />
);
