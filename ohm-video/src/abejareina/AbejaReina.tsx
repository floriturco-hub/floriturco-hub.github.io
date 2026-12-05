import narracion from "../../guion/abejareina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Huevosigua,
  E1Lacomida,
  E2Jaleareal,
  E3Dueloderei,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ABEJAREINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AbejaReina: React.FC = () => (
  <Short
    carpeta="abejareina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.obreras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Huevosigua", desde: T.obreras, hasta: T.comida, render: (t0) => <E0Huevosigua t0={t0} /> },
      { nombre: "E1Lacomida", desde: T.comida, hasta: T.elegida, render: (t0) => <E1Lacomida t0={t0} /> },
      { nombre: "E2Jaleareal", desde: T.elegida, hasta: T.yp, render: (t0) => <E2Jaleareal t0={t0} /> },
      { nombre: "E3Dueloderei", desde: T.yp, hasta: T.eso, render: (t0) => <E3Dueloderei t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["huevos iguales", T.obreras, T.comida, C.purpleLight],
      ["la comida", T.comida, T.elegida, C.yellow],
      ["jalea real", T.elegida, T.yp, C.cyan],
      ["duelo de reinas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.genes, T.polen, T.dos, T.aguijon]}
  />
);
