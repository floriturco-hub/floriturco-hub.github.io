import narracion from "../../guion/quesoazul/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Aproposito,
  E1Penicilliu,
  E2Saborpican,
  E3Tunelesdea,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_QUESOAZUL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const QuesoAzul: React.FC = () => (
  <Short
    carpeta="quesoazul"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vetas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Aproposito", desde: T.vetas, hasta: T.roquefort, render: (t0) => <E0Aproposito t0={t0} /> },
      { nombre: "E1Penicilliu", desde: T.roquefort, hasta: T.madura, render: (t0) => <E1Penicilliu t0={t0} /> },
      { nombre: "E2Saborpican", desde: T.madura, hasta: T.yp, render: (t0) => <E2Saborpican t0={t0} /> },
      { nombre: "E3Tunelesdea", desde: T.yp, hasta: T.eso, render: (t0) => <E3Tunelesdea t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a propósito", T.vetas, T.roquefort, C.purpleLight],
      ["Penicillium", T.roquefort, T.madura, C.yellow],
      ["sabor picante", T.madura, T.yp, C.cyan],
      ["túneles de aire", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hongo, T.penicillium, T.seguro, T.azules]}
  />
);
