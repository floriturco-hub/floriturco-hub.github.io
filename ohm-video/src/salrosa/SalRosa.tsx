import narracion from "../../guion/salrosa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  Color,
  Gancho,
  Kilos,
  Mina,
  Minerales,
  Precio,
  Yodo,
  T,
} from "./Escenas";

export const DURACION_SAL_ROSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalRosa: React.FC = () => (
  <Short
    carpeta="salrosa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mucha, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Precio", desde: T.mucha, hasta: T.color, render: (t0) => <Precio t0={t0} /> },
      { nombre: "Color", desde: T.color, hasta: T.dicen, render: (t0) => <Color t0={t0} /> },
      { nombre: "Minerales", desde: T.dicen, hasta: T.demas, render: (t0) => <Minerales t0={t0} /> },
      { nombre: "Kilos", desde: T.demas, hasta: T.ademas, render: (t0) => <Kilos t0={t0} /> },
      { nombre: "Yodo", desde: T.ademas, hasta: T.donde, render: (t0) => <Yodo t0={t0} /> },
      { nombre: "Mina", desde: T.donde, hasta: T.la, render: (t0) => <Mina t0={t0} /> },
      { nombre: "Cierre", desde: T.la, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["98 % cloruro de sodio", T.cloruro, T.demas, C.yellow],
      ["Mina de Khewra, Pakistán", T.pakistan, T.la, C.cyan],
    ]}
    tics={[0.6, T.cloruro, T.himalaya]}
  />
);
