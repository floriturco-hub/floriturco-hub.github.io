import narracion from "../../guion/perromiedo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ladranauno,
  E1Sudordemie,
  E2Elexperime,
  E3Estresados,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PERROMIEDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroMiedo: React.FC = () => (
  <Short
    carpeta="perromiedo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ladran, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ladranauno", desde: T.ladran, hasta: T.adrenalina, render: (t0) => <E0Ladranauno t0={t0} /> },
      { nombre: "E1Sudordemie", desde: T.adrenalina, hasta: T.olfato, render: (t0) => <E1Sudordemie t0={t0} /> },
      { nombre: "E2Elexperime", desde: T.olfato, hasta: T.yp, render: (t0) => <E2Elexperime t0={t0} /> },
      { nombre: "E3Estresados", desde: T.yp, hasta: T.eso, render: (t0) => <E3Estresados t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ladran a unos", T.ladran, T.adrenalina, C.purpleLight],
      ["sudor de miedo", T.adrenalina, T.olfato, C.yellow],
      ["el experimento", T.olfato, T.yp, C.cyan],
      ["estresados", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ignoran, T.quimicas, T.peliculas, T.desconocidos]}
  />
);
