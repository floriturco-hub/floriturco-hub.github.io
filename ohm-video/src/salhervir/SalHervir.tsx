import narracion from "../../guion/salhervir/narracion.json";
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
  Contrario,
  Gancho,
  Granos,
  Minusculo,
  Particulas_,
  T,
} from "./Escenas";

export const DURACION_SAL_HERVIR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalHervir: React.FC = () => (
  <Short
    carpeta="salhervir"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.echas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.echas, hasta: T.realidad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Contrario", desde: T.realidad, hasta: T.particulas, render: (t0) => <Contrario t0={t0} /> },
      { nombre: "Particulas_", desde: T.particulas, hasta: T.minusculo, render: (t0) => <Particulas_ t0={t0} /> },
      { nombre: "Minusculo", desde: T.minusculo, hasta: T.burbujas, render: (t0) => <Minusculo t0={t0} /> },
      { nombre: "Granos", desde: T.burbujas, hasta: T.sal2, render: (t0) => <Granos t0={t0} /> },
      { nombre: "Cierre", desde: T.sal2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sube el punto de ebullición", T.temperatura, T.particulas, C.yellow],
      ["Menos de 0,1 °C", T.decima, T.burbujas, C.cyan],
    ]}
    tics={[0.6, T.burbujea, T.apoyo]}
  />
);
