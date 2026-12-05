import narracion from "../../guion/medievalbanarse/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sucios,
  E1Banospubli,
  E2Higiene,
  E3Lapeste,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MEDIEVALBANARSE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MedievalBanarse: React.FC = () => (
  <Short
    carpeta="medievalbanarse"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.medieval, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sucios", desde: T.medieval, hasta: T.mito, render: (t0) => <E0Sucios t0={t0} /> },
      { nombre: "E1Banospubli", desde: T.mito, hasta: T.manos, render: (t0) => <E1Banospubli t0={t0} /> },
      { nombre: "E2Higiene", desde: T.manos, hasta: T.yp, render: (t0) => <E2Higiene t0={t0} /> },
      { nombre: "E3Lapeste", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lapeste t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sucios", T.medieval, T.mito, C.purpleLight],
      ["baños públicos", T.mito, T.manos, C.yellow],
      ["higiene", T.manos, T.yp, C.cyan],
      ["la peste", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fatal, T.decenas, T.monasterios, T.poros]}
  />
);
