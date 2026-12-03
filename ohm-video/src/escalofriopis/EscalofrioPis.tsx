import narracion from "../../guion/escalofriopis/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calor,
  Cierre,
  Gancho,
  Hombres,
  Nervios,
  T,
} from "./Escenas";

export const DURACION_ESCALOFRIOPIS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EscalofrioPis: React.FC = () => (
  <Short
    carpeta="escalofriopis"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.veces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.veces, hasta: T.comun, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calor", desde: T.comun, hasta: T.nervioso, render: (t0) => <Calor t0={t0} /> },
      { nombre: "Nervios", desde: T.nervioso, hasta: T.yp, render: (t0) => <Nervios t0={t0} /> },
      { nombre: "Hombres", desde: T.yp, hasta: T.eso, render: (t0) => <Hombres t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pierdes calor", T.temperatura, T.nervioso, C.cyan],
      ["Adrenalina", T.nervioso, T.yp, C.yellow],
    ]}
    tics={[0.6, T.tiembla, T.adrenalina]}
  />
);
