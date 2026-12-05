import narracion from "../../guion/hielomarino/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Aguasalada,
  E1Cristales,
  E2Seescurre,
  E3Aguadulce,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HIELOMARINO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HieloMarino: React.FC = () => (
  <Short
    carpeta="hielomarino"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.oceano, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Aguasalada", desde: T.oceano, hasta: T.moleculas, render: (t0) => <E0Aguasalada t0={t0} /> },
      { nombre: "E1Cristales", desde: T.moleculas, hasta: T.escurre, render: (t0) => <E1Cristales t0={t0} /> },
      { nombre: "E2Seescurre", desde: T.escurre, hasta: T.yp, render: (t0) => <E2Seescurre t0={t0} /> },
      { nombre: "E3Aguadulce", desde: T.yp, hasta: T.eso, render: (t0) => <E3Aguadulce t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["agua salada", T.oceano, T.moleculas, C.purpleLight],
      ["cristales", T.moleculas, T.escurre, C.yellow],
      ["se escurre", T.escurre, T.yp, C.cyan],
      ["agua dulce", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.congelarse, T.salmuera, T.corrientes, T.beber]}
  />
);
