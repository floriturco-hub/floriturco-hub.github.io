import narracion from "../../guion/pizzamargarita/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lamasfamos,
  E1Lareina,
  E2Labandera,
  E3Unaleyenda,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PIZZAMARGARITA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PizzaMargarita: React.FC = () => (
  <Short
    carpeta="pizzamargarita"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.famosa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lamasfamos", desde: T.famosa, hasta: T.ochenta, render: (t0) => <E0Lamasfamos t0={t0} /> },
      { nombre: "E1Lareina", desde: T.ochenta, hasta: T.esposito, render: (t0) => <E1Lareina t0={t0} /> },
      { nombre: "E2Labandera", desde: T.esposito, hasta: T.yp, render: (t0) => <E2Labandera t0={t0} /> },
      { nombre: "E3Unaleyenda", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unaleyenda t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la más famosa", T.famosa, T.ochenta, C.purpleLight],
      ["la reina", T.ochenta, T.esposito, C.yellow],
      ["la bandera", T.esposito, T.yp, C.cyan],
      ["¿una leyenda?", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.albahaca, T.napoles, T.honor, T.falsa]}
  />
);
