import narracion from "../../guion/leonrugido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E08kilometro,
  E1Cuerdascua,
  E2Graveypote,
  E3Elhioides,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LEONRUGIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LeonRugido: React.FC = () => (
  <Short
    carpeta="leonrugido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ocho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E08kilometro", desde: T.ocho, hasta: T.laringe, render: (t0) => <E08kilometro t0={t0} /> },
      { nombre: "E1Cuerdascua", desde: T.laringe, hasta: T.esfuerzo, render: (t0) => <E1Cuerdascua t0={t0} /> },
      { nombre: "E2Graveypote", desde: T.esfuerzo, hasta: T.yp, render: (t0) => <E2Graveypote t0={t0} /> },
      { nombre: "E3Elhioides", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elhioides t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["8 kilómetros", T.ocho, T.laringe, C.purpleLight],
      ["cuerdas cuadradas", T.laringe, T.esfuerzo, C.yellow],
      ["grave y potente", T.esfuerzo, T.yp, C.cyan],
      ["el hioides", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.noche, T.grasa, T.territorio, T.flexible]}
  />
);
