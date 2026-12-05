import narracion from "../../guion/hormigafila/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unahilera,
  E1Feromonas,
  E2Elcaminoma,
  E3Perdidas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HORMIGAFILA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HormigaFila: React.FC = () => (
  <Short
    carpeta="hormigafila"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.miga, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unahilera", desde: T.miga, hasta: T.exploradora, render: (t0) => <E0Unahilera t0={t0} /> },
      { nombre: "E1Feromonas", desde: T.exploradora, hasta: T.refuerzan, render: (t0) => <E1Feromonas t0={t0} /> },
      { nombre: "E2Elcaminoma", desde: T.refuerzan, hasta: T.yp, render: (t0) => <E2Elcaminoma t0={t0} /> },
      { nombre: "E3Perdidas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Perdidas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una hilera", T.miga, T.exploradora, C.purpleLight],
      ["feromonas", T.exploradora, T.refuerzan, C.yellow],
      ["el camino más corto", T.refuerzan, T.yp, C.cyan],
      ["perdidas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hilera, T.antenas, T.dirija, T.vueltas]}
  />
);
