import narracion from "../../guion/camaleoncolor/narracion.json";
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
  Cristales,
  Excitado,
  Gancho,
  Para,
  Tranquilo,
  T,
} from "./Escenas";

export const DURACION_CAMALEONCOLOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CamaleonColor: React.FC = () => (
  <Short
    carpeta="camaleoncolor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.piel, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.piel, hasta: T.n2015, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cristales", desde: T.n2015, hasta: T.tranquilo, render: (t0) => <Cristales t0={t0} /> },
      { nombre: "Tranquilo", desde: T.tranquilo, hasta: T.excita, render: (t0) => <Tranquilo t0={t0} /> },
      { nombre: "Excitado", desde: T.excita, hasta: T.yp, render: (t0) => <Excitado t0={t0} /> },
      { nombre: "Para", desde: T.yp, hasta: T.eso, render: (t0) => <Para t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["verde, amarillo o rojo", T.piel, T.n2015, C.cyan],
      ["cristales en la piel", T.n2015, T.tranquilo, C.purple],
      ["tranquilo: verde", T.tranquilo, T.excita, C.cyan],
      ["excitado: colores cálidos", T.excita, T.yp, C.orange],
      ["¿para qué cambia?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.minutos, T.cristales, T.verde, T.separan, T.comunicarse]}
  />
);
