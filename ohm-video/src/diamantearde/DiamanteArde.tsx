import narracion from "../../guion/diamantearde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lomasduro,
  E1Comounlapi,
  E2Desaparece,
  E3Noescarbon,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DIAMANTEARDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DiamanteArde: React.FC = () => (
  <Short
    carpeta="diamantearde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.duro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lomasduro", desde: T.duro, hasta: T.carbono, render: (t0) => <E0Lomasduro t0={t0} /> },
      { nombre: "E1Comounlapi", desde: T.carbono, hasta: T.ochocientos, render: (t0) => <E1Comounlapi t0={t0} /> },
      { nombre: "E2Desaparece", desde: T.ochocientos, hasta: T.yp, render: (t0) => <E2Desaparece t0={t0} /> },
      { nombre: "E3Noescarbon", desde: T.yp, hasta: T.eso, render: (t0) => <E3Noescarbon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lo más duro", T.duro, T.carbono, C.purpleLight],
      ["como un lápiz", T.carbono, T.ochocientos, C.yellow],
      ["desaparece", T.ochocientos, T.yp, C.cyan],
      ["no es carbón", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fuego, T.red, T.cenizas, T.plantas]}
  />
);
