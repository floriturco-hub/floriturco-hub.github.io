import narracion from "../../guion/amazonaspulmon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elpulmon,
  E1Lafabrica,
  E2Balancecer,
  E3Sinselva,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_AMAZONASPULMON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AmazonasPulmon: React.FC = () => (
  <Short
    carpeta="amazonaspulmon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pulmon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elpulmon", desde: T.pulmon, hasta: T.arboles, render: (t0) => <E0Elpulmon t0={t0} /> },
      { nombre: "E1Lafabrica", desde: T.arboles, hasta: T.hongos, render: (t0) => <E1Lafabrica t0={t0} /> },
      { nombre: "E2Balancecer", desde: T.hongos, hasta: T.yp, render: (t0) => <E2Balancecer t0={t0} /> },
      { nombre: "E3Sinselva", desde: T.yp, hasta: T.eso, render: (t0) => <E3Sinselva t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el pulmón", T.pulmon, T.arboles, C.purpleLight],
      ["la fábrica", T.arboles, T.hongos, C.yellow],
      ["balance cero", T.hongos, T.yp, C.cyan],
      ["sin selva", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.veinte, T.noche, T.miles, T.lluvias]}
  />
);
