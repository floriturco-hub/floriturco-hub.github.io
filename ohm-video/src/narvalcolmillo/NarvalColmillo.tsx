import narracion from "../../guion/narvalcolmillo/narracion.json";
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
  Diente,
  Gancho,
  Reyes,
  Usos,
  T,
} from "./Escenas";

export const DURACION_NARVALCOLMILLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NarvalColmillo: React.FC = () => (
  <Short
    carpeta="narvalcolmillo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.artico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.artico, hasta: T.diente, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Diente", desde: T.diente, hasta: T.sentir, render: (t0) => <Diente t0={t0} /> },
      { nombre: "Usos", desde: T.sentir, hasta: T.yp, render: (t0) => <Usos t0={t0} /> },
      { nombre: "Reyes", desde: T.yp, hasta: T.eso, render: (t0) => <Reyes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un diente con nervios", T.diente, T.sentir, C.yellow],
      ["Golpea peces", T.dron, T.yp, C.cyan],
    ]}
    tics={[0.6, T.metros, T.peces]}
  />
);
