import narracion from "../../guion/corbatacroatas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Alcuello,
  E1Mercenario,
  E2Modadelaco,
  E3Cravate,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CORBATACROATAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CorbataCroatas: React.FC = () => (
  <Short
    carpeta="corbatacroatas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.millones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Alcuello", desde: T.millones, hasta: T.diecisiete, render: (t0) => <E0Alcuello t0={t0} /> },
      { nombre: "E1Mercenario", desde: T.diecisiete, hasta: T.luis, render: (t0) => <E1Mercenario t0={t0} /> },
      { nombre: "E2Modadelaco", desde: T.luis, hasta: T.yp, render: (t0) => <E2Modadelaco t0={t0} /> },
      { nombre: "E3Cravate", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cravate t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["al cuello", T.millones, T.diecisiete, C.purpleLight],
      ["mercenarios", T.diecisiete, T.luis, C.yellow],
      ["moda de la corte", T.luis, T.yp, C.cyan],
      ["cravate", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cuello, T.panuelo, T.estrechando, T.croata]}
  />
);
