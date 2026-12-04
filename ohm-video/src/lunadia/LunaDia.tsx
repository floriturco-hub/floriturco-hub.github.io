import narracion from "../../guion/lunadia/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Brillo,
  Bucle,
  Cierre,
  Fases,
  Gancho,
  Llena,
  Orbita,
  T,
} from "./Escenas";

export const DURACION_LUNADIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LunaDia: React.FC = () => (
  <Short
    carpeta="lunadia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.muchos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.muchos, hasta: T.tarda, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Orbita", desde: T.tarda, hasta: T.refleja, render: (t0) => <Orbita t0={t0} /> },
      { nombre: "Brillo", desde: T.refleja, hasta: T.creciente, render: (t0) => <Brillo t0={t0} /> },
      { nombre: "Fases", desde: T.creciente, hasta: T.yp, render: (t0) => <Fases t0={t0} /> },
      { nombre: "Llena", desde: T.yp, hasta: T.eso, render: (t0) => <Llena t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la mitad del tiempo de día", T.muchos, T.tarda, C.cyan],
      ["sale más tarde cada día", T.tarda, T.refleja, C.yellow],
      ["más brillante que el cielo", T.refleja, T.creciente, C.orange],
      ["tarde y mañana", T.creciente, T.yp, C.purple],
      ["la luna llena", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.mitad, T.cincuenta, T.brilla, T.menguante, T.pone]}
  />
);
