import narracion from "../../guion/botonascensor/narracion.json";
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
  Desconectado,
  Gancho,
  Japon,
  Ley,
  Placebo,
  T,
} from "./Escenas";

export const DURACION_BOTONASCENSOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BotonAscensor: React.FC = () => (
  <Short
    carpeta="botonascensor"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aprietas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aprietas, hasta: T.estados, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ley", desde: T.estados, hasta: T.desconectado, render: (t0) => <Ley t0={t0} /> },
      { nombre: "Desconectado", desde: T.desconectado, hasta: T.apretando, render: (t0) => <Desconectado t0={t0} /> },
      { nombre: "Placebo", desde: T.apretando, hasta: T.japon, render: (t0) => <Placebo t0={t0} /> },
      { nombre: "Japon", desde: T.japon, hasta: T.pero, render: (t0) => <Japon t0={t0} /> },
      { nombre: "Cierre", desde: T.pero, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ley de accesibilidad", T.ley, T.desconectado, C.cyan],
      ["Botón placebo", T.placebo, T.japon, C.yellow],
    ]}
    tics={[0.6, T.desconectado, T.cierra]}
  />
);
