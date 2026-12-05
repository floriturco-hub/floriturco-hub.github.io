import narracion from "../../guion/risacontagio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Seescapa,
  E1Elcerebroi,
  E2Senalsocia,
  E3Risasgraba,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RISACONTAGIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RisaContagio: React.FC = () => (
  <Short
    carpeta="risacontagio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.reir, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Seescapa", desde: T.reir, hasta: T.cerebro, render: (t0) => <E0Seescapa t0={t0} /> },
      { nombre: "E1Elcerebroi", desde: T.cerebro, hasta: T.treinta, render: (t0) => <E1Elcerebroi t0={t0} /> },
      { nombre: "E2Senalsocia", desde: T.treinta, hasta: T.yp, render: (t0) => <E2Senalsocia t0={t0} /> },
      { nombre: "E3Risasgraba", desde: T.yp, hasta: T.eso, render: (t0) => <E3Risasgraba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["se escapa", T.reir, T.cerebro, C.purpleLight],
      ["el cerebro imita", T.cerebro, T.treinta, C.yellow],
      ["señal social", T.treinta, T.yp, C.cyan],
      ["risas grabadas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.sonrisa, T.cara, T.chimpances, T.gracioso]}
  />
);
