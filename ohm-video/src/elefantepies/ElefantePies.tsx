import narracion from "../../guion/elefantepies/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Graves,
  Patas,
  Tsunami,
  T,
} from "./Escenas";

export const DURACION_ELEFANTEPIES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ElefantePies: React.FC = () => (
  <Short
    carpeta="elefantepies"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.elefante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.elefante, hasta: T.comunican, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Graves", desde: T.comunican, hasta: T.sienten, render: (t0) => <Graves t0={t0} /> },
      { nombre: "Patas", desde: T.sienten, hasta: T.yp, render: (t0) => <Patas t0={t0} /> },
      { nombre: "Tsunami", desde: T.yp, hasta: T.eso, render: (t0) => <Tsunami t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Infrasonido", T.comunican, T.sienten, C.purple],
      ["Oído en las patas", T.sienten, T.yp, C.yellow],
    ]}
    tics={[0.6, T.vibraciones, T.huesos, T.colinas]}
  />
);
