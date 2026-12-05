import narracion from "../../guion/orcadelfin/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ballenaase,
  E1Undelfin,
  E2Familias,
  E3Alreves,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ORCADELFIN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OrcaDelfin: React.FC = () => (
  <Short
    carpeta="orcadelfin"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.asesina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ballenaase", desde: T.asesina, hasta: T.delfin, render: (t0) => <E0Ballenaase t0={t0} /> },
      { nombre: "E1Undelfin", desde: T.delfin, hasta: T.familias, render: (t0) => <E1Undelfin t0={t0} /> },
      { nombre: "E2Familias", desde: T.familias, hasta: T.yp, render: (t0) => <E2Familias t0={t0} /> },
      { nombre: "E3Alreves", desde: T.yp, hasta: T.eso, render: (t0) => <E3Alreves t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ballena asesina", T.asesina, T.delfin, C.purpleLight],
      ["un delfín", T.delfin, T.familias, C.yellow],
      ["familias", T.familias, T.yp, C.cyan],
      ["al revés", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cosa, T.barbas, T.tiburones, T.reves]}
  />
);
