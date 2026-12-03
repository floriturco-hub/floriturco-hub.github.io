import narracion from "../../guion/oxigeno5s/narracion.json";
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
  Ozono,
  Presion,
  Todo,
  T,
} from "./Escenas";

export const DURACION_OXIGENO5S_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Oxigeno5s: React.FC = () => (
  <Short
    carpeta="oxigeno5s"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.esfuma, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.esfuma, hasta: T.oidos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Presion", desde: T.oidos, hasta: T.ozono, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Ozono", desde: T.ozono, hasta: T.yp, render: (t0) => <Ozono t0={t0} /> },
      { nombre: "Todo", desde: T.yp, hasta: T.eso, render: (t0) => <Todo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cae la presión", T.oidos, T.ozono, C.cyan],
      ["Sin ozono", T.ozono, T.yp, C.purple],
    ]}
    tics={[0.6, T.golpe, T.corteza]}
  />
);
