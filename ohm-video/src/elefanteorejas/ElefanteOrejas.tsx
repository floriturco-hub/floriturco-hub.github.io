import narracion from "../../guion/elefanteorejas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Orejasenor,
  E1Demasiadoc,
  E2Abanicos,
  E3Radiadores,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ELEFANTEOREJAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ElefanteOrejas: React.FC = () => (
  <Short
    carpeta="elefanteorejas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.africano, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Orejasenor", desde: T.africano, hasta: T.calor, render: (t0) => <E0Orejasenor t0={t0} /> },
      { nombre: "E1Demasiadoc", desde: T.calor, hasta: T.abanicarlas, render: (t0) => <E1Demasiadoc t0={t0} /> },
      { nombre: "E2Abanicos", desde: T.abanicarlas, hasta: T.yp, render: (t0) => <E2Abanicos t0={t0} /> },
      { nombre: "E3Radiadores", desde: T.yp, hasta: T.eso, render: (t0) => <E3Radiadores t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["orejas enormes", T.africano, T.calor, C.purpleLight],
      ["demasiado calor", T.calor, T.abanicarlas, C.yellow],
      ["abanicos", T.abanicarlas, T.yp, C.cyan],
      ["radiadores", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.metros, T.vasos, T.asustar, T.radiadores]}
  />
);
