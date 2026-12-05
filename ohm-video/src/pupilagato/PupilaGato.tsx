import narracion from "../../guion/pupilagato/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unarendija,
  E1200especie,
  E2Parasaltar,
  E3Lascabras,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PUPILAGATO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PupilaGato: React.FC = () => (
  <Short
    carpeta="pupilagato"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.redondas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unarendija", desde: T.redondas, hasta: T.quince, render: (t0) => <E0Unarendija t0={t0} /> },
      { nombre: "E1200especie", desde: T.quince, hasta: T.distancias, render: (t0) => <E1200especie t0={t0} /> },
      { nombre: "E2Parasaltar", desde: T.distancias, hasta: T.yp, render: (t0) => <E2Parasaltar t0={t0} /> },
      { nombre: "E3Lascabras", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lascabras t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una rendija", T.redondas, T.quince, C.purpleLight],
      ["200 especies", T.quince, T.distancias, C.yellow],
      ["para saltar", T.distancias, T.yp, C.cyan],
      ["las cabras", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.vertical, T.zorros, T.abre, T.panoramica]}
  />
);
