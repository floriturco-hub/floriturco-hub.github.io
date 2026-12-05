import narracion from "../../guion/salsalario/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Pagarconsa,
  E1Sivienedes,
  E2Sindocumen,
  E3Dineropara,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SALSALARIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalSalario: React.FC = () => (
  <Short
    carpeta="salsalario"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.palabra, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Pagarconsa", desde: T.palabra, hasta: T.latin, render: (t0) => <E0Pagarconsa t0={t0} /> },
      { nombre: "E1Sivienedes", desde: T.latin, hasta: T.documento, render: (t0) => <E1Sivienedes t0={t0} /> },
      { nombre: "E2Sindocumen", desde: T.documento, hasta: T.yp, render: (t0) => <E2Sindocumen t0={t0} /> },
      { nombre: "E3Dineropara", desde: T.yp, hasta: T.eso, render: (t0) => <E3Dineropara t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿pagar con sal?", T.palabra, T.latin, C.purpleLight],
      ["sí viene de sal", T.latin, T.documento, C.yellow],
      ["sin documentos", T.documento, T.yp, C.cyan],
      ["dinero para sal", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.soldados, T.salaria, T.pagaba, T.comercio]}
  />
);
