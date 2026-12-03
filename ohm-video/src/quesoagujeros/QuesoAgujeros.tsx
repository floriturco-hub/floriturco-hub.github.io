import narracion from "../../guion/quesoagujeros/narracion.json";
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
  Gas,
  Heno,
  Menos,
  T,
} from "./Escenas";

export const DURACION_QUESOAGUJEROS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const QuesoAgujeros: React.FC = () => (
  <Short
    carpeta="quesoagujeros"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.suizo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.suizo, hasta: T.madura, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gas", desde: T.madura, hasta: T.quince, render: (t0) => <Gas t0={t0} /> },
      { nombre: "Heno", desde: T.quince, hasta: T.yp, render: (t0) => <Heno t0={t0} /> },
      { nombre: "Menos", desde: T.yp, hasta: T.eso, render: (t0) => <Menos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Burbujas de CO₂", T.carbono, T.quince, C.yellow],
      ["Partículas de heno", T.heno, T.yp, C.orange],
    ]}
    tics={[0.6, T.carbono, T.limpia]}
  />
);
