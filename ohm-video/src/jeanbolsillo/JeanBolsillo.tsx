import narracion from "../../guion/jeanbolsillo/narracion.json";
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
  Reloj1,
  Remaches,
  T,
} from "./Escenas";

export const DURACION_JEANBOLSILLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JeanBolsillo: React.FC = () => (
  <Short
    carpeta="jeanbolsillo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.jeans, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.jeans, hasta: T.relojes, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Reloj1", desde: T.relojes, hasta: T.yp, render: (t0) => <Reloj1 t0={t0} /> },
      { nombre: "Remaches", desde: T.yp, hasta: T.eso, render: (t0) => <Remaches t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Relojes de bolsillo", T.relojes, T.yp, C.yellow],
      ["Remaches de cobre", T.remaches, T.eso, C.orange],
    ]}
    tics={[0.6, T.quedo, T.sastre]}
  />
);
