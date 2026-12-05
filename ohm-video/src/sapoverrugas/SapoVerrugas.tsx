import narracion from "../../guion/sapoverrugas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Advertenci,
  E1Esunvirus,
  E2Bultos,
  E3Elveneno,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SAPOVERRUGAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SapoVerrugas: React.FC = () => (
  <Short
    carpeta="sapoverrugas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.generaciones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Advertenci", desde: T.generaciones, hasta: T.virus, render: (t0) => <E0Advertenci t0={t0} /> },
      { nombre: "E1Esunvirus", desde: T.virus, hasta: T.sapos, render: (t0) => <E1Esunvirus t0={t0} /> },
      { nombre: "E2Bultos", desde: T.sapos, hasta: T.yp, render: (t0) => <E2Bultos t0={t0} /> },
      { nombre: "E3Elveneno", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elveneno t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["advertencia", T.generaciones, T.virus, C.purpleLight],
      ["es un virus", T.virus, T.sapos, C.yellow],
      ["bultos", T.sapos, T.yp, C.cyan],
      ["el veneno", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ninos, T.duchas, T.bultos, T.perro]}
  />
);
