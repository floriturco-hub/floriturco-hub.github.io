import narracion from "../../guion/avionblanco/narracion.json";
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
  Grietas,
  Logo,
  Peso,
  T,
} from "./Escenas";

export const DURACION_AVIONBLANCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AvionBlanco: React.FC = () => (
  <Short
    carpeta="avionblanco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.todos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.todos, hasta: T.razon, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calor", desde: T.razon, hasta: T.ademas, render: (t0) => <Calor t0={t0} /> },
      { nombre: "Grietas", desde: T.ademas, hasta: T.vender, render: (t0) => <Grietas t0={t0} /> },
      { nombre: "Logo", desde: T.vender, hasta: T.yp, render: (t0) => <Logo t0={t0} /> },
      { nombre: "Peso", desde: T.yp, hasta: T.eso, render: (t0) => <Peso t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["casi todos blancos", T.todos, T.razon, C.cyan],
      ["refleja el sol", T.razon, T.ademas, C.yellow],
      ["se ve todo", T.ademas, T.vender, C.orange],
      ["solo cambia el logo", T.vender, T.yp, C.cyan],
      ["cientos de kilos", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.pintados, T.refleja, T.grietas, T.cambiar, T.quinientos]}
  />
);
