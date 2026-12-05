import narracion from "../../guion/gatoagua/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Aranazos,
  E1Deldesiert,
  E2Pelajeempa,
  E3Elvanturco,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GATOAGUA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoAgua: React.FC = () => (
  <Short
    carpeta="gatoagua"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.banar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Aranazos", desde: T.banar, hasta: T.montes, render: (t0) => <E0Aranazos t0={t0} /> },
      { nombre: "E1Deldesiert", desde: T.montes, hasta: T.pelaje, render: (t0) => <E1Deldesiert t0={t0} /> },
      { nombre: "E2Pelajeempa", desde: T.pelaje, hasta: T.yp, render: (t0) => <E2Pelajeempa t0={t0} /> },
      { nombre: "E3Elvanturco", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elvanturco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["arañazos", T.banar, T.montes, C.purpleLight],
      ["del desierto", T.montes, T.pelaje, C.yellow],
      ["pelaje empapado", T.pelaje, T.yp, C.cyan],
      ["el Van turco", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.aranazos, T.nadar, T.olfato, T.chapotear]}
  />
);
