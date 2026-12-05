import narracion from "../../guion/pulpobrazos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0500millone,
  E1Enlosbrazo,
  E2Ordenesgen,
  E3Siguesolo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PULPOBRAZOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PulpoBrazos: React.FC = () => (
  <Short
    carpeta="pulpobrazos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.quinientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0500millone", desde: T.quinientos, hasta: T.tercios, render: (t0) => <E0500millone t0={t0} /> },
      { nombre: "E1Enlosbrazo", desde: T.tercios, hasta: T.saborear, render: (t0) => <E1Enlosbrazo t0={t0} /> },
      { nombre: "E2Ordenesgen", desde: T.saborear, hasta: T.yp, render: (t0) => <E2Ordenesgen t0={t0} /> },
      { nombre: "E3Siguesolo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Siguesolo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["500 millones", T.quinientos, T.tercios, C.purpleLight],
      ["en los brazos", T.tercios, T.saborear, C.yellow],
      ["órdenes generales", T.saborear, T.yp, C.cyan],
      ["sigue solo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.perro, T.control, T.detalles, T.boca]}
  />
);
