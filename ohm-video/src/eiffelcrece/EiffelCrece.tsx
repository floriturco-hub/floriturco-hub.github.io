import narracion from "../../guion/eiffelcrece/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Antenas,
  Atomos,
  Bucle,
  Cierre,
  Gancho,
  Verano,
  T,
} from "./Escenas";

export const DURACION_EIFFELCRECE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EiffelCrece: React.FC = () => (
  <Short
    carpeta="eiffelcrece"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hierro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.hierro, hasta: T.dilata, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Atomos", desde: T.dilata, hasta: T.quince, render: (t0) => <Atomos t0={t0} /> },
      { nombre: "Verano", desde: T.quince, hasta: T.yp, render: (t0) => <Verano t0={t0} /> },
      { nombre: "Antenas", desde: T.yp, hasta: T.eso, render: (t0) => <Antenas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El calor dilata el hierro", T.dilata, T.quince, C.yellow],
      ["La punta se aleja del sol", T.inclina, T.yp, C.cyan],
    ]}
    tics={[0.6, T.quince, T.treinta]}
  />
);
