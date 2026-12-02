import narracion from "../../guion/avestruz/narracion.json";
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
  Corre,
  Gancho,
  Nido,
  Nunca,
  Tumba,
  T,
} from "./Escenas";

export const DURACION_AVESTRUZ_CABEZA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AvestruzCabeza: React.FC = () => (
  <Short
    carpeta="avestruz"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.miedo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.miedo, hasta: T.asfixiaria, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nunca", desde: T.asfixiaria, hasta: T.peligro, render: (t0) => <Nunca t0={t0} /> },
      { nombre: "Corre", desde: T.peligro, hasta: T.huir, render: (t0) => <Corre t0={t0} /> },
      { nombre: "Tumba", desde: T.huir, hasta: T.realidad2, render: (t0) => <Tumba t0={t0} /> },
      { nombre: "Nido", desde: T.realidad2, hasta: T.avestruz2, render: (t0) => <Nido t0={t0} /> },
      { nombre: "Cierre", desde: T.avestruz2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Corre a unos 70 km/h", T.setenta, T.huir, C.yellow],
      ["Voltea sus huevos", T.voltearlos, T.avestruz2, C.yellow],
    ]}
    tics={[0.6, T.patadas, T.voltearlos]}
  />
);
