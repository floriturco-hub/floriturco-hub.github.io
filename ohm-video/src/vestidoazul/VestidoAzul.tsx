import narracion from "../../guion/vestidoazul/narracion.json";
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
  Real,
  Resta,
  Sueno,
  T,
} from "./Escenas";

export const DURACION_VESTIDOAZUL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VestidoAzul: React.FC = () => (
  <Short
    carpeta="vestidoazul"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.m2015, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.m2015, hasta: T.real, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Real", desde: T.real, hasta: T.cerebro, render: (t0) => <Real t0={t0} /> },
      { nombre: "Resta", desde: T.cerebro, hasta: T.ys, render: (t0) => <Resta t0={t0} /> },
      { nombre: "Sueno", desde: T.ys, hasta: T.eso, render: (t0) => <Sueno t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El vestido real: azul y negro", T.negro, T.pero, C.cyan],
      ["Tu cerebro adivina la luz", T.negro2, T.ys, C.yellow],
    ]}
    tics={[0.6, T.negro, T.blanco2]}
  />
);
