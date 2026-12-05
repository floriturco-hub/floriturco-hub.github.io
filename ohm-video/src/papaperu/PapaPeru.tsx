import narracion from "../../guion/papaperu/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Mediomundo,
  E1Losandes,
  E2Desconfian,
  E3Vigilada,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PAPAPERU_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PapaPeru: React.FC = () => (
  <Short
    carpeta="papaperu"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fritas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Mediomundo", desde: T.fritas, hasta: T.andes, render: (t0) => <E0Mediomundo t0={t0} /> },
      { nombre: "E1Losandes", desde: T.andes, hasta: T.europa, render: (t0) => <E1Losandes t0={t0} /> },
      { nombre: "E2Desconfian", desde: T.europa, hasta: T.yp, render: (t0) => <E2Desconfian t0={t0} /> },
      { nombre: "E3Vigilada", desde: T.yp, hasta: T.eso, render: (t0) => <E3Vigilada t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["medio mundo", T.fritas, T.andes, C.purpleLight],
      ["los Andes", T.andes, T.europa, C.yellow],
      ["desconfianza", T.europa, T.yp, C.cyan],
      ["vigilada", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pure, T.chuno, T.hojas, T.robaba]}
  />
);
