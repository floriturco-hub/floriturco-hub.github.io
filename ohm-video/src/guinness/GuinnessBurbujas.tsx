import narracion from "../../guion/guinness/narracion.json";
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
  Circulacion,
  Gancho,
  Nitrogeno,
  Widget,
  T,
} from "./Escenas";

export const DURACION_GUINNESS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GuinnessBurbujas: React.FC = () => (
  <Short
    carpeta="guinness"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.irlandesa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.irlandesa, hasta: T.suben, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Circulacion", desde: T.suben, hasta: T.nitrogeno, render: (t0) => <Circulacion t0={t0} /> },
      { nombre: "Nitrogeno", desde: T.nitrogeno, hasta: T.bolita2, render: (t0) => <Nitrogeno t0={t0} /> },
      { nombre: "Widget", desde: T.bolita2, hasta: T.eso, render: (t0) => <Widget t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Corriente en el vaso", T.centro, T.nitrogeno, C.yellow],
      ["Esfera con nitrógeno", T.esfera, T.eso, C.cyan],
    ]}
    tics={[0.6, T.paredes, T.chorro]}
  />
);
