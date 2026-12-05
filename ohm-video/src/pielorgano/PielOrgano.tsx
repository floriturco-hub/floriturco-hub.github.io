import narracion from "../../guion/pielorgano/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Adivina,
  E1Lapiel,
  E2Capas,
  E3Elgrosor,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PIELORGANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PielOrgano: React.FC = () => (
  <Short
    carpeta="pielorgano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.higado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Adivina", desde: T.higado, hasta: T.piel, render: (t0) => <E0Adivina t0={t0} /> },
      { nombre: "E1Lapiel", desde: T.piel, hasta: T.muertas, render: (t0) => <E1Lapiel t0={t0} /> },
      { nombre: "E2Capas", desde: T.muertas, hasta: T.yp, render: (t0) => <E2Capas t0={t0} /> },
      { nombre: "E3Elgrosor", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elgrosor t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["adivina", T.higado, T.piel, C.purpleLight],
      ["la piel", T.piel, T.muertas, C.yellow],
      ["capas", T.muertas, T.yp, C.cyan],
      ["el grosor", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pulmones, T.sabana, T.vitamina, T.plantas]}
  />
);
