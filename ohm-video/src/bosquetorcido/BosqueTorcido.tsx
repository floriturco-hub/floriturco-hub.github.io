import narracion from "../../guion/bosquetorcido/narracion.json";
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
  Mano,
  Norte,
  Teorias,
  T,
} from "./Escenas";

export const DURACION_BOSQUETORCIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BosqueTorcido: React.FC = () => (
  <Short
    carpeta="bosquetorcido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.polonia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.polonia, hasta: T.norte, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Norte", desde: T.norte, hasta: T.plantaron, render: (t0) => <Norte t0={t0} /> },
      { nombre: "Teorias", desde: T.plantaron, hasta: T.yp, render: (t0) => <Teorias t0={t0} /> },
      { nombre: "Mano", desde: T.yp, hasta: T.eso, render: (t0) => <Mano t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Todos hacia el norte", T.norte, T.plantaron, C.cyan],
      ["Doblados a mano de jóvenes", T.mano, T.eso, C.yellow],
    ]}
    tics={[0.6, T.norte, T.mano]}
  />
);
