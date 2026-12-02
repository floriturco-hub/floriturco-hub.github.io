import narracion from "../../guion/azulantiguo/narracion.json";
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
  Egipto,
  Gancho,
  Ojos,
  Orden,
  Raro,
  T,
} from "./Escenas";

export const DURACION_AZUL_ANTIGUO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AzulAntiguo: React.FC = () => (
  <Short
    carpeta="azulantiguo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.odisea, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.odisea, hasta: T.idiomas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Orden", desde: T.idiomas, hasta: T.ciegos, render: (t0) => <Orden t0={t0} /> },
      { nombre: "Ojos", desde: T.ciegos, hasta: T.raro, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Raro", desde: T.raro, hasta: T.pueblo2, render: (t0) => <Raro t0={t0} /> },
      { nombre: "Egipto", desde: T.pueblo2, hasta: T.antiguos2, render: (t0) => <Egipto t0={t0} /> },
      { nombre: "Cierre", desde: T.antiguos2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El azul llega tarde a los idiomas", T.tarde, T.ciegos, C.cyan],
      ["Egipto: primer azul artificial", T.pigmento, T.antiguos2, C.yellow],
    ]}
    tics={[0.6, T.vino, T.pigmento]}
  />
);
