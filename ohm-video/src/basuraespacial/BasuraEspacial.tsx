import narracion from "../../guion/basuraespacial/narracion.json";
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
  Cuenta,
  Gancho,
  Kessler,
  Velocidad,
  T,
} from "./Escenas";

export const DURACION_BASURAESPACIAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BasuraEspacial: React.FC = () => (
  <Short
    carpeta="basuraespacial"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tierra, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tierra, hasta: T.radares, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cuenta", desde: T.radares, hasta: T.todo, render: (t0) => <Cuenta t0={t0} /> },
      { nombre: "Velocidad", desde: T.todo, hasta: T.yp, render: (t0) => <Velocidad t0={t0} /> },
      { nombre: "Kessler", desde: T.yp, hasta: T.eso, render: (t0) => <Kessler t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más de un millón de fragmentos", T.fragmentos, T.todo, C.cyan],
      ["Choques en cadena", T.cadena, T.eso, C.yellow],
    ]}
    tics={[0.6, T.ventana, T.choque]}
  />
);
