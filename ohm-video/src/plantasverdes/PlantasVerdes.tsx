import narracion from "../../guion/plantasverdes/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Porquenone,
  E1Laclorofil,
  E2Undesperdi,
  E3Estable,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PLANTASVERDES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlantasVerdes: React.FC = () => (
  <Short
    carpeta="plantasverdes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aprovechar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Porquenone", desde: T.aprovechar, hasta: T.clorofila, render: (t0) => <E0Porquenone t0={t0} /> },
      { nombre: "E1Laclorofil", desde: T.clorofila, hasta: T.desperdicio, render: (t0) => <E1Laclorofil t0={t0} /> },
      { nombre: "E2Undesperdi", desde: T.desperdicio, hasta: T.yp, render: (t0) => <E2Undesperdi t0={t0} /> },
      { nombre: "E3Estable", desde: T.yp, hasta: T.eso, render: (t0) => <E3Estable t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿por qué no negras?", T.aprovechar, T.clorofila, C.purpleLight],
      ["la clorofila", T.clorofila, T.desperdicio, C.yellow],
      ["un desperdicio", T.desperdicio, T.yp, C.cyan],
      ["estable", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.negras, T.refleja, T.sobraba, T.cambie]}
  />
);
