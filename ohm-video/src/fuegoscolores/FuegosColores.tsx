import narracion from "../../guion/fuegoscolores/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Atomo,
  Azul,
  Bucle,
  Cierre,
  Gancho,
  Metales,
  T,
} from "./Escenas";

export const DURACION_FUEGOSCOLORES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FuegosColores: React.FC = () => (
  <Short
    carpeta="fuegoscolores"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fuegos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.fuegos, hasta: T.metal, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Atomo", desde: T.metal, hasta: T.estroncio, render: (t0) => <Atomo t0={t0} /> },
      { nombre: "Metales", desde: T.estroncio, hasta: T.yp, render: (t0) => <Metales t0={t0} /> },
      { nombre: "Azul", desde: T.yp, hasta: T.eso, render: (t0) => <Azul t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Emisión atómica", T.electrones, T.estroncio, C.cyan],
      ["Color de cada metal", T.estroncio, T.yp, C.yellow],
    ]}
    tics={[0.6, T.sueltan, T.blanco]}
  />
);
